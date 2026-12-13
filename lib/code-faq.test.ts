import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cleanupBlogHtml } from './blog-content-cleanup.ts';
import { injectCodeFaqs, mergeCodeFaqsIntoSchema, plainFaqText } from './code-faq.ts';

describe('code FAQs', () => {
  test('organic, small-business and shopify posts gain visible questions once', () => {
    const organic = cleanupBlogHtml('<p>גוף.</p><div class="faq-section"></div>', 'mh-zh-kydvm-avrgny');
    assert.match(organic, /מה זה קידום אורגני\?/);
    assert.match(organic, /href="\/services\/seo"/);
    assert.equal(cleanupBlogHtml(organic, 'mh-zh-kydvm-avrgny').split('data-code-faq').length - 1, 3);

    const small = cleanupBlogHtml('<div class="faq-section"></div>', 'bnyyt-atrym-laskym-ktnym');
    assert.match(small, /בניית אתרים לעסקים קטנים מתחילה/);
    assert.match(small, /דף נחיתה החל מ-799 ₪/);
    assert.match(small, /אתר תדמית החל מ-1,499 ₪/);
    assert.match(small, /מוכן ביום אחד/);
    assert.match(small, /href="\/services\/web-development">בניית אתר תדמית</);

    const shopify = cleanupBlogHtml('<p>גוף.</p>', 'shopify');
    assert.match(shopify, /האם שופיפיי תומך בעברית ובסליקה ישראלית/);
    assert.match(shopify, /href="\/services\/ecommerce"/);
    assert.match(shopify, /<h2>שאלות נפוצות<\/h2>/);
  });

  test('questions are merged into the existing FAQPage and not duplicated', () => {
    const stored = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BlogPosting', headline: 'קידום' },
        {
          '@type': 'FAQPage',
          mainEntity: [{ '@type': 'Question', name: 'שאלה קיימת', acceptedAnswer: { '@type': 'Answer', text: 'תשובה' } }],
        },
      ],
    });
    const once = JSON.parse(mergeCodeFaqsIntoSchema('mh-zh-kydvm-avrgny', stored));
    const faq = once['@graph'].find((node: { '@type'?: string }) => node['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 4);
    assert.equal(faq.mainEntity.filter((item: { name: string }) => item.name === 'מה זה קידום אורגני?').length, 1);
    assert.equal(plainFaqText(faq.mainEntity[1].acceptedAnswer.text).includes('<'), false);

    const twice = JSON.parse(mergeCodeFaqsIntoSchema('mh-zh-kydvm-avrgny', JSON.stringify(once)));
    const faqAgain = twice['@graph'].find((node: { '@type'?: string }) => node['@type'] === 'FAQPage');
    assert.equal(faqAgain.mainEntity.length, 4);
  });

  test('a post without schema markup gets one FAQPage', () => {
    const parsed = JSON.parse(mergeCodeFaqsIntoSchema('shopify', ''));
    assert.equal(parsed['@type'], 'FAQPage');
    assert.equal(parsed.mainEntity.length, 2);
  });

  test('inject is a no-op for posts without code FAQs', () => {
    const html = '<p>גוף.</p>';
    assert.equal(injectCodeFaqs(html, 'other-post'), html);
  });
});

describe('pardes hanna building post', () => {
  test('shows a prominent link to the service page and does not rely on a redirect', () => {
    const html = cleanupBlogHtml('<p>המדריך.</p>', 'bnyyt-atry-ayntrnt-bprds-chnh');
    assert.match(html, /data-pardes-building-cta/);
    assert.match(html, /href="\/services\/bniyat-atarim-pardes-hana">בניית אתרים בפרדס חנה/);
    assert.match(html, /לקביעת שיחת ייעוץ על בניית אתר בפרדס חנה/);
    assert.equal(html.startsWith('<aside'), true);
  });
});
