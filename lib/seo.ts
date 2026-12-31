import type { Metadata } from 'next';
const DEFAULT_SITE_URL = 'https://topwebstack.co.il';

export const OG_SITE_NAME = 'Top Webstack';

/** Primary service URLs that own money keywords (avoid blog cannibalization). */
export const SERVICE_CANONICALS = {
  wordpress: '/services/wordpress',
  ppc: '/services/ppc',
  seo: '/services/seo',
  webDevelopment: '/services/web-development',
  aeoGeo: '/services/aeo-geo',
  chatgptBusinessHub: '/services/chatgpt-business-hub',
  chatgptAds: '/services/chatgpt-ads',
  ai: '/services/ai',
  mobileApps: '/services/mobile-apps',
  software: '/services/software-development',
  softwareDevelopment: '/services/software-development',
  whatsappAiBot: '/services/automation/whatsapp-ai-bot',
} as const;

export const DEFAULT_OG_IMAGE = {
  url: '/images/og-default.png',
  width: 1200,
  height: 630,
  alt: 'Top Webstack – בניית וקידום אתרים',
} as const;

type BlogOgImagePost = {
  title?: string | null;
  ogImage?: string | null;
  mainImage?: string | null;
};

function nonEmptyImageUrl(value: string | null | undefined): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

/**
 * og:image for a blog post: dedicated OG image, then hero, then the site default.
 * URLs are returned as stored (absolute or relative), matching other page metadata.
 */
export function resolveBlogOgImage(post: BlogOgImagePost): {
  url: string;
  width: number;
  height: number;
  alt: string;
} {
  const chosen = nonEmptyImageUrl(post.ogImage) || nonEmptyImageUrl(post.mainImage);
  if (chosen) {
    return {
      url: chosen,
      width: DEFAULT_OG_IMAGE.width,
      height: DEFAULT_OG_IMAGE.height,
      alt: post.title || DEFAULT_OG_IMAGE.alt,
    };
  }
  return {
    url: DEFAULT_OG_IMAGE.url,
    width: DEFAULT_OG_IMAGE.width,
    height: DEFAULT_OG_IMAGE.height,
    alt: DEFAULT_OG_IMAGE.alt,
  };
}

export const AUTHOR_SHLOMI = {
  name: 'שלומי',
  url: 'https://www.linkedin.com/in/shlomi-malfuf-709961221/',
} as const;

/** Strip tags and HTML entities, then trim to a meta-description length. */
export function plainTextMeta(value: string | null | undefined, max = 155): string {
  if (!value) return '';
  const withoutTags = value.replace(/<[^>]*>/g, ' ');
  const decoded = withoutTags
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&hellip;/gi, '…')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (decoded.length <= max) return decoded;
  return `${decoded.slice(0, max - 1).trimEnd()}…`;
}

/**
 * Per-post SEO overrides for blog posts.
 *
 * `metaTitle`/`metaDesc` are OPTIONAL: provide them only when the stored DB values
 * are weak and the code should win. For posts whose DB metaTitle/metaDesc were
 * rewritten, omit them here so the DB values are used (the blog template falls back
 * to `post.metaTitle`/`post.metaDesc`). `relatedService`/`relatedLabel` keep the
 * contextual "related service" CTA at the bottom of the post.
 *
 * Note: entries for posts that are now 301-redirected (e.g. kmpyynym-mmvmnym,
 * kydvm-mmvmn-ppc, bnyyt-atry-vvrdprs, nyhvl-kmpyynym-mmvmnym) were removed — those
 * URLs no longer render.
 */
export const BLOG_META_OVERRIDES: Record<
  string,
  { metaTitle?: string; metaDesc?: string; relatedService: string; relatedLabel: string }
