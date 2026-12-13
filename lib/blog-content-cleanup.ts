import { injectCodeFaqs } from './code-faq.ts';

const GENERIC_AI_INTRO =
  /<p>\s*בינה מלאכותית \(AI\) היא ענף במדעי המחשב[\s\S]*?<\/p>/i;

const PRACTICAL_AI_INTRO = `<p>ב-Top Webstack אנחנו מיישמים בינה מלאכותית בעסק ככלים שעובדים באתר ובשיווק: צ׳אטבוט שמענה פניות, מערכת לידים, ו<a href="/services/aeo-geo">קידום במנועי AI</a> כדי שהעסק יופיע בתשובות של ChatGPT ו-Gemini. המדריך הזה מתאר איך לבחור ולהטמיע פתרונות כאלה, בלי הסבר אנציקלופדי על מדעי המחשב.</p>`;

const CONTEXTUAL_INTERNAL_LINKS: Record<string, { marker: string; html: string }> = {
  'mh-zh-seo': {
    marker: 'data-contextual-links="mh-zh-seo"',
    html: `<p data-contextual-links="mh-zh-seo">אחרי הבסיס של SEO כדאי גם לבדוק איך העסק מופיע בתשובות של מנועי AI: <a href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</a>. לשירות עצמו ראו <a href="/services/seo">קידום אתרים לעסק</a>, ולהסבר על התוצאות בלי תשלום לקליק ראו <a href="/blog/mh-zh-kydvm-avrgny">מה זה קידום אורגני</a>.</p>`,
  },
  'ayk-lbchvr-chbrt-kydvm-atrym': {
    marker: 'data-contextual-links="ayk-lbchvr-chbrt-kydvm-atrym"',
    html: `<p data-contextual-links="ayk-lbchvr-chbrt-kydvm-atrym">כשבוחרים חברת קידום, בדקו גם יכולת ב-<a href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</a> ולא רק דירוגים בגוגל. להגדרה הקצרה ראו <a href="/blog/mh-zh-kydvm-avrgny">הסבר על קידום אורגני</a>.</p>`,
  },
  'ptrvnvt-bann': {
    marker: 'data-contextual-links="ptrvnvt-bann"',
    html: `<p data-contextual-links="ptrvnvt-bann">תשתית הענן היא הבסיס לאתר ולשיווק. לפירוט על האירוח אצלנו ראו <a href="/services/cloud">שירותי ענן</a>, ולנראות במנועי AI ראו <a href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</a>.</p>`,
  },
  'mh-zh-kydvm-avrgny': {
    marker: 'data-contextual-links="mh-zh-kydvm-avrgny"',
    html: `<p data-contextual-links="mh-zh-kydvm-avrgny">מי שרוצה שצוות יבצע את זה בפועל, ולא רק יקרא את המדריך, יכול לפנות ל<a href="/services/seo">קידום אתרים אורגני לעסק</a>.</p>`,
  },
  'mvmchh-vvrdprs': {
    marker: 'data-contextual-links="mvmchh-vvrdprs"',
    html: `<p data-contextual-links="mvmchh-vvrdprs">וורדפרס הוא אחת הדרכים לבנות את האתר. כשהמטרה היא חלון ראווה בלי חנות, ראו <a href="/services/web-development">בניית אתר תדמית</a>.</p>`,
  },
  'dp-nchyth': {
    marker: 'data-contextual-links="dp-nchyth"',
    html: `<p data-contextual-links="dp-nchyth">המדריך הזה מסביר מהו דף נחיתה. להזמנת העמוד עצמו ראו <a href="/services/landing-pages">בניית דף נחיתה</a>. כשיש כמה שירותים והלקוח בודק את העסק, עדיף <a href="/services/web-development">בניית אתר תדמית</a>.</p>`,
  },
  'idkun-kartis-esk-b-chatgpt': {
    marker: 'data-contextual-links="idkun-kartis-esk-b-chatgpt"',
    html: `<p data-contextual-links="idkun-kartis-esk-b-chatgpt">המדריך מסביר איך לעדכן כרטיס. להקמת כרטיס ביקור דיגיטלי לעסק ראו <a href="/services/digital-business-card">כרטיס ביקור דיגיטלי</a>.</p>`,
  },
  'kydvm-atrym-mkvmy': {
    marker: 'data-contextual-links="kydvm-atrym-mkvmy"',
    html: `<p data-contextual-links="kydvm-atrym-mkvmy">המדריך נשאר הסבר כללי. לניהול גוגל ביזנס ולקידום בגוגל מפות ראו <a href="/services/local-seo">קידום אתרים לוקאלי</a>.</p>`,
  },
  'mvmchh-kydvm-mmvmn': {
    marker: 'data-contextual-links="mvmchh-kydvm-mmvmn"',
    html: `<p data-contextual-links="mvmchh-kydvm-mmvmn">לניהול בפועל ראו <a href="/services/ppc">קידום ממומן</a>, <a href="/services/ppc/meta-ads">פרסום בפייסבוק ובאינסטגרם</a> ו<a href="/services/ppc/tiktok-ads">פרסום בטיקטוק</a>.</p>`,
  },
  'pytvch-tvknh': {
    marker: 'data-contextual-links="pytvch-tvknh"',
    html: `<p data-contextual-links="pytvch-tvknh">פיתוח אתר לעסק שצריך להציג שירותים ולהביא פניות מתחיל ב<a href="/services/web-development">הקמת אתר תדמית</a>.</p>`,
  },
  'bnyyt-chnvyvt-avnlyyn': {
    marker: 'data-contextual-links="bnyyt-chnvyvt-avnlyyn"',
    html: `<p data-contextual-links="bnyyt-chnvyvt-avnlyyn">למי שמשווה פלטפורמות, יש גם מדריך על <a href="/blog/shopify">אתר שופיפיי בעברית</a> — מחיר, יתרונות ומתי זה פחות מתאים.</p>`,
  },
  'nyhvl-kmpyyn-mmvmn': {
    marker: 'data-contextual-links="nyhvl-kmpyyn-mmvmn"',
    html: `<p data-contextual-links="nyhvl-kmpyyn-mmvmn">ניהול תקציב ממומן משלים <a href="/blog/mh-zh-kydvm-avrgny">קידום אורגני בלי תשלום לקליק</a> וגם <a href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</a>. לפירוט על השירות ראו <a href="/services/ppc">קמפיינים ממומנים</a>, <a href="/services/ppc/meta-ads">פרסום בפייסבוק</a> ו<a href="/services/ppc/tiktok-ads">פרסום בטיקטוק</a>.</p>`,
  },
  'bnyyt-atrym-laskym-ktnym': {
    marker: 'data-contextual-links="bnyyt-atrym-laskym-ktnym"',
    html: `<p data-contextual-links="bnyyt-atrym-laskym-ktnym">לעסק קטן באזור השרון והצפון יש עמוד ייעודי: <a href="/services/bniyat-atarim-pardes-hana">בניית אתרים בפרדס חנה</a>, <a href="/services/bniyat-atarim-haifa">בניית אתרים בחיפה</a>, <a href="/services/bniyat-atarim-hadera">בניית אתרים בחדרה</a>, <a href="/services/bniyat-atarim-netanya">בניית אתרים בנתניה</a>, <a href="/services/bniyat-atarim-caesarea">בניית אתרים בקיסריה</a>, <a href="/services/bniyat-atarim-zichron-yaakov">בניית אתרים בזכרון יעקב</a>, <a href="/services/bniyat-atarim-or-akiva">בניית אתרים באור עקיבא</a>, <a href="/services/bniyat-atarim-binyamina">בניית אתרים בבנימינה</a>, <a href="/services/bniyat-atarim-yokneam">בניית אתרים ביוקנעם</a> ו<a href="/services/bniyat-atarim-afula">בניית אתרים בעפולה</a>. לפירוט על חבילת התדמית ראו <a href="/services/web-development">בניית אתרי תדמית</a>.</p>`,
  },
  'chatgpt-business-mvl-profil-chevra': {
    marker: 'data-chatgpt-hub-link="chatgpt-business-mvl-profil-chevra"',
    html: `<p data-chatgpt-hub-link="chatgpt-business-mvl-profil-chevra">אחרי שמבינים את המסלולים, השלב הבא הוא <a href="/services/chatgpt-business-hub">לתבוע ולנהל את כרטיס החברה ב-ChatGPT</a> מול הצוות של Top Webstack.</p>`,
  },
  'ai-bot-for-businesses': {
    marker: 'data-chatgpt-hub-link="ai-bot-for-businesses"',
    html: `<p data-chatgpt-hub-link="ai-bot-for-businesses">בוט באתר עונה ללקוחות; להקמת תהליך ובוט וואטסאפ ראו <a href="/services/automation">אוטומציה לעסקים</a>. כדי שהעסק יופיע גם בשיחות ב-ChatGPT כדאי <a href="/services/chatgpt-business-hub">לחבר את העסק ל-ChatGPT Business Hub</a>. סוכני AI נשארים ב<a href="/services/ai">פתרונות AI</a>.</p>`,
  },
};

