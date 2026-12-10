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

  test('matches new WordPress and legacy 410 patterns without affecting /blog/category or /blog/tag', () => {
    assert.equal(isLegacyRepairGonePath('/wp-content/uploads/2019/04/mobile.jpg'), true);
    assert.equal(isLegacyRepairGonePath('/wp-admin/'), true);
    assert.equal(isLegacyRepairGonePath('/wp-json/wp/v2/posts'), true);
    assert.equal(isLegacyRepairGonePath('/screen-repair/'), true);
    assert.equal(isLegacyRepairGonePath('/electronic-components/test'), true);
    assert.equal(isLegacyRepairGonePath('/feed/'), true);
    assert.equal(isLegacyRepairGonePath('/category/uncategorized'), true);
    assert.equal(isLegacyRepairGonePath('/tag/something'), true);
    assert.equal(isLegacyRepairGonePath('/blog/category/seo'), false);
    assert.equal(isLegacyRepairGonePath('/blog/tag/seo'), false);
  });

  test('exports the prefixes and markers used by middleware', () => {
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/a-cellular-lab-in-haifa'));
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/galaxy-screen-replacement'));
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/replacing-a-charging-socket'));
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/wp-content'));
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/screen-repair'));
    assert.ok(LEGACY_REPAIR_PREFIXES.includes('/feed'));
    assert.deepEqual([...LEGACY_REPAIR_SLUG_MARKERS], [
      'cellular-lab',
      'screen-replacement',
      'charging-socket',
      'battery-replacement',
    ]);
    assert.match(LEGACY_REPAIR_GONE_HTML, /noindex/);
    assert.match(LEGACY_REPAIR_GONE_HTML, /Top Webstack/);
  });
});
