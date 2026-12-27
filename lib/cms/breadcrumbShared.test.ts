import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  breadcrumbListElements,
  fallbackBreadcrumbItems,
  lookupBreadcrumbLeaf,
  omitBreadcrumbList,
  pageOwnsBreadcrumbJsonLd,
} from './breadcrumbFallback.ts';

describe('fallbackBreadcrumbItems', () => {
  test('home has no trail items (URL-only crumbs stay empty)', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/'), []);
  });

  test('single segment uses the Hebrew page name', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/about'), [
      { url: '/about', title: 'אודות', isActive: true },
    ]);
  });

  test('check landing uses בדיקת אתר חינם', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/check'), [
      { url: '/check', title: 'בדיקת אתר חינם', isActive: true },
    ]);
  });

  test('faq hub uses שאלות נפוצות', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/faq'), [
      { url: '/faq', title: 'שאלות נפוצות', isActive: true },
    ]);
  });

  test('faq topic leaf title replaces the slug', () => {
    assert.deepEqual(
      fallbackBreadcrumbItems('/faq/seo', 'קידום אתרים אורגני (SEO)'),
      [
        { url: '/faq', title: 'שאלות נפוצות', isActive: false },
        { url: '/faq/seo', title: 'קידום אתרים אורגני (SEO)', isActive: true },
      ]
    );
  });

  test('nested service path uses Hebrew names, not capitalized slugs', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/services/seo'), [
      { url: '/services', title: 'שירותים', isActive: false },
      { url: '/services/seo', title: 'קידום אורגני', isActive: true },
    ]);
  });

  test('Haifa and Hadera city pages use בניית וקידום in the last crumb', () => {
    assert.equal(
      fallbackBreadcrumbItems('/services/bniyat-atarim-haifa').at(-1)?.title,
      'בניית וקידום אתרים בחיפה'
    );
    assert.equal(
      fallbackBreadcrumbItems('/services/bniyat-atarim-hadera').at(-1)?.title,
      'בניית וקידום אתרים בחדרה'
    );
  });

  test('aeo-geo uses the Hebrew service name', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/services/aeo-geo'), [
      { url: '/services', title: 'שירותים', isActive: false },
      { url: '/services/aeo-geo', title: 'קידום במנועי AI (AEO/GEO)', isActive: true },
    ]);
  });

  test('new service pages use Hebrew names', () => {
    assert.equal(fallbackBreadcrumbItems('/services/landing-pages').at(-1)?.title, 'בניית דף נחיתה');
    assert.equal(fallbackBreadcrumbItems('/services/ppc/meta-ads').at(-1)?.title, 'פרסום בפייסבוק ובאינסטגרם');
    assert.equal(fallbackBreadcrumbItems('/services/ppc/tiktok-ads').at(-1)?.title, 'פרסום בטיקטוק');
    assert.equal(
      fallbackBreadcrumbItems('/services/automation/whatsapp-ai-bot').at(-1)?.title,
      'בוט AI לוואטסאפ'
    );
  });

  test('chatgpt-business-hub uses the Hebrew service name', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/services/chatgpt-business-hub'), [
      { url: '/services', title: 'שירותים', isActive: false },
      {
        url: '/services/chatgpt-business-hub',
        title: 'עסק ב-ChatGPT Business Hub',
        isActive: true,
      },
    ]);
  });

  test('pricing article uses the Hebrew title', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/blog/kama-oleh-bniyat-atar-2026'), [
      { url: '/blog', title: 'בלוג', isActive: false },
      {
        url: '/blog/kama-oleh-bniyat-atar-2026',
        title: 'כמה עולה בניית אתר ב-2026',
        isActive: true,
      },
    ]);
  });

  test('unknown blog slug stays readable until a leaf title is supplied', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/blog/mh-zh-kydvm-avrgny'), [
      { url: '/blog', title: 'בלוג', isActive: false },
      {
        url: '/blog/mh-zh-kydvm-avrgny',
        title: 'mh zh kydvm avrgny',
        isActive: true,
      },
    ]);
  });

  test('blog article leaf title replaces the dashed slug', () => {
    assert.deepEqual(
      fallbackBreadcrumbItems('/blog/mh-zh-kydvm-avrgny', 'מה זה קידום אורגני?'),
      [
        { url: '/blog', title: 'בלוג', isActive: false },
        {
          url: '/blog/mh-zh-kydvm-avrgny',
          title: 'מה זה קידום אורגני?',
          isActive: true,
        },
      ]
    );
  });

  test('category and tag leaf titles replace the last slug', () => {
    const categoryTrail = fallbackBreadcrumbItems('/blog/category/seo', 'קידום אתרים');
    assert.equal(categoryTrail[categoryTrail.length - 1]?.title, 'קידום אתרים');
    const tagTrail = fallbackBreadcrumbItems('/blog/tag/organic-seo', 'קידום אורגני');
    assert.equal(tagTrail[tagTrail.length - 1]?.title, 'קידום אורגני');
  });

  test('portfolio leaf title replaces the project slug', () => {
    const trail = fallbackBreadcrumbItems('/portfolio/some-client-site', 'אתר לקוח');
    assert.equal(trail[trail.length - 1]?.title, 'אתר לקוח');
  });

  test('services path is unchanged when no leaf title is passed', () => {
    assert.deepEqual(fallbackBreadcrumbItems('/services/seo'), [
      { url: '/services', title: 'שירותים', isActive: false },
      { url: '/services/seo', title: 'קידום אורגני', isActive: true },
    ]);
  });
});

