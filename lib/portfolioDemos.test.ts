import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { createRequire } from 'node:module';
import {
  featuredPortfolioDemos,
  getPortfolioDemo,
  gridPortfolioDemos,
  iso8601Duration,
  iso8601UploadDate,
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
const cardSource = readFileSync(join(repoRoot, 'app/components/PortfolioDemoCard.tsx'), 'utf8');
const playerSource = readFileSync(join(repoRoot, 'app/components/PortfolioDemoPlayer.tsx'), 'utf8');
const islandSource = readFileSync(
  join(repoRoot, 'app/components/PortfolioDemoPlayerIsland.tsx'),
  'utf8'
);
const demosSource = readFileSync(join(repoRoot, 'lib/portfolioDemos.ts'), 'utf8');
const landingViewSource = readFileSync(
  join(repoRoot, 'app/services/landing-pages/View.tsx'),
  'utf8'
);
const landingExampleSource = readFileSync(
  join(repoRoot, 'app/components/LandingPageDemoExample.tsx'),
  'utf8'
);
const landingMetaSource = readFileSync(
  join(repoRoot, 'app/services/landing-pages/metadata.ts'),
  'utf8'
);
const landingContentSource = readFileSync(
  join(repoRoot, 'app/services/landing-pages/content.ts'),
  'utf8'
);
const cardViewSource = readFileSync(
  join(repoRoot, 'app/services/digital-business-card/View.tsx'),
  'utf8'
);
const cardExampleSource = readFileSync(
  join(repoRoot, 'app/components/DigitalBusinessCardDemoExample.tsx'),
  'utf8'
);
const cardMetaSource = readFileSync(
  join(repoRoot, 'app/services/digital-business-card/metadata.ts'),
  'utf8'
);
const serviceExampleSource = readFileSync(
  join(repoRoot, 'app/components/ServicePageDemoExample.tsx'),
  'utf8'
);
const gridIslandSource = readFileSync(
  join(repoRoot, 'app/components/PortfolioDemoGridIsland.tsx'),
  'utf8'
);
const stripSource = readFileSync(join(repoRoot, 'app/components/ServiceDemosStrip.tsx'), 'utf8');
const ecommercePageSource = readFileSync(join(repoRoot, 'app/services/ecommerce/page.tsx'), 'utf8');
const webDevPageSource = readFileSync(
  join(repoRoot, 'app/services/web-development/page.tsx'),
  'utf8'
);

const noPriceOrVat = /מע["״]?מ|₪|\bprice\b|\bpricing\b|מחיר/i;
const showcaseUi =
  sectionSource +
  cardSource +
  playerSource +
  islandSource +
  landingExampleSource +
  cardExampleSource +
  serviceExampleSource +
  gridIslandSource +
  stripSource;

describe('portfolio demo videos', () => {
  test('first demo matches the law showcase meta', () => {
    const law = getPortfolioDemo('law');
    assert.ok(law);
    assert.equal(law.business, 'שורן ושות׳');
    assert.equal(law.industry, 'משרד עורכי דין');
    assert.equal(law.typeBadge, 'אתר דמו');
    assert.equal(law.liveUrl, 'https://law.topwebstack.app');
    assert.equal(law.durationSeconds, 33);
    assert.equal(law.width, 1280);
    assert.equal(law.height, 720);
    assert.equal(law.uploadDate, '2026-12-06T00:00:00+02:00');
    assert.ok(law.webm.includes('f_webm'));
    assert.ok(law.mp4.includes('f_mp4'));
    assert.equal(law.services.length, 5);
  });

  test('landing demo matches the אחיזה showcase meta', () => {
    const landing = getPortfolioDemo('landing');
    assert.ok(landing);
    assert.equal(landing.business, 'אחיזה – אולם בולדרינג');
    assert.equal(landing.industry, 'ספורט וכושר: אולם טיפוס קיר (בולדרינג)');
    assert.equal(landing.typeBadge, 'דף נחיתה');
    assert.equal(landing.liveUrl, 'https://landing.topwebstack.app');
    assert.equal(landing.durationSeconds, 32);
    assert.equal(landing.width, 1280);
    assert.equal(landing.height, 720);
    assert.equal(landing.uploadDate, '2026-12-06T00:00:00+02:00');
    assert.ok(landing.webm.includes('f_webm'));
    assert.ok(landing.webm.includes('demo-webm'));
    assert.ok(landing.mp4.includes('f_mp4'));
    assert.equal(landing.services.length, 4);
    assert.ok(landing.services.some((item) => item.includes('מצלמת גלילה')));
    const schema = portfolioDemoVideoObject(landing);
    assert.equal(schema.duration, 'PT32S');
    assert.equal(schema.uploadDate, '2026-12-06T00:00:00+02:00');
    assert.doesNotMatch(JSON.stringify(schema), noPriceOrVat);
  });

  test('card demo matches the מאיה אור showcase meta', () => {
    const card = getPortfolioDemo('card');
    assert.ok(card);
    assert.equal(card.business, 'מאיה אור / סטודיו אור');
    assert.equal(card.industry, 'עיצוב תאורה');
    assert.equal(card.typeBadge, 'כרטיס ביקור דיגיטלי');
    assert.equal(card.liveUrl, 'https://card.topwebstack.app');
    assert.equal(card.durationSeconds, 25);
    assert.equal(card.width, 1280);
    assert.equal(card.height, 720);
    assert.equal(card.uploadDate, '2026-12-06T00:00:00+02:00');
    assert.ok(card.webm.includes('f_webm'));
    assert.ok(card.webm.includes('demo-webm'));
    assert.ok(card.mp4.includes('f_mp4'));
    assert.equal(card.services.length, 4);
    assert.ok(card.services.some((item) => item.includes('תלת־ממדי')));
    const schema = portfolioDemoVideoObject(card);
    assert.equal(schema.duration, 'PT25S');
    assert.equal(schema.uploadDate, '2026-12-06T00:00:00+02:00');
    assert.doesNotMatch(JSON.stringify(schema), noPriceOrVat);
  });

  test('VideoObject JSON-LD has required fields, ISO 8601 uploadDate with timezone, and no prices', () => {
    const isoUploadDatePattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/;
    const schemas = portfolioDemoVideoObjects();
    assert.equal(schemas.length, 31);
    assert.equal(schemas[0]['@type'], 'VideoObject');
    assert.equal(schemas[0].thumbnailUrl, portfolioDemos[0].poster);
    assert.equal(schemas[0].contentUrl, portfolioDemos[0].mp4);
    assert.equal(schemas[0].uploadDate, '2026-12-06T00:00:00+02:00');
    assert.equal(schemas[0].duration, iso8601Duration(33));
    assert.equal(schemas[0].duration, 'PT33S');
    for (const demo of portfolioDemos) {
      assert.match(demo.uploadDate, isoUploadDatePattern, `demo ${demo.slug} uploadDate`);
    }
    for (const schema of schemas) {
      assert.match(schema.uploadDate, isoUploadDatePattern, `VideoObject ${schema.name} uploadDate`);
    }
    assert.equal(iso8601UploadDate('2026-12-06'), '2026-12-06T00:00:00+02:00');
    assert.equal(iso8601UploadDate('2026-12-08T00:00:00+02:00'), '2026-12-08T00:00:00+02:00');
    const serialized = JSON.stringify(portfolioDemoVideoObject(portfolioDemos[0]));
    assert.doesNotMatch(serialized, noPriceOrVat);
    assert.equal('offers' in schemas[0], false);
  });

  test('player is performance-safe and section sits on /portfolio', () => {
    assert.match(pageSource, /<PortfolioDemos \/>/);
    assert.match(playerSource, /muted/);
    assert.match(playerSource, /playsInline/);
    assert.match(playerSource, /preload="none"/);
    assert.doesNotMatch(playerSource, /poster=\{demo\.poster\}|poster="/);
    assert.match(islandSource, /rootMargin: '200px 0px'/);
    assert.match(islandSource, /import\('\.\/PortfolioDemoPlayer'\)/);
    assert.doesNotMatch(islandSource, /framer-motion/);
    assert.match(islandSource, /loading="lazy"/);
    assert.match(islandSource, /decoding="async"/);
    assert.match(cardSource, /PortfolioDemoPlayerIsland/);
    assert.doesNotMatch(cardSource, /from '\.\/PortfolioDemoPlayer'/);
    assert.match(playerSource, /nearViewport \?/);
    assert.doesNotMatch(playerSource, /priority/);
    assert.match(playerSource, /<source src=\{demo\.webm\} type="video\/webm" \/>/);
    assert.match(playerSource, /<source src=\{demo\.mp4\} type="video\/mp4" \/>/);
    assert.match(playerSource, /IntersectionObserver/);
    assert.match(playerSource, /prefers-reduced-motion/);
    assert.match(cardSource, /אתר דמו|typeBadge/);
    assert.match(cardSource, /לאתר הדמו/);
    assert.match(cardSource, /target="_blank"/);
    assert.match(cardSource, /rel="nofollow noopener"/);
    assert.match(cardSource, /bg-blue-600/);
    assert.match(cardSource, /hover:bg-blue-700/);
    assert.match(cardSource, /bg-blue-50/);
    assert.match(cardSource, /text-blue-700/);
    assert.doesNotMatch(showcaseUi, /bg-primary|text-primary|border-l-primary/);
    assert.match(sectionSource, /t\('pdf8'\)/);
    assert.match(sectionSource, /reverse=\{index % 2 === 1\}/);
    assert.doesNotMatch(sectionSource, /md:grid-cols-2/);
    assert.match(cardSource, /pb-24 md:pb-6/);
    assert.doesNotMatch(demosSource + showcaseUi, noPriceOrVat);
    assert.equal(portfolioDemos.length, 31);
    assert.equal(featuredPortfolioDemos().length, 3);
    assert.equal(gridPortfolioDemos().length, 28);
    assert.match(sectionSource, /PortfolioDemoGridIsland/);
    assert.match(gridIslandSource, /צפו בדמו/);
    assert.match(gridIslandSource, /import\('\.\/PortfolioDemoPlayer'\)/);
    assert.match(gridIslandSource, /onClick/);
    assert.doesNotMatch(gridIslandSource, /IntersectionObserver/);
    assert.match(gridIslandSource, /loading="lazy"/);
    assert.match(gridIslandSource, /rel="nofollow noopener"/);
    assert.doesNotMatch(gridIslandSource, /<video/);
    const clinic = getPortfolioDemo('clinic');
    assert.ok(clinic);
    assert.equal(clinic.uploadDate, '2026-12-08T00:00:00+02:00');
    assert.equal(clinic.durationSeconds, 31);
    assert.equal(portfolioDemoVideoObject(clinic).duration, 'PT31S');
    assert.equal(portfolioDemoVideoObject(clinic).thumbnailUrl, clinic.poster);
    assert.equal(portfolioDemoVideoObject(clinic).contentUrl, clinic.mp4);
    for (const demo of gridPortfolioDemos()) {
      assert.match(demo.liveUrl, /^https:\/\/[a-z0-9-]+\.topwebstack\.app$/);
      assert.match(demo.poster, /f_auto,q_auto/);
      assert.match(demo.webm, /f_webm,q_auto/);
      assert.match(demo.mp4, /f_mp4,q_auto/);
      assert.doesNotMatch(demo.description + demo.business, noPriceOrVat);
      assert.match(demo.description, /דמו|דוגמת עבודה/);
    }
  });

  test('landing-pages service shows the landing demo example without changing meta', () => {
    assert.doesNotMatch(landingViewSource, /next\/dynamic/);
    assert.match(
      landingViewSource,
      /import LandingPageDemoExample from '\.\.\/\.\.\/components\/LandingPageDemoExample'/
    );
    assert.match(landingViewSource, /beforeFaq=\{<LandingPageDemoExample \/>\}/);
    assert.match(landingExampleSource, /דוגמה לדף נחיתה שבנינו/);
    assert.match(landingExampleSource, /slug="landing"/);
    assert.match(serviceExampleSource, /href="\/portfolio"/);
    assert.match(serviceExampleSource, /portfolioDemoVideoObject/);
    assert.match(serviceExampleSource, /PortfolioDemoCard/);
    assert.doesNotMatch(landingExampleSource, noPriceOrVat);
    assert.match(landingMetaSource, /בניית ועיצוב דף נחיתה לעסק החל מ-799 ₪ \| Top Webstack/);
    assert.match(landingContentSource, /דף נחיתה החל מ-799 ₪/);
    assert.match(landingExampleSource, /ServiceDemosStrip/);
    assert.match(landingExampleSource, /drive/);
    assert.match(stripSource, /portfolioDemoVideoObject/);
    assert.match(stripSource, /PortfolioDemoGridIsland/);
    assert.doesNotMatch(landingViewSource + stripSource, /next\/dynamic/);
  });

  test('ecommerce and web-development service pages show a demo strip', () => {
    assert.doesNotMatch(ecommercePageSource, /next\/dynamic/);
    assert.match(ecommercePageSource, /ServiceDemosStrip/);
    assert.match(ecommercePageSource, /coffee/);
    assert.match(webDevPageSource, /ServiceDemosStrip/);
    assert.match(webDevPageSource, /cyber/);
    assert.match(ecommercePageSource, /heading="דוגמאות"/);
  });

  test('digital-business-card service shows the card demo example without changing meta', () => {
    assert.doesNotMatch(cardViewSource, /next\/dynamic/);
    assert.match(
      cardViewSource,
      /import DigitalBusinessCardDemoExample from '\.\.\/\.\.\/components\/DigitalBusinessCardDemoExample'/
    );
    assert.match(cardViewSource, /beforeFaq=\{<DigitalBusinessCardDemoExample \/>\}/);
    assert.match(cardExampleSource, /דוגמה לכרטיס ביקור דיגיטלי שבנינו/);
    assert.match(cardExampleSource, /slug="card"/);
    assert.match(serviceExampleSource, /href="\/portfolio"/);
    assert.match(serviceExampleSource, /portfolioDemoVideoObject/);
    assert.match(serviceExampleSource, /PortfolioDemoCard/);
    assert.match(serviceExampleSource, /preload|getPortfolioDemo/);
    assert.doesNotMatch(cardExampleSource + serviceExampleSource, noPriceOrVat);
    assert.match(cardMetaSource, /כרטיס ביקור דיגיטלי לעסקים \| Top Webstack/);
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