function appendContextualLinks(html: string, slug?: string): string {
  if (!slug) return html;
  const block = CONTEXTUAL_INTERNAL_LINKS[slug];
  if (!block || html.includes(block.marker)) return html;
  return `${html}\n${block.html}`;
}

const PARDES_BUILDING_SLUG = 'bnyyt-atry-ayntrnt-bprds-chnh';
const PARDES_BUILDING_MARKER = 'data-pardes-building-cta';
const PARDES_BUILDING_CTA = `<aside ${PARDES_BUILDING_MARKER} class="not-prose my-8 rounded-xl border-r-4 border-blue-600 bg-blue-50 p-6 text-right"><p class="mb-3 text-lg leading-relaxed text-gray-800">המדריך הזה הוא הסבר על התהליך. מי שמחפש את השירות עצמו — אתר לעסק בפרדס חנה-כרכור, עם פגישה בזמיר 95 או בזום — מוזמן לעמוד <a href="/services/bniyat-atarim-pardes-hana">בניית אתרים בפרדס חנה</a>.</p><p><a href="/services/bniyat-atarim-pardes-hana">לקביעת שיחת ייעוץ על בניית אתר בפרדס חנה</a></p></aside>`;

function injectPardesBuildingCta(html: string): string {
  if (html.includes(PARDES_BUILDING_MARKER)) return html;
  return `${PARDES_BUILDING_CTA}\n${html}`;
}

