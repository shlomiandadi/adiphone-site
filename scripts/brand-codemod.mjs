import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');

const EXCLUDE_DIRS = new Set(['node_modules', '.next', '.git', 'backups', 'reports', '.netlify']);
const EXCLUDE_FILES = new Set([
  'package-lock.json',
  'backup-2025-07-31.json',
  'backup-2025-08-01.json',
  'domain-move-map.csv',
  'scripts/fix-blog-slug.js',
  'scripts/remove-duplicate-image.js',
  'scripts/brand-codemod.mjs',
  'lib/reviews.ts',
]);

const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.txt', '.md', '.svg']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      const rel = path.relative(ROOT, full).replace(/\\/g, '/');
      if (!EXCLUDE_FILES.has(rel)) out.push({ full, rel });
    }
  }
  return out;
}

function transformLine(line, rel) {
  // Never touch lines that are Google Maps URLs or alternateName arrays in local-business-schema
  if (line.includes('google.com/maps') || line.includes('Top+webStak')) return line;
  if (rel === 'lib/local-business-schema.ts' && (line.includes("'Top WebStack'") || line.includes("'TopWebStack'") || line.includes("'topwebstack'") || line.includes("'עדי פון'"))) {
    return line;
  }
  // Never touch slug lines
  if (line.includes('top-webstak-digital-agency-success-story')) {
    // Only replace brand outside the slug if any, so protect slug with placeholder
    const token = '__SLUG_PLACEHOLDER__';
    const protectedLine = line.replace(/top-webstak-digital-agency-success-story/g, token);
    return transformText(protectedLine).replace(new RegExp(token, 'g'), 'top-webstak-digital-agency-success-story');
  }
  return transformText(line);
}

function transformText(text) {
  let out = text;

  // Protect Cloudinary filenames and domains/apps
  const protections = [];
  const protect = (re) => {
    out = out.replace(re, (m) => {
      const idx = protections.length;
      protections.push(m);
      return `__PROT_${idx}__`;
    });
  };

  protect(/Top_WebStack_[^\s'"`)]+/g);
  protect(/TopWebstak Leads/g);
  protect(/https?:\/\/[^\s'"`)]*webstac?k[^\s'"`)]*/gi);
  protect(/[a-z0-9._-]+@topwebstack\.[a-z.]+/gi);
  protect(/topwebstack\.[a-z.]+/gi);
  protect(/topwebstack-landing/gi);

  // Brand spelling unification -> "Top Webstack"
  out = out.replace(/Top Webstak/g, 'Top Webstack');
  out = out.replace(/top webstak/g, 'top webstack');
  out = out.replace(/Top webStak/g, 'Top Webstack');
  out = out.replace(/Top WebStack/g, 'Top Webstack');
  out = out.replace(/TopWebStack/g, 'Top Webstack');
  out = out.replace(/TopWebstak/g, 'Top Webstack');

  // Remove "מבית עדי פון תקשורת" phrases cleanly
  if (out.includes('מבית עדי פון תקשורת')) {
    out = out.replace(/\s*\(מבית עדי פון תקשורת\)/g, '');
    out = out.replace(/,\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s*[–—-]\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s*\|\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s+מבית עדי פון תקשורת(?=[,.;:!?]|$)/g, '');
    out = out.replace(/\s*מבית עדי פון תקשורת\s*/g, ' ');
    out = out.replace(/\s+([,.;:!?])/g, '$1');
  }

  // Restore protections
  for (let i = 0; i < protections.length; i++) {
    out = out.replace(`__PROT_${i}__`, protections[i]);
  }
  return out;
}

const files = walk(ROOT);
const changes = [];
let filesChanged = 0;

for (const { full, rel } of files) {
  const raw = fs.readFileSync(full, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const lines = raw.split(/\r?\n/);
  let changed = false;
  const newLines = lines.map((line, idx) => {
    const next = transformLine(line, rel);
    if (next !== line) {
      changed = true;
      changes.push(`${rel}:${idx + 1}\n  - ${line}\n  + ${next}`);
    }
    return next;
  });
  if (changed) {
    filesChanged++;
    if (APPLY) {
      fs.writeFileSync(full, newLines.join(eol), 'utf8');
    }
  }
}

fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
const reportHeader = `# Brand codemod ${APPLY ? 'APPLIED' : 'DRY-RUN'}\nFiles changed: ${filesChanged}\nLines changed: ${changes.length}\n\n`;
fs.writeFileSync(path.join(ROOT, 'reports', 'brand-codemod-dry-run.txt'), reportHeader + changes.join('\n\n'), 'utf8');
console.log(`Done (${APPLY ? 'APPLY' : 'DRY-RUN'}): ${filesChanged} files, ${changes.length} lines. Report: reports/brand-codemod-dry-run.txt`);
