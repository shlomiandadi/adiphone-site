import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { REQUIRED_SITEMAP_PATHS } from './sitemapRequired.ts';
import {
  isLegacyRepairGonePath,
  LEGACY_REPAIR_GONE_HTML,
  LEGACY_REPAIR_PREFIXES,
  LEGACY_REPAIR_SLUG_MARKERS,
} from './legacyRepairGone.ts';

describe('legacy cellular-repair 410 matcher', () => {
  test('matches documented old repair URLs and nested paths', () => {
    assert.equal(isLegacyRepairGonePath('/a-cellular-lab-in-haifa'), true);
    assert.equal(isLegacyRepairGonePath('/a-cellular-lab-in-haifa/some-post'), true);
    assert.equal(isLegacyRepairGonePath('/a-cellular-lab-in-haifa/'), true);
    assert.equal(isLegacyRepairGonePath('/galaxy-screen-replacement-6'), true);
    assert.equal(isLegacyRepairGonePath('/galaxy-screen-replacement-6/guide'), true);
    assert.equal(isLegacyRepairGonePath('/replacing-a-charging-socket'), true);
    assert.equal(isLegacyRepairGonePath('/replacing-a-charging-socket/iphone'), true);
  });

  test('matches obvious repair slugs via markers', () => {
    assert.equal(isLegacyRepairGonePath('/iphone-screen-replacement'), true);
    assert.equal(isLegacyRepairGonePath('/battery-replacement-haifa'), true);
    assert.equal(isLegacyRepairGonePath('/haifa-cellular-lab'), true);
    assert.equal(isLegacyRepairGonePath('/fix-charging-socket'), true);
  });

  test('does not match live app, sitemap, or local city routes', () => {
    const live = [
      '/',
      '/about',
      '/contact',
      '/pricing',
      '/blog',
      '/blog/kama-oleh-bniyat-atar-2026',
      '/services/local-seo',
      '/services/seo',
      '/services/bniyat-atarim-haifa',
      '/services/bniyat-atarim-hadera',
      '/portfolio',
      '/faq/local-seo',
      '/check',
      '/services/bniyat-atarim-pardes-hana',
      '/services/bniyat-atarim-caesarea',
      '/services/bniyat-atarim-netanya',
      ...REQUIRED_SITEMAP_PATHS,
    ];
    for (const path of live) {
      assert.equal(isLegacyRepairGonePath(path), false, path);
    }
  });

  test('exports the prefixes and markers used by middleware', () => {
    assert.deepEqual([...LEGACY_REPAIR_PREFIXES], [
      '/a-cellular-lab-in-haifa',
      '/galaxy-screen-replacement',
      '/replacing-a-charging-socket',
    ]);
    assert.deepEqual([...LEGACY_REPAIR_SLUG_MARKERS], [
      'cellular-lab',
      'screen-replacement',
      'charging-socket',
      'battery-replacement',
    ]);
    assert.match(LEGACY_REPAIR_GONE_HTML, /noindex/);
    assert.match(LEGACY_REPAIR_GONE_HTML, /Top Webstak/);
  });
});