const ECOMMERCE_POST_SLUG = 'bnyyt-chnvyvt-avnlyyn';
const ECOMMERCE_POST_CTA_MARKER = 'data-ecommerce-post-cta';
const ECOMMERCE_POST_CTA = `<aside ${ECOMMERCE_POST_CTA_MARKER} class="not-prose my-8 rounded-xl border-r-4 border-blue-600 bg-blue-50 p-6 text-right"><p class="mb-3 text-lg leading-relaxed text-gray-800">המדריך הזה משווה אפשרויות לחנות. מי שמחפש את השירות עצמו — קטלוג, סליקה ישראלית ומשלוחים — מוזמן לעמוד <a href="/services/ecommerce">בניית חנות אינטרנטית</a>.</p><p><a href="/services/ecommerce">לקביעת שיחת ייעוץ על בניית חנות אינטרנטית</a></p></aside>`;

function injectEcommercePostCta(html: string): string {
  if (html.includes(ECOMMERCE_POST_CTA_MARKER)) return html;
  return `${ECOMMERCE_POST_CTA}\n${html}`;
}

const CAMPAIGN_MGMT_POST_SLUG = 'nyhvl-kmpyyn-mmvmn';
const CAMPAIGN_MGMT_CTA_MARKER = 'data-campaign-mgmt-cta';
const CAMPAIGN_MGMT_HEADING_RE = /<h2\b[^>]*>\s*איך לבחור ניהול קמפיין ממומן\s*<\/h2>/i;
const CAMPAIGN_MGMT_CTA = `<aside ${CAMPAIGN_MGMT_CTA_MARKER} class="not-prose my-8 rounded-xl border-r-4 border-blue-600 bg-blue-50 p-6 text-right"><h2 class="mb-3 text-2xl font-bold text-gray-900">ניהול קמפיינים</h2><p class="text-lg leading-relaxed text-gray-800">ניהול קמפיינים ממומנים הוא עבודה שוטפת: הגדרת יעדים, בניית קבוצות מודעות ומילים, מעקב אחרי עלות לפנייה, ובדיקה ושיפור כל שבוע. אם אתם מעדיפים שצוות מקצועי ינהל את זה בשבילכם, ראו את עמוד <a href="/services/ppc">ניהול קמפיינים ממומנים</a> של Top Webstack.</p></aside>`;

