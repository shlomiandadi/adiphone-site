import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cleanupBlogHtml, extractAndStripAioSummary } from './blog-content-cleanup.ts';
import { enhanceBlogHtml } from './blog-article-enhance.ts';

describe('cleanupBlogHtml', () => {
  test('removes the generic summary box and broken related list', () => {
    const html = `
<div class="aio-summary"> <strong>בקיצרה:</strong> <p>מידע מקצועי</p></div>
<p>למידע נוסף על<strong>לפתרונות בינה מלאכותית</strong>, עיינו גם ב<a href="/privacy-policy">מדיניות פרטיות</a>.</p>
<p>תוכן אמיתי נשאר.</p>
<h2>מושגים מרכזיים</h2> <dl class="entity-definitions"><dt>x</dt><dd>y</dd></dl>
<h2>מאמרים קשורים באתר</h2> <ul class="internal-links"><li><a href="/privacy-policy">מדיניות פרטיות</a></li></ul>
<p>עוד תוכן.</p>`;
    const extracted = extractAndStripAioSummary(html);
    assert.deepEqual(extracted.takeaways, ['מידע מקצועי']);
    const cleaned = cleanupBlogHtml(html, 'ptrvnvt-bynh-mlakvtyt');
    assert.equal(cleaned.includes('בקיצרה'), false);
    assert.equal(cleaned.includes('aio-summary'), false);
    assert.equal(cleaned.includes('עיינו גם'), false);
    assert.equal(cleaned.includes('מדיניות פרטיות'), false);
    assert.equal(cleaned.includes('תוכן אמיתי נשאר'), true);
    assert.equal(cleaned.includes('עוד תוכן'), true);
  });

  test('replaces the encyclopedic AI intro on the target slug only', () => {
    const html = '<p>בינה מלאכותית (AI) היא ענף במדעי המחשב שמטרתו לפתח מכונות המסוגלות לחשוב, ללמוד, להבין, ולבצע משימות באופן המדמה אינטליגנציה אנושית.</p>';
    const cleaned = cleanupBlogHtml(html, 'ptrvnvt-bynh-mlakvtyt');
    assert.equal(cleaned.includes('ענף במדעי המחשב'), false);
    assert.equal(cleaned.includes('/services/aeo-geo'), true);
    assert.equal(cleanupBlogHtml(html, 'other-post').includes('ענף במדעי המחשב'), true);
  });

  test('adds city and AEO contextual links on target slugs only', () => {
    const local = cleanupBlogHtml('<h2>איך מתחילים</h2><p>תוכן.</p>', 'bnyyt-atrym-laskym-ktnym');
    assert.equal(local.includes('/services/bniyat-atarim-haifa'), true);
    assert.equal(local.includes('/services/web-development'), true);
    assert.match(local, /data-small-business-cost-intro/);
    assert.match(local, /דף נחיתה החל מ-799 ₪/);
    assert.match(local, /אתר תדמית החל מ-1,499 ₪/);
    assert.match(local, /מוכן ביום אחד/);
    assert.equal(local.includes('/services/web-development">בניית אתר תדמית לעסקים'), true);
    const seo = cleanupBlogHtml('<p>תוכן.</p>', 'mh-zh-seo');
    assert.equal(seo.includes('/services/aeo-geo'), true);
    assert.equal(cleanupBlogHtml('<p>תוכן.</p>', 'other-post').includes('/services/aeo-geo'), false);
  });

  test('small-business post injects a WhatsApp CTA once after the cost heading section', () => {
    const costH2 = '<h2>כמה עולה בניית אתר לעסק קטן</h2>';
    const nextH2 = '<h2>איך בוחרים סוג אתר</h2>';
    const html = `<p>פתיחה.</p>${costH2}<p>פירוט עלות.</p>${nextH2}<p>המשך.</p>`;
    const cleaned = cleanupBlogHtml(html, 'bnyyt-atrym-laskym-ktnym');
    assert.equal(cleaned.split('data-small-business-wa-cta').length - 1, 1);
    assert.match(cleaned, /רוצים הצעת מחיר לאתר של העסק\?/);
    assert.match(cleaned, /דברו איתנו בוואטסאפ/);
    assert.match(
      cleaned,
      /href="https:\/\/wa\.me\/972509159951\?text=שלום%2C%20אשמח%20לקבוע%20שיחת%20ייעוץ%20לבניית%20אתר%20תדמית\."/
    );
    assert.match(cleaned, /rel="noopener"/);
    assert.match(cleaned, /target="_blank"/);
    assert.match(cleaned, /data-cta="true"/);
    assert.match(cleaned, /!text-white/);
    assert.match(cleaned, /!no-underline/);
    assert.match(cleaned, /hover:!no-underline/);
    const waAt = cleaned.indexOf('data-small-business-wa-cta');
    const costAt = cleaned.indexOf(costH2);
    const nextAt = cleaned.indexOf(nextH2);
    assert.equal(waAt !== -1 && costAt !== -1 && nextAt !== -1 && costAt < waAt && waAt < nextAt, true);
    assert.equal(cleaned.includes('מע״מ') || cleaned.includes('מע"מ'), false);

    const again = cleanupBlogHtml(cleaned, 'bnyyt-atrym-laskym-ktnym');
    assert.equal(again.split('data-small-business-wa-cta').length - 1, 1);

    const missingHeading = cleanupBlogHtml('<h2>נושא אחר</h2><p>תוכן.</p>', 'bnyyt-atrym-laskym-ktnym');
    assert.equal(missingHeading.includes('data-small-business-wa-cta'), false);
    assert.equal(cleanupBlogHtml(html, 'other-post').includes('data-small-business-wa-cta'), false);
  });

  test('shopify slug links the first paragraph and adds an ecommerce CTA', () => {
    const html =
      '<p>הקמת חנות מקוונת היא צעד משמעותי עבור עסקים רבים, ופלטפורמת shopify הפכה לפופולרית.</p><p>פסקה שנייה.</p>';
    const cleaned = cleanupBlogHtml(html, 'shopify');
    assert.match(
      cleaned,
      /<p>הקמת <a href="\/services\/ecommerce">חנות מקוונת<\/a> היא צעד משמעותי/
    );
    assert.match(
      cleaned,
      /data-shopify-cta><a href="\/services\/ecommerce">רוצים חנות שופיפיי בעברית\? נקים לכם אותה<\/a>/
    );
    assert.equal(cleanupBlogHtml(html, 'other-post').includes('/services/ecommerce'), false);
    const alreadyLinked =
      '<p>הקמת <a href="/services/ecommerce">חנות מקוונת</a> כבר מקושרת.</p>';
    const once = cleanupBlogHtml(alreadyLinked, 'shopify');
    assert.equal(once.split('href="/services/ecommerce"').length - 1, 3);
  });

  test('ecommerce store post wraps the first phrase and injects a top CTA', () => {
    const html =
      '<h2>איך בוחרים</h2><p>בניית חנות אינטרנטית מתחילה בפלטפורמה. אחר כך שוב בניית חנות אינטרנטית.</p>';
    const cleaned = cleanupBlogHtml(html, 'bnyyt-chnvyvt-avnlyyn');
    assert.match(cleaned, /data-ecommerce-post-cta/);
    assert.equal(cleaned.startsWith('<aside'), true);
    assert.equal(cleaned.split('href="/services/ecommerce">בניית חנות אינטרנטית').length - 1, 2);
    assert.equal(cleaned.includes('data-ecommerce-phrase-fallback'), false);
    assert.equal(cleanupBlogHtml(html, 'other-post').includes('/services/ecommerce'), false);

    const missing = cleanupBlogHtml('<p>תוכן על חנויות.</p>', 'bnyyt-chnvyvt-avnlyyn');
    assert.match(missing, /data-ecommerce-phrase-fallback/);
    assert.match(missing, /href="\/services\/ecommerce">בניית חנות אינטרנטית/);
  });

  test('AI solutions post wraps the first business-facing phrase or falls back', () => {
    const html = '<p>המדריך הזה מסביר בינה מלאכותית לעסקים בלי ז׳רגון מיותר.</p>';
    const cleaned = cleanupBlogHtml(html, 'ptrvnvt-bynh-mlakvtyt');
    assert.match(
      cleaned,
      /המדריך הזה מסביר <a href="\/services\/ai">בינה מלאכותית לעסקים<\/a> בלי/
    );
    assert.equal(cleaned.includes('data-ai-phrase-fallback'), false);
    assert.equal(cleanupBlogHtml('<p>תוכן.</p>', 'other-post').includes('/services/ai'), false);

    const encyclopedia =
      '<p>בינה מלאכותית (AI) היא ענף במדעי המחשב שמטרתו לפתח מכונות המסוגלות לחשוב, ללמוד, להבין, ולבצע משימות באופן המדמה אינטליגנציה אנושית.</p>';
    const fallback = cleanupBlogHtml(encyclopedia, 'ptrvnvt-bynh-mlakvtyt');
    assert.match(fallback, /data-ai-phrase-fallback/);
    assert.match(fallback, /href="\/services\/ai">בינה מלאכותית לעסקים/);
  });

  test('campaign management post injects an aside once before the how-to-choose heading', () => {
    const heading = '<h2>איך לבחור ניהול קמפיין ממומן</h2>';
    const html = `<p>פתיחה.</p>${heading}<p>המשך.</p>`;
    const cleaned = cleanupBlogHtml(html, 'nyhvl-kmpyyn-mmvmn');
    assert.equal(cleaned.split('data-campaign-mgmt-cta').length - 1, 1);
    assert.match(
      cleaned,
      /data-campaign-mgmt-cta[\s\S]*<h2 class="mb-3 text-2xl font-bold text-gray-900">ניהול קמפיינים<\/h2>/
    );
    assert.match(
      cleaned,
      /href="\/services\/ppc">ניהול קמפיינים ממומנים<\/a>/
    );
    const asideAt = cleaned.indexOf('data-campaign-mgmt-cta');
    const headingAt = cleaned.indexOf(heading);
    assert.equal(asideAt !== -1 && asideAt < headingAt, true);
    assert.match(cleaned, /data-contextual-links="nyhvl-kmpyyn-mmvmn"/);

    const again = cleanupBlogHtml(cleaned, 'nyhvl-kmpyyn-mmvmn');
    assert.equal(again.split('data-campaign-mgmt-cta').length - 1, 1);
    assert.equal(again, cleaned);
  });

  test('campaign management aside is skipped when the how-to-choose heading is missing', () => {
    const html = '<h2>נושא אחר</h2><p>תוכן על קמפיינים.</p>';
    const cleaned = cleanupBlogHtml(html, 'nyhvl-kmpyyn-mmvmn');
    assert.equal(cleaned.includes('data-campaign-mgmt-cta'), false);
    assert.equal(cleaned.includes('<h2>ניהול קמפיינים</h2>'), false);
    assert.equal(cleaned.includes('<h2>נושא אחר</h2>'), true);
    assert.equal(cleaned.includes('<p>תוכן על קמפיינים.</p>'), true);
  });

  test('injects distinct ChatGPT Business Hub anchors on the two AI posts', () => {
    const profile = cleanupBlogHtml('<p>תוכן.</p>', 'chatgpt-business-mvl-profil-chevra');
    const bot = cleanupBlogHtml('<p>תוכן.</p>', 'ai-bot-for-businesses');
    assert.match(profile, /לתבוע ולנהל את כרטיס החברה ב-ChatGPT/);
    assert.match(bot, /לחבר את העסק ל-ChatGPT Business Hub/);
    assert.equal(profile.includes('/services/chatgpt-business-hub'), true);
    assert.equal(bot.includes('/services/chatgpt-business-hub'), true);
    assert.equal(cleanupBlogHtml('<p>תוכן.</p>', 'other-post').includes('/services/chatgpt-business-hub'), false);
  });
});

