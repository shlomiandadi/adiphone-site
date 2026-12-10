import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const CSV_PATH = path.join(ROOT, 'domain-move-map.csv');
const TOML_PATH = path.join(ROOT, 'netlify.toml');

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

function pathVariants(rawPath) {
  const clean = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  let decoded = clean;
  try {
    decoded = decodeURI(clean);
  } catch {
    // keep raw
  }
  // Netlify rejects non-ASCII characters in full-URL `from = "https://..."` rules.
  return [encodeURI(decoded)];
}

function redirectBlock(from, to, status, force = true) {
  const lines = [
    '[[redirects]]',
    `  from = "${from}"`,
    `  to = "${to}"`,
    `  status = ${status}`,
  ];
  if (force) lines.push('  force = true');
  return lines.join('\n');
}

const rows = parseCsv(fs.readFileSync(CSV_PATH, 'utf8'));
const blocks = [];
blocks.push('# BEGIN domain-move (auto-generated from domain-move-map.csv; do not edit manually)');

// 1. Exempt paths on the old host (before 410/catch-all)
const exemptPaths = [
  '/sitemap.xml',
  '/robots.txt',
  '/api/seo-agent/webhook',
  '/api/contact',
  '/api/contact/submit',
  '/api/newsletter',
  '/api/chatbot',
  '/3922d73ad9b882e1ec99f938655295f3.txt',
];
for (const p of exemptPaths) {
  blocks.push(redirectBlock(`https://adi-phone.co.il${p}`, p, 200, false));
}
blocks.push(redirectBlock('https://adi-phone.co.il/.well-known/*', '/.well-known/:splat', 200, false));

// 2. Legacy phone-shop / WordPress 410 URLs (22 CSV rows)
const legacyRows = rows.filter((r) => r.scope === 'legacy phone-shop / WordPress (Ahrefs)');
for (const r of legacyRows) {
  const u = new URL(r.old_url);
  for (const p of pathVariants(u.pathname)) {
    blocks.push(redirectBlock(`https://adi-phone.co.il${p}`, '/410.html', 410, true));
    blocks.push(redirectBlock(`https://www.adi-phone.co.il${p}`, '/410.html', 410, true));
  }
}

// 3. Legacy 410 patterns
const gonePatterns = [
  '/wp-content/*',
  '/wp-admin/*',
  '/wp-includes/*',
  '/wp-json/*',
  '/a-cellular-lab-in-*',
  '/galaxy-*',
  '/replacing-a-charging-socket*',
  '/screen-repair*',
  '/electronic-components*',
  '/feed*',
  '/category/*',
  '/tag/*',
];
for (const pat of gonePatterns) {
  blocks.push(redirectBlock(`https://adi-phone.co.il${pat}`, '/410.html', 410, true));
  blocks.push(redirectBlock(`https://www.adi-phone.co.il${pat}`, '/410.html', 410, true));
}

// 4. Retired URLs -> single-hop 301 to final target on new domain (57 CSV rows)
const retiredRows = rows.filter((r) => r.scope === 'adi-phone retired URL (already 301 today)');
for (const r of retiredRows) {
  const u = new URL(r.old_url);
  for (const p of pathVariants(u.pathname)) {
    blocks.push(redirectBlock(`https://adi-phone.co.il${p}`, r.new_url, 301, true));
    blocks.push(redirectBlock(`https://www.adi-phone.co.il${p}`, r.new_url, 301, true));
  }
}

// 5. Host & protocol catch-alls -> single-hop 301 to https://topwebstack.co.il/:splat
blocks.push(redirectBlock('http://adi-phone.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('https://adi-phone.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('http://www.adi-phone.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('https://www.adi-phone.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('http://www.topwebstack.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('https://www.topwebstack.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));
blocks.push(redirectBlock('http://topwebstack.co.il/*', 'https://topwebstack.co.il/:splat', 301, true));

blocks.push('# END domain-move');
const generated = blocks.join('\n\n') + '\n\n';

let toml = fs.readFileSync(TOML_PATH, 'utf8');
const beginMarker = '# BEGIN domain-move';
const endMarker = '# END domain-move';
if (toml.includes(beginMarker) && toml.includes(endMarker)) {
  const start = toml.indexOf(beginMarker);
  const end = toml.indexOf(endMarker) + endMarker.length;
  toml = toml.slice(0, start) + generated.trimEnd() + toml.slice(end);
} else {
  const idx = toml.indexOf('[[redirects]]');
  if (idx === -1) throw new Error('Could not find [[redirects]] in netlify.toml');
  toml = toml.slice(0, idx) + generated + toml.slice(idx);
}

fs.writeFileSync(TOML_PATH, toml, 'utf8');
console.log(`Generated ${blocks.length - 2} redirect rules into netlify.toml (legacy=${legacyRows.length}, retired=${retiredRows.length}).`);