function injectCampaignManagementCta(html: string): string {
  if (html.includes(CAMPAIGN_MGMT_CTA_MARKER)) return html;
  const match = html.match(CAMPAIGN_MGMT_HEADING_RE);
  if (!match || match.index === undefined) return html;
  return `${html.slice(0, match.index)}${CAMPAIGN_MGMT_CTA}\n${html.slice(match.index)}`;
}

type PhraseLinkRule = {
  phrase: string;
  href: string;
  fallbackMarker: string;
  fallbackHtml: string;
};

const PHRASE_LINKS_BY_SLUG: Record<string, PhraseLinkRule> = {
  'bnyyt-chnvyvt-avnlyyn': {
    phrase: 'בניית חנות אינטרנטית',
    href: '/services/ecommerce',
    fallbackMarker: 'data-ecommerce-phrase-fallback',
    fallbackHtml: `<p data-ecommerce-phrase-fallback>מי שרוצה חנות מוכנה לעסק, ולא רק השוואת פלטפורמות, יכול לפנות ל<a href="/services/ecommerce">בניית חנות אינטרנטית</a>.</p>`,
  },
  'ptrvnvt-bynh-mlakvtyt': {
    phrase: 'בינה מלאכותית לעסקים',
    href: '/services/ai',
    fallbackMarker: 'data-ai-phrase-fallback',
    fallbackHtml: `<p data-ai-phrase-fallback>ליישום באתר, בבוט ובשיווק אפשר לפנות לשירות <a href="/services/ai">בינה מלאכותית לעסקים</a>.</p>`,
  },
};

function isInsideOpenAnchor(before: string): boolean {
  const lastOpen = before.lastIndexOf('<a ');
  const lastOpenSelf = before.lastIndexOf('<a>');
  const openIdx = Math.max(lastOpen, lastOpenSelf);
  const lastClose = before.lastIndexOf('</a>');
  return openIdx !== -1 && openIdx > lastClose;
}

function isInsideTag(before: string): boolean {
  const lastLt = before.lastIndexOf('<');
  const lastGt = before.lastIndexOf('>');
  return lastLt > lastGt;
}

/** Wrap the first plain-text occurrence of a phrase; skip tags and existing links. */
function linkFirstPhrase(html: string, phrase: string, href: string): { html: string; linked: boolean } {
  const already = `href="${href}">${phrase}<`;
  if (html.includes(already)) {
    return { html, linked: true };
  }

  let searchFrom = 0;
  while (searchFrom < html.length) {
    const idx = html.indexOf(phrase, searchFrom);
    if (idx === -1) return { html, linked: false };
    const before = html.slice(0, idx);
    if (isInsideOpenAnchor(before) || isInsideTag(before)) {
      searchFrom = idx + phrase.length;
      continue;
    }
    return {
      html: `${html.slice(0, idx)}<a href="${href}">${phrase}</a>${html.slice(idx + phrase.length)}`,
      linked: true,
    };
  }
  return { html, linked: false };
}

function injectPhraseOrFallback(html: string, slug?: string): string {
  if (!slug) return html;
  const rule = PHRASE_LINKS_BY_SLUG[slug];
  if (!rule) return html;
  const wrapped = linkFirstPhrase(html, rule.phrase, rule.href);
  if (wrapped.linked) return wrapped.html;
  if (html.includes(rule.fallbackMarker)) return html;
  return `${wrapped.html}\n${rule.fallbackHtml}`;
}

const SHOPIFY_ECOMMERCE_HREF = '/services/ecommerce';
const SHOPIFY_CTA_MARKER = 'data-shopify-cta';
const SHOPIFY_CTA_HTML = `<p ${SHOPIFY_CTA_MARKER}><a href="${SHOPIFY_ECOMMERCE_HREF}">רוצים חנות שופיפיי בעברית? נקים לכם אותה</a></p>`;