describe('BreadcrumbList names follow the visible trail', () => {
  test('last item name is the article title when a leaf title is supplied', () => {
    const trail = fallbackBreadcrumbItems('/blog/mh-zh-kydvm-avrgny', 'מה זה קידום אורגני?');
    const names = ['דף הבית', ...trail.map((item) => item.title)];
    assert.deepEqual(names, ['דף הבית', 'בלוג', 'מה זה קידום אורגני?']);
  });

  test('FAQ topic leaf title replaces the generic pricing slug label', () => {
    const trail = fallbackBreadcrumbItems('/faq/pricing', 'מחירים ועלויות');
    const names = ['דף הבית', ...trail.map((item) => item.title)];
    assert.deepEqual(names, ['דף הבית', 'שאלות נפוצות', 'מחירים ועלויות']);
  });
});

describe('breadcrumbJsonLd ListItem shape', () => {
  test('puts name on ListItem and item as a URL string', () => {
    const trail = fallbackBreadcrumbItems('/faq/pricing', 'מחירים ועלויות');
    const items = [{ url: '/', title: 'דף הבית' }, ...trail];
    assert.deepEqual(breadcrumbListElements(items, 'https://adi-phone.co.il'), [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'דף הבית',
        item: 'https://adi-phone.co.il',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'שאלות נפוצות',
        item: 'https://adi-phone.co.il/faq',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'מחירים ועלויות',
        item: 'https://adi-phone.co.il/faq/pricing',
      },
    ]);
  });
});

describe('visible trail matches the Hebrew names', () => {
  test('services/seo is שירותים then קידום אורגני', () => {
    const names = ['דף הבית', ...fallbackBreadcrumbItems('/services/seo').map((item) => item.title)];
    assert.deepEqual(names, ['דף הבית', 'שירותים', 'קידום אורגני']);
  });
});

describe('pageOwnsBreadcrumbJsonLd', () => {
  test('blog posts, category, tag, and portfolio pages own the list', () => {
    assert.equal(pageOwnsBreadcrumbJsonLd('/blog/mh-zh-kydvm-avrgny'), true);
    assert.equal(pageOwnsBreadcrumbJsonLd('/blog/category/seo'), true);
    assert.equal(pageOwnsBreadcrumbJsonLd('/blog/tag/organic'), true);
    assert.equal(pageOwnsBreadcrumbJsonLd('/portfolio/some-client'), true);
    assert.equal(pageOwnsBreadcrumbJsonLd('/faq/seo'), true);
    assert.equal(pageOwnsBreadcrumbJsonLd('/faq'), false);
    assert.equal(pageOwnsBreadcrumbJsonLd('/blog'), false);
    assert.equal(pageOwnsBreadcrumbJsonLd('/services/seo'), false);
  });
});

describe('lookupBreadcrumbLeaf', () => {
  test('returns the title for a blog path', () => {
    assert.equal(
      lookupBreadcrumbLeaf(
        { '/blog/mh-zh-kydvm-avrgny': 'מה זה קידום אורגני (SEO) ולמה הוא קריטי לעסק שלכם?' },
        '/blog/mh-zh-kydvm-avrgny'
      ),
      'מה זה קידום אורגני (SEO) ולמה הוא קריטי לעסק שלכם?'
    );
  });
});

describe('omitBreadcrumbList', () => {
  test('drops a stored BreadcrumbList and keeps the rest of a graph', () => {
    const kept = omitBreadcrumbList({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BreadcrumbList', itemListElement: [] },
        { '@type': 'FAQPage', mainEntity: [] },
      ],
    }) as { '@graph': Array<{ '@type': string }> };
    assert.deepEqual(kept['@graph'].map((node) => node['@type']), ['FAQPage']);
  });

  test('returns null when the override is only a breadcrumb', () => {
    assert.equal(omitBreadcrumbList({ '@type': 'BreadcrumbList' }), null);
  });
});
