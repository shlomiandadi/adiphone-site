import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  applyBlogCategoryMetadata,
  applyBlogHeadlineOverride,
  applyHardcodedBlogMetadata,
  applyHardcodedPageMetadata,
  BLOG_CATEGORY_META,
  BLOG_META_OVERRIDES,
  blogVisibleHeadline,
  completeOpenGraph,
  DEFAULT_OG_IMAGE,
  PAGE_META_OVERRIDES,
  reapplyCodeMetadata,
  resolveBlogOgImage,
  stripBrandFromHeading,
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
    assert.equal(shopify?.metaTitle, 'חנות שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstack');
    assert.ok((shopify?.metaTitle?.length || 0) <= 60);
    assert.match(shopify?.metaDesc || '', /חנות שופיפיי/);
    assert.equal(smallBiz?.metaTitle, 'בניית אתרים לעסקים קטנים: כמה זה עולה ב-2026 | Top Webstack');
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
      title: { absolute: 'שופיפיי בעברית: יתרונות, חסרונות ומחיר חנות Shopify | Top Webstack' },
      description: 'old shopify desc',
      openGraph: { title: 'old og', description: 'old og desc' },
      twitter: { title: 'old tw', description: 'old tw desc' },
    });
    assert.deepEqual(shopify.title, {
      absolute: 'חנות שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstack',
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
      absolute: 'בניית אתרים לעסקים קטנים: כמה זה עולה ב-2026 | Top Webstack',
    });
    assert.equal(small.description, BLOG_META_OVERRIDES['bnyyt-atrym-laskym-ktnym'].metaDesc);
    assert.equal(small.openGraph?.title, BLOG_META_OVERRIDES['bnyyt-atrym-laskym-ktnym'].metaTitle);
    assert.equal(
      small.twitter && 'title' in small.twitter ? small.twitter.title : '',
      BLOG_META_OVERRIDES['bnyyt-atrym-laskym-ktnym'].metaTitle
    );
  });

  test('AI blog title does not compete with the AI service head term', () => {
    const row = BLOG_META_OVERRIDES['ptrvnvt-bynh-mlakvtyt'];
    assert.equal(row.metaTitle, 'בינה מלאכותית לעסקים: מדריך מעשי | Top Webstack');
    assert.ok((row.metaTitle?.length || 0) <= 60);
    const merged = applyHardcodedBlogMetadata('ptrvnvt-bynh-mlakvtyt', {
      title: { absolute: 'בינה מלאכותית לעסקים: מדריך מעשי ליישום ב-2026 | Top Webstack' },
      description: 'old ai blog',
    });
    assert.deepEqual(merged.title, { absolute: row.metaTitle });
    assert.equal(merged.description, row.metaDesc);
  });

  test('mh-zh-seo title is re-applied after the seo-agent title', () => {
    const row = BLOG_META_OVERRIDES['mh-zh-seo'];
    assert.equal(row.metaTitle, 'מה זה SEO? מדריך קידום אתרים למתחילים | Top Webstack');
    assert.ok((row.metaTitle?.length || 0) <= 60);
    assert.match(row.metaTitle || '', /^מה זה SEO\?/);
    assert.ok((row.metaDesc?.length || 0) >= 120);

    const merged = applyHardcodedBlogMetadata('mh-zh-seo', {
      title: { absolute: 'SEO למתחילים: המדריך המלא לקידום אתרים אורגני' },
      description: 'המדריך המלא לקידום אתרים אורגני, צעד אחר צעד.',
      openGraph: { title: 'SEO למתחילים: המדריך המלא לקידום אתרים אורגני', description: 'old og' },
      twitter: { title: 'old tw', description: 'old tw desc' },
    });
    assert.deepEqual(merged.title, { absolute: row.metaTitle });
    assert.equal(merged.description, row.metaDesc);
    assert.equal(merged.openGraph?.title, row.metaTitle);
    assert.equal(merged.openGraph?.description, row.metaDesc);
    assert.equal(merged.twitter && 'title' in merged.twitter ? merged.twitter.title : '', row.metaTitle);
  });
});