const SMALL_BUSINESS_INTRO_MARKER = 'data-small-business-cost-intro';
const SMALL_BUSINESS_INTRO_HTML = `<p ${SMALL_BUSINESS_INTRO_MARKER}>בניית אתר לעסק קטן מתחילה מהעלות ומהשלב הראשון: אפיון קצר, עמודים ברורים ותוכן אמיתי. דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. איך מתחילים? ראו את תהליך <a href="/services/web-development">בניית אתר תדמית לעסקים</a>.</p>`;

const SMALL_BUSINESS_WA_CTA_MARKER = 'data-small-business-wa-cta';
const SMALL_BUSINESS_WA_HREF =
  'https://wa.me/972509159951?text=שלום%2C%20אשמח%20לקבוע%20שיחת%20ייעוץ%20לבניית%20אתר%20תדמית.';
const SMALL_BUSINESS_COST_HEADING_RE = /<h2\b[^>]*>\s*כמה עולה בניית אתר לעסק קטן\s*<\/h2>/i;
const SMALL_BUSINESS_WA_CTA = `<aside ${SMALL_BUSINESS_WA_CTA_MARKER} class="not-prose my-8 rounded-xl border border-gray-200 bg-gray-50 p-6 text-right" dir="rtl"><p class="mb-2 text-xl font-bold text-gray-900">רוצים הצעת מחיר לאתר של העסק?</p><p class="mb-4 text-lg leading-relaxed text-gray-800">נשמח לשמוע מה אתם צריכים ולבנות יחד אתר תדמית שמתאים לעסק.</p><a href="${SMALL_BUSINESS_WA_HREF}" target="_blank" rel="noopener" data-cta="true" data-cta-location="blog-small-business" class="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-green-600 px-6 py-3 text-center text-lg font-semibold !text-white !no-underline hover:bg-green-700 hover:!text-white hover:!no-underline focus:!text-white focus:!no-underline sm:w-auto">דברו איתנו בוואטסאפ</a></aside>`;

/** WhatsApp CTA after the cost H2 section on /blog/bnyyt-atrym-laskym-ktnym. */
function injectSmallBusinessWhatsappCta(html: string): string {
  if (html.includes(SMALL_BUSINESS_WA_CTA_MARKER)) return html;
  const match = html.match(SMALL_BUSINESS_COST_HEADING_RE);
  if (!match || match.index === undefined) return html;
  const afterHeading = match.index + match[0].length;
  const rest = html.slice(afterHeading);
  const nextH2 = rest.search(/<h2\b/i);
  const insertAt = nextH2 === -1 ? html.length : afterHeading + nextH2;
  return `${html.slice(0, insertAt)}${SMALL_BUSINESS_WA_CTA}\n${html.slice(insertAt)}`;
}

/** Informational cost/how-to lead for /blog/bnyyt-atrym-laskym-ktnym (Neon body). */
function injectSmallBusinessCostIntro(html: string): string {
  if (html.includes(SMALL_BUSINESS_INTRO_MARKER)) return html;
  const firstHeading = html.search(/<h[1-6]\b/i);
  if (firstHeading > 0) {
    return `${html.slice(0, firstHeading)}${SMALL_BUSINESS_INTRO_HTML}\n${html.slice(firstHeading)}`;
  }
  return `${SMALL_BUSINESS_INTRO_HTML}\n${html}`;
}

/** In-body ecommerce links for /blog/shopify (content lives in Neon). */
function injectShopifyEcommerceLinks(html: string): string {
  let out = html;
  const firstParagraph = out.match(/<p\b[^>]*>[\s\S]*?<\/p>/i);
  if (firstParagraph && !firstParagraph[0].includes(SHOPIFY_ECOMMERCE_HREF)) {
    let linked = firstParagraph[0].replace(
      'חנות מקוונת',
      `<a href="${SHOPIFY_ECOMMERCE_HREF}">חנות מקוונת</a>`
    );
    if (linked === firstParagraph[0]) {
      linked = firstParagraph[0].replace(
        /shopify/i,
        (match) => `<a href="${SHOPIFY_ECOMMERCE_HREF}">${match}</a>`
      );
    }
    out = out.replace(firstParagraph[0], linked);
  }
  if (!out.includes(SHOPIFY_CTA_MARKER) && !out.includes('רוצים חנות שופיפיי בעברית')) {
    out = `${out}\n${SHOPIFY_CTA_HTML}`;
  }
  return out;
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '');
}

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function plainText(html: string): string {
  return decodeEntities(stripTags(html));
}

