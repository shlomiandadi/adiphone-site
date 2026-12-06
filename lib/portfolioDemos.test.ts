import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { createRequire } from 'node:module';
import {
  iso8601Duration,
  portfolioDemos,
  portfolioDemoVideoObject,
  portfolioDemoVideoObjects,
} from './portfolioDemos.ts';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const nextConfig = require('../next.config.js');
const netlifyToml = readFileSync(join(repoRoot, 'netlify.toml'), 'utf8');
const pageSource = readFileSync(join(repoRoot, 'app/portfolio/page.tsx'), 'utf8');
const sectionSource = readFileSync(join(repoRoot, 'app/components/PortfolioDemos.tsx'), 'utf8');
const playerSource = readFileSync(join(repoRoot, 'app/components/PortfolioDemoPlayer.tsx'), 'utf8');
const demosSource = readFileSync(join(repoRoot, 'lib/portfolioDemos.ts'), 'utf8');

const noPriceOrVat = /מע["״]?מ|₪|\bprice\b|\bpricing\b|מחיר/i;

describe('portfolio demo videos', () => {
  test('first demo matches the law showcase meta', () => {
    const law = portfolioDemos.find((demo) => demo.slug === 'law');
    assert.ok(law);
    assert.equal(law.business, 'שורן ושות׳');
    assert.equal(law.industry, 'משרד עורכי דין');
    assert.equal(law.liveUrl, 'https://law.topwebstack.app');
    assert.equal(law.durationSeconds, 33);
    assert.equal(law.width, 1280);
    assert.equal(law.height, 720);
    assert.equal(law.uploadDate, '2026-12-06');
    assert.ok(law.webm.includes('f_webm'));
    assert.ok(law.mp4.includes('f_mp4'));
    assert.equal(law.services.length, 5);
  });

  test('VideoObject JSON-LD has required fields and no prices', () => {
    const [schema] = portfolioDemoVideoObjects();
    assert.equal(schema['@type'], 'VideoObject');
    assert.equal(schema.thumbnailUrl, portfolioDemos[0].poster);
    assert.equal(schema.contentUrl, portfolioDemos[0].mp4);
    assert.equal(schema.uploadDate, '2026-12-06');
    assert.equal(schema.duration, iso8601Duration(33));
    assert.equal(schema.duration, 'PT33S');
    const serialized = JSON.stringify(portfolioDemoVideoObject(portfolioDemos[0]));
    assert.doesNotMatch(serialized, noPriceOrVat);
    assert.equal('offers' in schema, false);
  });

  test('player is performance-safe and section sits on /portfolio', () => {
    assert.match(pageSource, /<PortfolioDemos \/>/);
    assert.match(playerSource, /muted/);
    assert.match(playerSource, /playsInline/);
    assert.match(playerSource, /preload="none"/);
    assert.match(playerSource, /<source src=\{demo\.webm\} type="video\/webm" \/>/);
    assert.match(playerSource, /<source src=\{demo\.mp4\} type="video\/mp4" \/>/);
    assert.match(playerSource, /IntersectionObserver/);
    assert.match(playerSource, /prefers-reduced-motion/);
    assert.match(sectionSource, /אתר דמו/);
    assert.match(sectionSource, /לצפייה באתר החי/);
    assert.match(sectionSource, /target="_blank"/);
    assert.match(sectionSource, /rel="noopener"/);
    assert.match(sectionSource, /bg-blue-600/);
    assert.match(sectionSource, /hover:bg-blue-700/);
    assert.match(sectionSource, /bg-blue-50/);
    assert.match(sectionSource, /text-blue-700/);
    assert.doesNotMatch(sectionSource + playerSource, /bg-primary|text-primary|border-l-primary/);
    assert.match(sectionSource, /max-w-4xl/);
    assert.match(sectionSource, /pb-24 md:pb-6/);
    assert.match(sectionSource, /portfolioDemos\.length > 1/);
    assert.doesNotMatch(demosSource + sectionSource + playerSource, noPriceOrVat);
  });
});

describe('CSP report-only media-src', () => {
  test('report-only allows Cloudinary media; enforced CSP is unchanged', async () => {
    assert.match(
      netlifyToml,
      /Content-Security-Policy = "upgrade-insecure-requests"/
    );
    assert.match(
      netlifyToml,
      /media-src 'self' https:\/\/res\.cloudinary\.com blob:/
    );

    const rules = await nextConfig.headers();
    const documentRule = rules.find((rule) => rule.source === '/:path*');
    const reportOnly = documentRule.headers.find(
      (header) => header.key === 'Content-Security-Policy-Report-Only'
    )?.value || '';
    assert.match(reportOnly, /media-src 'self' https:\/\/res\.cloudinary\.com blob:/);
    assert.equal(
      documentRule.headers.find((header) => header.key === 'Content-Security-Policy'),
      undefined
    );
  });
});