describe('extractAndStripAioSummary', () => {
  test('returns lead plus up to three bullets and strips the block from the body', () => {
    const html = `
<div class="aio-summary">
<p class="aio-lead">קידום אורגני הוא הופעה בגוגל בלי לשלם על כל קליק.</p>
<ul class="aio-bullets">
<li>הוא נבנה מתוכן, טכניקה וסמכות לאורך זמן.</li>
<li>זה לא פרסום ממומן — התוצאות נשארות גם אחרי שהתקציב נעצר.</li>
<li>לעסקים מקומיים הוא מביא פניות מלקוחות שמחפשים עכשיו.</li>
<li>משפט חמישי לא אמור להיכנס לתיבה.</li>
</ul>
</div>
<h2>מה זה קידום אורגני?</h2>
<p>גוף המאמר.</p>`;
    const { html: body, takeaways } = extractAndStripAioSummary(html);
    assert.deepEqual(takeaways, [
      'קידום אורגני הוא הופעה בגוגל בלי לשלם על כל קליק.',
      'הוא נבנה מתוכן, טכניקה וסמכות לאורך זמן.',
      'זה לא פרסום ממומן — התוצאות נשארות גם אחרי שהתקציב נעצר.',
      'לעסקים מקומיים הוא מביא פניות מלקוחות שמחפשים עכשיו.',
    ]);
    assert.equal(body.includes('aio-summary'), false);
    assert.equal(body.includes('aio-lead'), false);
    assert.equal(body.includes('גוף המאמר'), true);
    assert.equal(cleanupBlogHtml(html).includes('aio-summary'), false);
  });

  test('returns no takeaways when the article has no summary', () => {
    const html = '<h2>מה זה קידום אורגני?</h2><p>גוף.</p>';
    const { html: body, takeaways } = extractAndStripAioSummary(html);
    assert.deepEqual(takeaways, []);
    assert.equal(body, html);
  });
});