const AIO_SUMMARY_RE = /<div\b[^>]*\bclass=["'][^"']*\baio-summary\b[^"']*["'][^>]*>[\s\S]*?<\/div>/i;
const AIO_LEAD_RE = /<p\b[^>]*\bclass=["'][^"']*\baio-lead\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i;
const AIO_BULLETS_RE = /<ul\b[^>]*\bclass=["'][^"']*\baio-bullets\b[^"']*["'][^>]*>([\s\S]*?)<\/ul>/i;

function eachMatch(source: string, re: RegExp, visit: (inner: string) => void) {
  const pattern = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    visit(match[1]);
  }
}

function collectTakeaways(inner: string): string[] {
  const items: string[] = [];
  const seen = new Set<string>();

  const push = (value: string) => {
    const text = plainText(value);
    if (!text || seen.has(text)) return;
    seen.add(text);
    items.push(text);
  };

  const lead = inner.match(AIO_LEAD_RE);
  if (lead) push(lead[1]);

  const bullets = inner.match(AIO_BULLETS_RE);
  if (bullets) {
    eachMatch(bullets[1], /<li\b[^>]*>([\s\S]*?)<\/li>/i, push);
  }

  if (items.length === 0) {
    eachMatch(inner, /<p\b[^>]*>([\s\S]*?)<\/p>/i, push);
    eachMatch(inner, /<li\b[^>]*>([\s\S]*?)<\/li>/i, push);
  }

  return items.slice(0, 4);
}

/**
 * Pull answer sentences from the seo-agent `div.aio-summary` (“בקיצור”)
 * and strip that block from the article body so it is not shown twice.
 */
export function extractAndStripAioSummary(html: string): { html: string; takeaways: string[] } {
  if (!html) return { html: html || '', takeaways: [] };

  const match = html.match(AIO_SUMMARY_RE);
  if (!match) return { html, takeaways: [] };

  const inner = match[0].replace(/^<div\b[^>]*>/i, '').replace(/<\/div>\s*$/i, '');
  const takeaways = collectTakeaways(inner);
  const stripped = html.replace(AIO_SUMMARY_RE, '');
  return { html: stripped, takeaways };
}

/** Strip machine boilerplate that the SEO-agent template injects into post HTML. */
export function cleanupBlogHtml(html: string, slug?: string): string {
  if (!html) return html;

  let out = extractAndStripAioSummary(html).html
    .replace(/<p>(?:(?!<\/p>)[\s\S])*עיינו גם ב[\s\S]*?<\/p>/gi, '')
    .replace(/<h2[^>]*>מושגים מרכזיים<\/h2>\s*<dl[\s\S]*?<\/dl>/gi, '')
    .replace(/<h2[^>]*>מאמרים קשורים באתר<\/h2>\s*<ul class="internal-links">[\s\S]*?<\/ul>/gi, '');

  if (slug === 'ptrvnvt-bynh-mlakvtyt') {
    out = out.replace(GENERIC_AI_INTRO, PRACTICAL_AI_INTRO);
  }

  if (slug === 'shopify') {
    out = injectShopifyEcommerceLinks(out);
  }

  if (slug === 'bnyyt-atrym-laskym-ktnym') {
    out = injectSmallBusinessCostIntro(out);
    out = injectSmallBusinessWhatsappCta(out);
  }

  out = injectPhraseOrFallback(out, slug);

  if (slug === PARDES_BUILDING_SLUG) {
    out = injectPardesBuildingCta(out);
  }

  if (slug === ECOMMERCE_POST_SLUG) {
    out = injectEcommercePostCta(out);
  }

  if (slug === CAMPAIGN_MGMT_POST_SLUG) {
    out = injectCampaignManagementCta(out);
  }

  return injectCodeFaqs(appendContextualLinks(out, slug), slug);
}