describe('stripBrandFromHeading', () => {
  test('drops trailing brand from blog H1 sources without touching inner titles', () => {
    assert.equal(
      stripBrandFromHeading('פתרונות בינה מלאכותית: מדריך מעשי לעסק | Top Webstack'),
      'פתרונות בינה מלאכותית: מדריך מעשי לעסק'
    );
    assert.equal(stripBrandFromHeading('אתר שופיפיי בעברית| Top Webstack'), 'אתר שופיפיי בעברית');
    assert.equal(stripBrandFromHeading('מה זה SEO - Top Webstack'), 'מה זה SEO');
    assert.equal(stripBrandFromHeading('בניית אתר לעסק קטן'), 'בניית אתר לעסק קטן');
  });

  test('small-business H1 and JSON-LD headline carry the plural phrase without the brand', () => {
    const heading = blogVisibleHeadline('bnyyt-atrym-laskym-ktnym', 'fallback');
    assert.equal(heading, 'בניית אתרים לעסקים קטנים: כמה זה עולה ב-2026');
    assert.match(heading, /בניית אתרים לעסקים קטנים/);
    assert.equal(heading.includes('Top Webstack'), false);

    const json = applyBlogHeadlineOverride(
      JSON.stringify({ '@type': 'BlogPosting', headline: 'כותרת מהמסד' }),
      'bnyyt-atrym-laskym-ktnym'
    );
    assert.equal(JSON.parse(json).headline, heading);
  });

  test('JSON-LD headline override is limited to the small-business slug', () => {
    const stored = JSON.stringify({ '@type': 'BlogPosting', headline: 'כותרת מהמסד' });
    for (const slug of ['mh-zh-seo', 'ptrvnvt-bynh-mlakvtyt', 'shopify'] as const) {
      assert.ok(BLOG_META_OVERRIDES[slug]?.metaTitle);
      assert.equal(applyBlogHeadlineOverride(stored, slug), stored);
    }
  });
});