describe('blog article takeaways vs TOC', () => {
  test('takeaways are summary sentences while TOC still lists H2s once', () => {
    const html = `
<div class="aio-summary">
<p class="aio-lead">תשובה קצרה על קידום אורגני.</p>
<ul class="aio-bullets">
<li>נקודה שנייה.</li>
<li>נקודה שלישית.</li>
</ul>
</div>
<h2>מה זה קידום אורגני?</h2>
<p>תשובה ארוכה.</p>
<h2>למי זה מתאים?</h2>
<p>לעסקים.</p>
<h2>סיכום</h2>
<p>סיום.</p>
<h2>שאלות נפוצות</h2>
<details><summary>שאלה</summary><p>תשובה</p></details>
<a href="/contact" class="article-cta"><h3>רוצים לדעת עוד?</h3><p>צרו קשר.</p></a>`;
    const { html: withoutSummary, takeaways } = extractAndStripAioSummary(html);
    const prepared = enhanceBlogHtml(cleanupBlogHtml(withoutSummary));
    assert.deepEqual(takeaways, [
      'תשובה קצרה על קידום אורגני.',
      'נקודה שנייה.',
      'נקודה שלישית.',
    ]);
    assert.deepEqual(
      prepared.takeawayHeadings.map((h) => h.text),
      ['מה זה קידום אורגני?', 'למי זה מתאים?', 'סיכום']
    );
    assert.equal(takeaways.some((t) => prepared.takeawayHeadings.some((h) => h.text === t)), false);
    assert.match(prepared.html, /class="article-cta"/);
    assert.equal(prepared.html.includes('aio-summary'), false);
  });
});
