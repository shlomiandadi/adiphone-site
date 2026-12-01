import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  applyHardcodedBlogMetadata,
  BLOG_META_OVERRIDES,
  completeOpenGraph,
  DEFAULT_OG_IMAGE,
  resolveBlogOgImage,
} from './seo.ts';

describe('resolveBlogOgImage', () => {
  test('empty ogImage and mainImage fall back to the default OG image', () => {
    assert.deepEqual(
      resolveBlogOgImage({ title: 'A post', ogImage: '', mainImage: '' }),
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      }
    );
    assert.deepEqual(
      resolveBlogOgImage({ title: 'A post', ogImage: null, mainImage: '   ' }),
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      }
    );
  });

  test('mainImage is used when ogImage is empty', () => {
    const mainImage = 'https://cdn.example.com/hero.jpg';
    assert.deepEqual(
      resolveBlogOgImage({ title: 'Hero post', ogImage: '', mainImage }),
      {
        url: mainImage,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: 'Hero post',
      }
    );
  });
});

describe('blog meta overrides', () => {
  test('shopify and small-business titles are unique, branded, and within ~60 chars', () => {
    const shopify = BLOG_META_OVERRIDES.shopify;
    const smallBiz = BLOG_META_OVERRIDES['bnyyt-atrym-laskym-ktnym'];
    assert.equal(shopify?.metaTitle, 'אתר שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstak');
    assert.ok((shopify?.metaTitle?.length || 0) <= 60);
    assert.match(shopify?.metaDesc || '', /אתר שופיפיי/);
    assert.equal(smallBiz?.metaTitle, 'בניית אתר לעסק קטן: כמה זה עולה ב-2026 | Top Webstak');
    const titles = Object.entries(BLOG_META_OVERRIDES)
      .map(([slug, row]) => ({ slug, title: row.metaTitle }))
      .filter((row) => row.title);
    const counts = new Map<string, string[]>();
    for (const row of titles) {
      const list = counts.get(row.title!) || [];
      list.push(row.slug);
      counts.set(row.title!, list);
    }
    for (const [title, slugs] of counts) {
      assert.equal(slugs.length, 1, `duplicate meta title "${title}" on ${slugs.join(', ')}`);
    }
  });

  test('hardcoded blog metadata wins over CMS/seo-agent titles after merge', () => {
    const shopify = applyHardcodedBlogMetadata('shopify', {
      title: { absolute: 'שופיפיי בעברית: יתרונות, חסרונות ומחיר חנות Shopify | Top Webstak' },
      description: 'old shopify desc',
      openGraph: { title: 'old og', description: 'old og desc' },
      twitter: { title: 'old tw', description: 'old tw desc' },
    });
    assert.deepEqual(shopify.title, {
      absolute: 'אתר שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstak',
    });
    assert.equal(
      shopify.description,
      BLOG_META_OVERRIDES.shopify.metaDesc
    );
    assert.equal(shopify.openGraph?.title, BLOG_META_OVERRIDES.shopify.metaTitle);
    assert.equal(shopify.openGraph?.description, BLOG_META_OVERRIDES.shopify.metaDesc);
    assert.equal(shopify.twitter && 'title' in shopify.twitter ? shopify.twitter.title : '', BLOG_META_OVERRIDES.shopify.metaTitle);

    const small = applyHardcodedBlogMetadata('bnyyt-atrym-laskym-ktnym', {
      title: 'בניית אתרים לעסקים קטנים',
      description: 'old small biz',
    });
    assert.deepEqual(small.title, {
      absolute: 'בניית אתר לעסק קטן: כמה זה עולה ב-2026 | Top Webstak',
    });
    assert.equal(small.description, BLOG_META_OVERRIDES['bnyyt-atrym-laskym-ktnym'].metaDesc);
  });
});

describe('completeOpenGraph', () => {
  test('fills url, type and default image when they are missing', () => {
    const merged = completeOpenGraph('/privacy-policy', { title: 'פרטיות' });
    assert.equal(merged.openGraph?.url, 'https://adi-phone.co.il/privacy-policy');
    assert.equal(merged.openGraph?.type, 'website');
    const images = merged.openGraph?.images;
    assert.ok(Array.isArray(images) && images.length === 1);
  });

  test('replaces a homepage og:url inherited on an inner page', () => {
    const merged = completeOpenGraph('/terms', {
      openGraph: { url: 'https://adi-phone.co.il', title: 'תנאים' },
    });
    assert.equal(merged.openGraph?.url, 'https://adi-phone.co.il/terms');
    assert.equal(merged.openGraph?.title, 'תנאים');
  });

  test('keeps a correct existing url and images', () => {
    const merged = completeOpenGraph('/services/seo', {
      openGraph: {
        url: 'https://adi-phone.co.il/services/seo',
        type: 'website',
        images: [{ url: '/services/seo/opengraph-image' }],
      },
    });
    assert.equal(merged.openGraph?.url, 'https://adi-phone.co.il/services/seo');
    assert.deepEqual(merged.openGraph?.images, [{ url: '/services/seo/opengraph-image' }]);
  });
});