describe('blog category meta', () => {
  test('web-development category has unique branded title and description', () => {
    const row = BLOG_CATEGORY_META['web-development'];
    assert.ok(row);
    assert.ok(row.title.length >= 50 && row.title.length <= 60, `title is ${row.title.length}`);
    assert.match(row.title, /\| Top Webstack$/);
    assert.match(row.title, /בניית אתרים/);
    assert.match(row.title, /פיתוח אתרים/);
    assert.ok(row.description.length >= 140 && row.description.length <= 155, `desc is ${row.description.length}`);
    assert.match(row.description, /בניית אתרים/);
    assert.match(row.description, /פיתוח אתרים/);
    assert.equal(row.description.includes('מע"מ'), false);
    assert.equal(row.introHref, '/services/web-development');
    assert.equal(row.introAnchor, 'בניית אתרים');
    assert.match(row.intro, /בניית אתרים/);
  });

  test('category metadata sets a self canonical and unique title vs /blog', () => {
    const merged = applyBlogCategoryMetadata('web-development', {
      title: { absolute: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack' },
      description: 'בלוג בניית וקידום אתרים של Top Webstack: מדריכים מעשיים ל-SEO.',
      alternates: { canonical: '/blog' },
    });
    assert.deepEqual(merged.title, { absolute: BLOG_CATEGORY_META['web-development'].title });
    assert.equal(merged.description, BLOG_CATEGORY_META['web-development'].description);
    assert.equal(merged.alternates?.canonical, 'https://topwebstack.co.il/blog/category/web-development');

    const other = applyBlogCategoryMetadata('seo', {
      title: { absolute: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack' },
      description: 'shared',
      alternates: { canonical: '/blog' },
    });
    assert.equal(other.alternates?.canonical, 'https://topwebstack.co.il/blog/category/seo');
    assert.deepEqual(other.title, {
      absolute: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack',
    });
  });
});

describe('service page meta overrides', () => {
  test('titles stay within 60 characters and keep the keyword first', () => {
    const expectedStart: Record<string, string> = {
      '/services/seo': 'קידום אתרים בגוגל',
      '/services/web-development': 'בניית אתר תדמית',
      '/services/ecommerce': 'בניית חנות וירטואלית',
    };
    for (const [path, start] of Object.entries(expectedStart)) {
      const row = PAGE_META_OVERRIDES[path];
      assert.ok(row, path);
      assert.ok(row.title.length <= 60, `${path} title is ${row.title.length} chars`);
      assert.ok(row.title.startsWith(start), row.title);
      assert.match(row.title, /\| Top Webstack$/);
      assert.ok(row.description.length >= 120 && row.description.length <= 170, `${path} description is ${row.description.length}`);
    }
  });

  test('homepage title wins over a stale Neon/CMS row', () => {
    const row = PAGE_META_OVERRIDES['/'];
    const stale = 'בניית וקידום אתרים בפרדס חנה-כרכור | Top Webstack – עדי פון';
    const merged = applyHardcodedPageMetadata('/', {
      title: { absolute: stale },
      description: 'old',
      openGraph: { title: stale, locale: 'he_IL', siteName: 'Top Webstack' },
    });
    assert.deepEqual(merged.title, { absolute: row.title });
    assert.equal(merged.openGraph?.title, row.title);
    assert.match(row.title, /\| Top Webstack$/);
    assert.doesNotMatch(row.title, /עדי פון/);
  });

  test('ppc title and og/twitter titles win over a stale CMS row', () => {
    const row = PAGE_META_OVERRIDES['/services/ppc'];
    const stale =
      'שירותי קידום ממומן (PPC) | Top Webstack | קמפיינים מנצחים בגוגל';
    const merged = applyHardcodedPageMetadata('/services/ppc', {
      title: { absolute: stale },
      description: row.description,
      openGraph: { title: stale, description: row.description },
      twitter: { title: stale, description: row.description },
    });
    assert.deepEqual(merged.title, { absolute: row.title });
    assert.equal(merged.description, row.description);
    assert.equal(merged.openGraph?.title, row.title);
    assert.equal(merged.twitter?.title, row.title);
    assert.match(row.title, /\| Top Webstack$/);
    assert.ok(row.title.length <= 60, `ppc title is ${row.title.length} chars`);
  });

  test('wordpress title and description win over a CMS row', () => {
    const row = PAGE_META_OVERRIDES['/services/wordpress'];
    const merged = applyHardcodedPageMetadata('/services/wordpress', {
      title: { absolute: 'פיתוח אתרי וורדפרס | Top Webstack | מומחים לבניית אתרי WordPress' },
      description: 'old',
      alternates: { canonical: 'https://adi-phone.co.il/services/wordpress' },
    });
    assert.deepEqual(merged.title, { absolute: row.title });
    assert.equal(merged.description, row.description);
    assert.equal(merged.alternates?.canonical, 'https://topwebstack.co.il/services/wordpress');
    assert.match(row.title, /בניית אתר וורדפרס החל מ-1,499 ₪/);
    assert.match(row.description, /בניית אתר וורדפרס \(WordPress\) לעסק החל מ-1,499 ₪/);
    assert.match(row.description, /WordPress/);
  });

  test('local-seo description includes קידום בגוגל מפות and wins over a CMS row', () => {
    const row = PAGE_META_OVERRIDES['/services/local-seo'];
    const merged = applyHardcodedPageMetadata('/services/local-seo', {
      title: { absolute: 'old title | Top Webstack' },
      description: 'old',
    });
    assert.deepEqual(merged.title, { absolute: row.title });
    assert.equal(merged.description, row.description);
    assert.match(row.description, /קידום בגוגל מפות/);
    assert.equal(merged.openGraph?.description, row.description);
    assert.equal(merged.twitter?.description, row.description);
  });

  test('web-development description and self canonical win over the CMS row', () => {
    const row = PAGE_META_OVERRIDES['/services/web-development'];
    const merged = applyHardcodedPageMetadata('/services/web-development', {
      title: { absolute: 'בניית אתר תדמית לעסקים | בהתאמה אישית | Top Webstack' },
      description:
        'זקוקים לאתר תדמית מקצועי? אנו ב-Top Webstack מתמחים בבניית אתרים בהתאמה אישית לעסקים, המעוצבים בקפידה ומותאמים לצרכים הייחודיים שלכם. צרו קשר עוד היום!',
      alternates: { canonical: 'https://adi-phone.co.il/' },
      openGraph: {
        title: 'old',
        description: 'old og',
        url: 'https://adi-phone.co.il/',
      },
    });
    assert.deepEqual(merged.title, { absolute: row.title });
    assert.equal(merged.description, row.description);
    assert.equal(merged.alternates?.canonical, 'https://topwebstack.co.il/services/web-development');
    assert.equal(merged.openGraph?.url, 'https://topwebstack.co.il/services/web-development');
    assert.equal(merged.openGraph?.description, row.description);
  });

  test('local code description is restored after a CMS overwrite', () => {
    const code = {
      title: { absolute: 'בניית אתרים בחיפה לעסקים | Top Webstack' },
      description: 'בניית אתרים בחיפה, בהדר, בכרמל, בקריות ובמפרץ. אתר שמסביר את השירות.',
      openGraph: {
        title: 'בניית אתרים בחיפה לעסקים | Top Webstack',
        description: 'אתרים לעסקים בחיפה, בקריות ובמטרופולין.',
        url: 'https://adi-phone.co.il/services/bniyat-atarim-haifa',
      },
      twitter: {
        title: 'בניית אתרים בחיפה לעסקים | Top Webstack',
        description: 'אתרים לעסקים בחיפה, בקריות ובמטרופולין.',
      },
    };
    const merged = reapplyCodeMetadata('/services/bniyat-atarim-haifa', code, {
      ...code,
      description: 'בניית אתרים בחיפה ובקריות: אתרי תדמית, חנויות ומערכות.',
      alternates: { canonical: 'https://example.com/old' },
    });
    assert.equal(merged.description, code.description);
    assert.equal(merged.alternates?.canonical, 'https://topwebstack.co.il/services/bniyat-atarim-haifa');
    assert.equal(merged.openGraph?.description, 'אתרים לעסקים בחיפה, בקריות ובמטרופולין.');
    assert.equal(merged.description?.includes('אתרי תדמית'), false);
  });
});

describe('completeOpenGraph', () => {
  test('fills url, type, siteName and default image when they are missing', () => {
    const merged = completeOpenGraph('/privacy-policy', { title: 'פרטיות' });
    assert.equal(merged.openGraph?.url, 'https://topwebstack.co.il/privacy-policy');
    assert.equal(merged.openGraph?.type, 'website');
    assert.equal(merged.openGraph?.siteName, 'Top Webstack');
    assert.equal(merged.openGraph?.locale, 'he_IL');
    const images = merged.openGraph?.images;
    assert.ok(Array.isArray(images) && images.length === 1);
  });

  test('replaces a homepage og:url inherited on an inner page', () => {
    const merged = completeOpenGraph('/terms', {
      openGraph: { url: 'https://topwebstack.co.il', title: 'תנאים' },
    });
    assert.equal(merged.openGraph?.url, 'https://topwebstack.co.il/terms');
    assert.equal(merged.openGraph?.title, 'תנאים');
  });

  test('keeps a correct existing url and images', () => {
    const merged = completeOpenGraph('/services/seo', {
      openGraph: {
        url: 'https://topwebstack.co.il/services/seo',
        type: 'website',
        images: [{ url: '/services/seo/opengraph-image' }],
      },
    });
    assert.equal(merged.openGraph?.url, 'https://topwebstack.co.il/services/seo');
    assert.deepEqual(merged.openGraph?.images, [{ url: '/services/seo/opengraph-image' }]);
  });
});
