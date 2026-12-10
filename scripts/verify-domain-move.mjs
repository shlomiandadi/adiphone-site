import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
function getArg(name, fallback) {
  const idx = args.indexOf(name);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

const baseOld = getArg('--base-old', 'https://adi-phone.co.il').replace(/\/$/, '');
const csvPath = getArg('--csv', 'domain-move-map.csv');
const outPath = getArg('--out', 'reports/verify-domain-move.csv');

function parseCsvLine(line) {
  const fields = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const row = {};
    headers.forEach((h, i) => {
      row[h] = vals[i] ?? '';
    });
    return row;
  });
}

async function checkUrl(startUrl) {
  const hops = [];
  let current = startUrl;
  for (let i = 0; i < 6; i++) {
    const res = await fetch(current, { method: 'HEAD', redirect: 'manual' });
    const loc = res.headers.get('location');
    hops.push({ url: current, status: res.status, location: loc });
    if (res.status >= 300 && res.status < 400 && loc) {
      current = new URL(loc, current).toString();
    } else {
      break;
    }
  }
  return hops;
}

function normalizeUrlForCompare(u) {
  try {
    const parsed = new URL(u);
    return parsed.origin + parsed.pathname.replace(/\/$/, '') + parsed.search;
  } catch {
    return u;
  }
}

async function main() {
  const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
  const targetRows = rows.filter(
    (r) =>
      r.scope === 'adi-phone sitemap (live 200)' ||
      r.scope === 'adi-phone retired URL (already 301 today)' ||
      r.scope === 'legacy phone-shop / WordPress (Ahrefs)'
  );

  let pass = 0;
  let fail = 0;
  const outLines = ['scope,old_url,expected_new_url,hops,first_status,final_status,final_url,result'];

  for (const r of targetRows) {
    const u = new URL(r.old_url);
    const testUrl = `${baseOld}${u.pathname}${u.search}`;
    const is410 = r.scope === 'legacy phone-shop / WordPress (Ahrefs)';
    let hops = [];
    try {
      hops = await checkUrl(testUrl);
    } catch (err) {
      fail++;
      outLines.push(`"${r.scope}","${testUrl}","${r.new_url}",0,ERR,ERR,"${err.message}",FAIL`);
      continue;
    }
    const first = hops[0];
    const last = hops[hops.length - 1];
    let ok = false;
    if (is410) {
      ok = first.status === 410 || (hops.length === 2 && last.status === 410);
    } else {
      ok =
        first.status === 301 &&
        hops.length <= 2 &&
        normalizeUrlForCompare(first.location || '') === normalizeUrlForCompare(r.new_url);
    }
    if (ok) pass++;
    else fail++;
    outLines.push(
      `"${r.scope}","${testUrl}","${r.new_url}",${hops.length},${first.status},${last.status},"${last.url}",${ok ? 'PASS' : 'FAIL'}`
    );
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outLines.join('\n'), 'utf8');
  console.log(`Verification complete: total=${targetRows.length} pass=${pass} fail=${fail} (${((fail / targetRows.length) * 100).toFixed(2)}%)`);
  if (fail / targetRows.length > 0.02) {
    process.exitCode = 1;
  }
}

main();
