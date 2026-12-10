import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const APPLY = process.argv.includes('--apply');
const ROOT = process.cwd();
const prisma = new PrismaClient();

function transformValue(val) {
  if (typeof val !== 'string') return val;
  let out = val;
  const prot = [];
  const protect = (re) => {
    out = out.replace(re, (m) => {
      const i = prot.length;
      prot.push(m);
      return `__DB_PROT_${i}__`;
    });
  };

  // Protect slugs, Cloudinary filenames, Google Maps URL, subdomains, and app name
  protect(/https?:\/\/res\.cloudinary\.com\/[^\s"'<>)]+/gi);
  protect(/https?:\/\/www\.google\.com\/maps\/[^\s"'<>)]+/gi);
  protect(/Top_WebStack_[^\s"'<>)]+/g);
  protect(/TopWebstak Leads/g);
  protect(/top-webstak-digital-agency-success-story/g);
  protect(/(leads|seo|api)\.adi-phone\.co\.il/g);
  protect(/https?:\/\/[^\s"'<>)]*topwebstack\.app[^\s"'<>)]*/gi);
  protect(/[a-z0-9._-]+@topwebstack\.app/gi);
  protect(/topwebstack\.app/gi);
  protect(/topwebstack-landing/gi);

  // Domain replacements
  out = out.replace(/https?:\/\/(www\.)?adi-phone\.co\.il/gi, 'https://topwebstack.co.il');
  out = out.replace(/\bwww\.adi-phone\.co\.il\b/gi, 'topwebstack.co.il');
  out = out.replace(/\badi-phone\.co\.il\b/gi, 'topwebstack.co.il');

  // Brand spelling unification -> "Top Webstack"
  out = out.replace(/Top Webstak/g, 'Top Webstack');
  out = out.replace(/top webstak/g, 'top webstack');
  out = out.replace(/Top webStak/g, 'Top Webstack');
  out = out.replace(/Top WebStack/g, 'Top Webstack');
  out = out.replace(/TopWebStack/g, 'Top Webstack');
  out = out.replace(/TopWebstak/g, 'Top Webstack');

  // Remove "מבית עדי פון תקשורת"
  if (out.includes('מבית עדי פון תקשורת')) {
    out = out.replace(/\s*\(מבית עדי פון תקשורת\)/g, '');
    out = out.replace(/,\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s*[–—-]\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s*\|\s*מבית עדי פון תקשורת/g, '');
    out = out.replace(/\s+מבית עדי פון תקשורת(?=[,.;:!?]|$)/g, '');
    out = out.replace(/\s*מבית עדי פון תקשורת\s*/g, ' ');
    out = out.replace(/\s+([,.;:!?])/g, '$1');
  }

  for (let i = 0; i < prot.length; i++) {
    out = out.replace(`__DB_PROT_${i}__`, prot[i]);
  }
  return out;
}

const MODEL_FIELDS = {
  post: ['title', 'excerpt', 'content', 'authorName', 'authorEmail', 'metaTitle', 'metaDesc', 'keywords', 'canonicalUrl', 'schemaMarkup'],
  seoPage: ['title', 'description', 'keywords', 'ogTitle', 'ogDescription', 'canonicalUrl'],
  siteSetting: ['siteName', 'siteUrl', 'description'],
  robotsSetting: ['sitemapUrl', 'customRules'],
  portfolioProject2: ['title', 'description', 'metaTitle', 'metaDesc', 'url', 'canonicalUrl'],
  footerSetting: ['logoAlt', 'copyrightText'],
  canonicalTag: ['canonicalUrl'],
};

async function main() {
  const diff = [];
  const rollback = { timestamp: new Date().toISOString(), updates: [] };

  for (const [model, fields] of Object.entries(MODEL_FIELDS)) {
    const rows = await prisma[model].findMany();
    for (const row of rows) {
      const data = {};
      const prev = {};
      for (const f of fields) {
        if (typeof row[f] === 'string') {
          const next = transformValue(row[f]);
          if (next !== row[f]) {
            data[f] = next;
            prev[f] = row[f];
          }
        }
      }
      if (Object.keys(data).length > 0) {
        diff.push({
          model,
          id: row.id,
          slug: row.slug || row.page || undefined,
          fields: Object.keys(data),
        });
        rollback.updates.push({ model, id: row.id, prev, next: data });
      }
    }
  }

  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'backups', 'domain-move'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reports', 'db-migration-diff.json'), JSON.stringify({ apply: APPLY, totalRows: diff.length, diff }, null, 2));
  fs.writeFileSync(path.join(ROOT, 'backups', 'domain-move', 'db-rollback-2026-12-10.json'), JSON.stringify(rollback, null, 2));

  console.log(`DB migration (${APPLY ? 'APPLY' : 'DRY-RUN'}): ${diff.length} rows across ${new Set(diff.map((d) => d.model)).size} tables.`);

  if (APPLY && rollback.updates.length > 0) {
    await prisma.$transaction(
      rollback.updates.map((u) =>
        prisma[u.model].update({
          where: { id: u.id },
          data: u.next,
        })
      ),
      { timeout: 60000 }
    );
    console.log('Applied transaction successfully.');
  }

  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