> = {
  // DB meta was rewritten — prefer DB values, keep only the related-service CTA.
  'mvmchh-vvrdprs': {
    relatedService: SERVICE_CANONICALS.wordpress,
    relatedLabel: 'שירות בניית אתרי וורדפרס',
  },
  'nyhvl-kmpyyn-mmvmn': {
    metaTitle: 'ניהול קמפיין ממומן: מדריך 2026 | Top Webstack',
    metaDesc:
      'ניהול קמפיין ממומן בגוגל, מטא וטיקטוק: מיקוד קהל, שליטה בתקציב ומדידת תוצאות. מדריך מעשי — ואם תרצו, ננהל את הקמפיין בשבילכם.',
    relatedService: SERVICE_CANONICALS.ppc,
    relatedLabel: 'שירות ניהול קמפיינים ממומנים',
  },
  'ptrvnvt-bynh-mlakvtyt': {
    metaTitle: 'בינה מלאכותית לעסקים: מדריך מעשי | Top Webstack',
    metaDesc:
      'בינה מלאכותית לעסקים: איך להתחיל עם צ\'אטבוט, אוטומציות ולידים — דוגמאות מעשיות לעסקים קטנים. רוצים לבדוק מה מתאים לכם? דברו איתנו.',
    relatedService: SERVICE_CANONICALS.ai,
    relatedLabel: 'שירות פתרונות AI לעסקים',
  },
  'mh-zh-seo': {
    metaTitle: 'מה זה SEO? מדריך קידום אתרים למתחילים | Top Webstack',
    metaDesc:
      'מה זה SEO ואיך מקדמים אתר בגוגל? מדריך למתחילים: מילות מפתח, תוכן, SEO טכני וקישורים — צעד אחר צעד. רוצים שנבדוק את האתר שלכם? דברו איתנו.',
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
  'mh-zh-kydvm-avrgny': {
    metaTitle: 'מה זה קידום אורגני (SEO) ולמה הוא חשוב | Top Webstack',
    metaDesc:
      'מה זה קידום אורגני ואיך הוא מביא לקוחות מגוגל בלי לשלם על כל קליק? הסבר פשוט, דוגמאות ומה לבדוק לפני שבוחרים חברת קידום.',
    relatedService: SERVICE_CANONICALS.seo,
    relatedLabel: 'שירות קידום אתרים אורגני (SEO)',
  },
  'ptrvnvt-bann': {
    metaTitle: 'פתרונות ענן לעסקים: מדריך בחירה | Top Webstack',
    metaDesc:
      'פתרונות ענן לעסק: איך בוחרים שירות מתאים, חוסכים בעלויות ושומרים על אבטחה. מדריך מעשי — ולשירותי ענן מנוהלים, דברו איתנו.',
    relatedService: '/services/cloud',
    relatedLabel: 'שירותי ענן לעסקים',
  },
  'ayk-lbchvr-chbrt-kydvm-atrym': {
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
  'kydvm-atrym-avrgny': {
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
  'pytvch-tvknh': {
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'בניית אתר תדמית',
  },
  'pytvch-atrym-seo-shyvvk-dygytly': {
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'בניית אתרי תדמית',
  },
  'kama-oleh-bniyat-atar-2026': {
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'הקמת אתר תדמית',
  },
  shopify: {
    metaTitle: 'חנות שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstack',
    metaDesc:
      'חנות שופיפיי בעברית: כמה עולה, יתרונות וחסרונות, ומתי עדיף ווקומרס. מדריך החלטה לבעלי עסקים — וייעוץ חינם להקמת החנות.',
    relatedService: '/services/ecommerce',
    relatedLabel: 'הקמת חנות אונליין',
  },
  'bnyyt-chnvyvt-avnlyyn': {
    relatedService: '/services/ecommerce',
    relatedLabel: 'בניית חנות אינטרנטית',
  },
  'bnyyt-atrym-laskym-ktnym': {
    metaTitle: 'בניית אתרים לעסקים קטנים: כמה זה עולה ב-2026 | Top Webstack',
    metaDesc:
      'בניית אתר לעסק קטן ב-2026: דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. איך בוחרים מסלול מתאים ומה לבדוק לפני שמתקדמים.',
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'בניית אתר תדמית לעסק',
  },
  'bnyyt-atry-ayntrnt-bprds-chnh': {
    relatedService: '/services/bniyat-atarim-pardes-hana',
    relatedLabel: 'בניית אתרים בפרדס חנה',
  },
  'ai-bot-for-businesses': {
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
  'chatgpt-business-mvl-profil-chevra': {
    relatedService: SERVICE_CANONICALS.chatgptBusinessHub,
    relatedLabel: 'עסק ב-ChatGPT Business Hub',
  },
  'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change': {
    metaTitle: 'מה זה AEO? קידום בתשובות של ChatGPT ו-AI | Top Webstack',
    metaDesc:
      'מה זה AEO ואיך העסק שלכם מופיע בתשובות של ChatGPT, Gemini ו-Google AI Overviews? ההבדל בין AEO, GEO ו-SEO וצעדים מעשיים להתחלה.',
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
};

const TITLE_BRAND_SUFFIX = ' | Top Webstack';

/**
 * Visible H1 only: drop a trailing brand suffix that belongs in <title>, not on-page H1.
 * Does not change document titles.
 */
export function stripBrandFromHeading(heading: string): string {
  const stripped = heading
    .replace(/\s*\|\s*Top Webstack\s*$/i, '')
    .replace(/\s*-\s*Top Webstack\s*$/i, '')
    .trim();
  return stripped || heading;
}

/** On-page H1 / JSON-LD headline: override metaTitle without the brand suffix. */
export function blogVisibleHeadline(slug: string, fallback: string): string {
  const title = BLOG_META_OVERRIDES[slug]?.metaTitle?.trim() || fallback;
  return stripBrandFromHeading(title);
}

const SMALL_BUSINESS_HEADLINE_SLUG = 'bnyyt-atrym-laskym-ktnym';

/** Stamp BlogPosting.headline for the small-business post only. */
export function applyBlogHeadlineOverride(json: string, slug: string): string {
  if (slug !== SMALL_BUSINESS_HEADLINE_SLUG) return json;
  const headline = BLOG_META_OVERRIDES[slug]?.metaTitle?.trim();
  if (!json || !headline) return json;
  const value = stripBrandFromHeading(headline);
  try {
    const parsed = JSON.parse(json);
    const apply = (node: Record<string, unknown>) => {
      if (node['@type'] === 'BlogPosting' || node['@type'] === 'Article') {
        node.headline = value;
      }
      return node;
    };
    if (Array.isArray(parsed)) {
      return JSON.stringify(
        parsed.map((item) => (item && typeof item === 'object' ? apply(item as Record<string, unknown>) : item))
      );
    }
    if (parsed && typeof parsed === 'object') {
      return JSON.stringify(apply(parsed as Record<string, unknown>));
    }
  } catch {
    // keep stored markup when it is not JSON
  }
  return json;
}

export type BlogCategoryMeta = {
  title: string;
  description: string;
  intro: string;
  introHref: string;
  introAnchor: string;
};

/** Code-level category SEO (Neon category rows are not unique vs /blog). */
export const BLOG_CATEGORY_META: Record<string, BlogCategoryMeta> = {
  'web-development': {
    title: 'מדריכי בניית אתרים ופיתוח אתרים לעסק | Top Webstack',
    description:
      'מדריכים בעברית על בניית אתרים ופיתוח אתרים: תכנון אתר תדמית, בחירת פלטפורמה ושיפור אתר קיים. קראו את המדריכים והמשיכו לשירות בניית אתרים של Top Webstack.',
    intro:
      'בקטגוריה הזו תמצאו מדריכים על בניית אתרים ופיתוח אתרים לעסקים: איך מתכננים אתר תדמית, מה לבדוק לפני בחירת פלטפורמה, ואיך משפרים אתר קיים. המאמרים מתמקדים בתהליך, בתוכן ובחוויית משתמש. אם אתם מוכנים להקים אתר, המשיכו לעמוד',
    introHref: '/services/web-development',
    introAnchor: 'בניית אתרים',
  },
};

export function applyBlogCategoryMetadata(slug: string, meta: Metadata): Metadata {
  const path = `/blog/category/${slug}`;
  const override = BLOG_CATEGORY_META[slug];
  const stamped = override
    ? stampHardcodedMeta(meta, override.title, override.description)
    : meta;
  return withSelfCanonical(path, stamped);
}

/**
 * Code-owned titles for service pages. Re-applied after mergeSeoAgentMetadata
 * so a Neon/CMS row cannot put the old description or title back.
 */
export const PAGE_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'בניית אתרים וקידום אורגני (SEO/AEO/GEO) לעסקים | Top Webstack',
    description:
      'בניית אתרים וקידום לעסקים: דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. קידום בגוגל (SEO/AI) וקמפיינים. ייעוץ: 050-9159951.',
  },
  '/services/seo': {
    title: 'קידום אתרים בגוגל (SEO) לעסקים | Top Webstack',
    description:
      'קידום אתרים אורגני בגוגל ובמנועי AI החל מ-999 ₪ לחודש: מחקר מילות מפתח, תוכן ו-SEO טכני שמביאים פניות. דברו איתנו לתוכנית קידום מותאמת לעסק.',
  },
  '/services/web-development': {
    title: 'בניית אתר תדמית לעסקים החל מ-1,499 ₪ | Top Webstack',
    description:
      'בניית אתר תדמית לעסק החל מ-1,499 ₪ ודף נחיתה החל מ-799 ₪ - מוכן ביום אחד. עיצוב מותאם, מהיר בנייד ומוכן לגוגל. השאירו פרטים לייעוץ חינם.',
  },
  '/services/ecommerce': {
    title: 'בניית חנות וירטואלית החל מ-2,999 ₪ | Top Webstack',
    description:
      'בניית חנות וירטואלית לעסק החל מ-2,999 ₪: קטלוג, סליקה ישראלית ומשלוחים, ניהול קל מהנייד ועיצוב שמוכר. השאירו פרטים לייעוץ חינם על החנות.',
  },
  '/services/wordpress': {
    title: 'בניית אתר וורדפרס החל מ-1,499 ₪ – מוכן ביום אחד | Top Webstack',
    description:
      'בניית אתר וורדפרס (WordPress) לעסק החל מ-1,499 ₪ – מוכן ביום אחד, מהיר ומאובטח, עם מערכת ניהול שתוכלו לעדכן לבד. קבלו הצעת מחיר.',
  },
  '/pricing': {
    title: 'כמה עולה בניית אתר? מחירון בניית אתרים החל מ-799 ₪ | Top Webstack',
    description:
      'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
  },
  '/services/software-development': {
    title: 'פיתוח תוכנה ומערכות Web בהתאמה אישית | Top Webstack',
    description:
      'פיתוח תוכנה ומערכות Web בהתאמה אישית החל מ-4,999 ₪ לפי אפיון: פורטלים, ממשקי ניהול ואינטגרציות שחוסכים זמן. ספרו לנו על הצורך ונאפיין יחד.',
  },
  '/services/aeo-geo': {
    title: 'קידום במנועי AI (קידום אתרים GEO ו-AEO) | Top Webstack',
    description:
      'קידום GEO ו-AEO לעסקים: הופעה בתשובות של ChatGPT, Perplexity ו-Google AI Overviews. בדיקת נראות AI לעסק שלכם — דברו איתנו.',
  },
  '/services/ai': {
    title: 'AI לעסקים – בינה מלאכותית, בוטים והטמעה | Top Webstack',
    description:
      'AI לעסקים: בינה מלאכותית, בוטים והטמעה בעסק. Top Webstack מפתחת ומטמיעה פתרונות AI לאופטימיזציה, מכירות ושיפור חווית הלקוח.',
  },
  '/services/bniyat-atarim-haifa': {
    title: 'בניית אתרים בחיפה והקריות – החל מ-799 ₪ | Top Webstack',
    description:
      'בניית אתרים בחיפה, בקריות ובצפון: דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד, מהיר ומוכן לגוגל. השאירו פרטים לייעוץ.',
  },
  '/services/web-development/lawyers': {
    title: 'בניית אתר לעורך דין ומשרדי עורכי דין | Top Webstack',
    description:
      'בניית אתר לעורך דין החל מ-1,499 ₪ (מוכן ביום אחד): עמודי תחומי עיסוק, טופס פנייה קצר, התאמה לנייד וקידום בגוגל. דברו איתנו לשיחת אפיון.',
  },
  '/services/local-seo': {
    title: 'קידום אתרים לוקאלי וגוגל לעסק שלי (גוגל ביזנס) | Top Webstack',
    description:
      'קידום אתרים לוקאלי וגוגל לעסק שלי: ניהול גוגל ביזנס, קידום בגוגל מפות ועמודי אזור. Top Webstack מטפלת בפרופיל ובנתונים.',
  },
  '/services/ppc': {
    title: 'שירותי קידום ממומן (PPC) - קמפיינים בגוגל | Top Webstack',
    description:
      'ניהול קמפיינים של קידום ממומן (PPC) בגוגל, פייסבוק, אינסטגרם וטיקטוק החל מ-999 ₪ לחודש. מדידת המרות מלאה, מקסום ROI והבאת לידים איכותיים.',
  },
};

function stampHardcodedMeta(meta: Metadata, title?: string, description?: string): Metadata {
  if (!title && !description) return meta;
  const next: Metadata = { ...meta };
  if (title) {
    next.title = /Top Webstack/i.test(title) ? { absolute: title } : title;
  }
  if (description) {
    next.description = description;
  }

  const openGraph =
    next.openGraph && typeof next.openGraph === 'object' ? { ...next.openGraph } : {};
  const twitter =
    next.twitter && typeof next.twitter === 'object' ? { ...next.twitter } : {};
  if (title) {
    openGraph.title = title;
    twitter.title = title;
  }
  if (description) {
    openGraph.description = description;
    twitter.description = description;
  }
  next.openGraph = openGraph;
  next.twitter = twitter;
  return next;
}

/**
 * Re-apply code-level blog title/description after CMS and seo-agent merges.
 * Those stores currently overwrite generateMetadata, which is why Neon/CMS titles
 * were still rendering on /blog/shopify and /blog/bnyyt-atrym-laskym-ktnym.
 * Titles that already include the brand are `{ absolute }` so the root template
 * does not append `| Top Webstack` again.
 */
export function applyHardcodedBlogMetadata(slug: string, meta: Metadata): Metadata {
  const override = BLOG_META_OVERRIDES[slug];
  return stampHardcodedMeta(meta, override?.metaTitle?.trim(), override?.metaDesc?.trim());
}

/**
 * Re-apply service-page title, description, Open Graph and a self canonical
 * after mergeSeoAgentMetadata. CMS rows were still serving the old web-development
 * meta description even when the code file had moved on.
 */
function withSelfCanonical(path: string, meta: Metadata): Metadata {
  const canonical = absoluteUrl(path);
  const next: Metadata = {
    ...meta,
    alternates: {
      ...(meta.alternates && typeof meta.alternates === 'object' ? meta.alternates : {}),
      canonical,
    },
  };
  if (next.openGraph && typeof next.openGraph === 'object') {
    next.openGraph = { ...next.openGraph, url: canonical };
  }
  return next;
}

export function applyHardcodedPageMetadata(path: string, meta: Metadata): Metadata {
  const override = PAGE_META_OVERRIDES[path];
  if (!override) return meta;
  return withSelfCanonical(path, stampHardcodedMeta(meta, override.title, override.description));
}

function metadataTitleText(title: Metadata['title']): string | undefined {
  if (typeof title === 'string' && title.trim()) return title.trim();
  if (title && typeof title === 'object' && 'absolute' in title && title.absolute) {
    return String(title.absolute);
  }
  return undefined;
}

/**
 * Put the code metadata back on top of a CMS/seo-agent merge.
 * Local pages have no seo-agent row, but a Neon description can still replace
 * the code one — including phrases that should only live on /services/web-development.
 */
export function reapplyCodeMetadata(path: string, code: Metadata, merged: Metadata): Metadata {
  const title = metadataTitleText(code.title);
  const description = typeof code.description === 'string' ? code.description : undefined;
  const next = withSelfCanonical(path, stampHardcodedMeta(merged, title, description));
  const codeOg = code.openGraph && typeof code.openGraph === 'object' ? code.openGraph : undefined;
  const codeTw = code.twitter && typeof code.twitter === 'object' ? code.twitter : undefined;
  if (codeOg && next.openGraph && typeof next.openGraph === 'object') {
    next.openGraph = {
      ...next.openGraph,
      ...(codeOg.title ? { title: codeOg.title } : {}),
      ...(codeOg.description ? { description: codeOg.description } : {}),
    };
  }
  if (codeTw && next.twitter && typeof next.twitter === 'object') {
    next.twitter = {
      ...next.twitter,
      ...('title' in codeTw && codeTw.title ? { title: codeTw.title } : {}),
      ...('description' in codeTw && codeTw.description ? { description: codeTw.description } : {}),
    };
  }
  return next;
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_API_URL || DEFAULT_SITE_URL;
  return raw.replace(/\/$/, '').replace(/^http:\/\//i, 'https://');
}

/** Square brand symbol served at /logo.png (the approved Top Webstack mark). */
export function organizationLogo(siteUrl = getSiteUrl()) {
  return {
    '@type': 'ImageObject' as const,
    url: `${siteUrl}/logo.png`,
    width: 1024,
    height: 1024,
  };
}

/**
 * Force a safe self-referencing HTTPS canonical.
 * Fixes Ahrefs "Non-canonical in Sitemap" + "Canonical to Redirect" when DB stores http://.
 */
export function normalizeCanonicalUrl(
  input: string | null | undefined,
  fallbackPath: string
): string {
  const siteUrl = getSiteUrl();
  const fallback = fallbackPath.startsWith('http')
    ? fallbackPath.replace(/^http:\/\//i, 'https://')
    : `${siteUrl}${fallbackPath.startsWith('/') ? fallbackPath : `/${fallbackPath}`}`;

  if (!input || !input.trim()) return fallback.replace(/\/$/, '') || siteUrl;

  try {
    const url = new URL(input.trim(), siteUrl);
    url.protocol = 'https:';
    url.hash = '';
    if (
      url.hostname === 'topwebstack.co.il' ||
      url.hostname === 'www.topwebstack.co.il' ||
      url.hostname === 'adi-phone.co.il' ||
      url.hostname === 'www.adi-phone.co.il' ||
      url.hostname === 'localhost'
    ) {
      url.hostname = new URL(siteUrl).hostname;
    }
    const normalized = url.toString().replace(/\/$/, '');
    return normalized || fallback;
  } catch {
    return fallback.replace(/\/$/, '') || siteUrl;
  }
}

export function absoluteUrl(path: string): string {
  const siteUrl = getSiteUrl();
  if (path.startsWith('http')) return normalizeCanonicalUrl(path, path);
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Fill missing Open Graph url/type/image so pages do not inherit the homepage
 * og:url from the root layout, and so service/portfolio/hub pages are complete.
 * Existing images and an already-correct url are left untouched.
 */
export function completeOpenGraph(path: string, meta: Metadata): Metadata {
  const pageUrl = normalizeCanonicalUrl(null, path);
  const homeUrl = getSiteUrl();
  const og =
    meta.openGraph && typeof meta.openGraph === 'object' ? { ...meta.openGraph } : {};

  const currentUrl = typeof og.url === 'string' ? og.url.replace(/\/$/, '') : '';
  const inheritsHome = Boolean(currentUrl) && currentUrl === homeUrl && path !== '/';
  if (!currentUrl || inheritsHome) {
    og.url = pageUrl;
  }

  if (!('type' in og) || !og.type) {
    (og as { type?: string }).type =
      path === '/' || !path.startsWith('/blog/') ? 'website' : 'article';
  }

  if (!('siteName' in og) || !og.siteName) {
    og.siteName = OG_SITE_NAME;
  }

  if (!('locale' in og) || !og.locale) {
    (og as { locale?: string }).locale = 'he_IL';
  }

  if (!('description' in og) || !og.description) {
    const desc = typeof meta.description === 'string' ? meta.description : undefined;
    if (desc) og.description = desc;
  }

  const hasImages = Array.isArray(og.images)
    ? og.images.length > 0
    : Boolean(og.images);
  if (!hasImages) {
    og.images = [
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ];
  }

  return { ...meta, openGraph: og };
}
