import type { Metadata } from 'next';
const DEFAULT_SITE_URL = 'https://adi-phone.co.il';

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
} as const;

export const DEFAULT_OG_IMAGE = {
  url: '/images/og-default.png',
  width: 1200,
  height: 630,
  alt: 'Top Webstak – בניית וקידום אתרים, מבית עדי פון תקשורת',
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
    relatedService: SERVICE_CANONICALS.ppc,
    relatedLabel: 'שירות ניהול קמפיינים ממומנים',
  },
  'ptrvnvt-bynh-mlakvtyt': {
    metaTitle: 'בינה מלאכותית לעסקים: מדריך מעשי ליישום ב-2026',
    metaDesc:
      'מדריך מעשי ליישום בינה מלאכותית בעסק: צ׳אטבוט, לידים וקידום במנועי AI. איך בוחרים פתרון ומתחילים בליווי Top Webstak.',
    relatedService: SERVICE_CANONICALS.ai,
    relatedLabel: 'שירות פתרונות AI לעסקים',
  },
  'mh-zh-seo': {
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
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
    relatedLabel: 'אתרי תדמית לעסקים',
  },
  'pytvch-atrym-seo-shyvvk-dygytly': {
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'אתרי תדמית לעסקים',
  },
  'kama-oleh-bniyat-atar-2026': {
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'אתרי תדמית לעסקים',
  },
  shopify: {
    metaTitle: 'אתר שופיפיי בעברית: מחיר, יתרונות וחסרונות | Top Webstak',
    metaDesc:
      'אתר שופיפיי בעברית: כמה עולה חנות Shopify, מה היתרונות והחסרונות, ומתי זה מתאים לעסק. קבלו ייעוץ חינם מ-Top Webstak ונקים לכם חנות שמוכרת.',
    relatedService: '/services/ecommerce',
    relatedLabel: 'הקמת חנות אונליין',
  },
  'bnyyt-atrym-laskym-ktnym': {
    metaTitle: 'בניית אתר לעסק קטן: כמה זה עולה ב-2026 | Top Webstak',
    metaDesc:
      'בניית אתר לעסק קטן ב-2026: כמה עולה להתחיל, איך בוחרים דף נחיתה או אתר תדמית, ומה לבדוק לפני שמתקדמים. מדריך מעשי מ-Top Webstak.',
    relatedService: SERVICE_CANONICALS.webDevelopment,
    relatedLabel: 'אתרי תדמית לעסקים',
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
    relatedService: SERVICE_CANONICALS.aeoGeo,
    relatedLabel: 'קידום במנועי AI (AEO ו-GEO)',
  },
};

const TITLE_BRAND_SUFFIX = ' | Top Webstak';

/**
 * Re-apply code-level blog title/description after CMS and seo-agent merges.
 * Those stores currently overwrite generateMetadata, which is why Neon/CMS titles
 * were still rendering on /blog/shopify and /blog/bnyyt-atrym-laskym-ktnym.
 */
export function applyHardcodedBlogMetadata(slug: string, meta: Metadata): Metadata {
  const override = BLOG_META_OVERRIDES[slug];
  const title = override?.metaTitle?.trim();
  const description = override?.metaDesc?.trim();
  if (!title && !description) return meta;

  const next: Metadata = { ...meta };
  if (title) {
    next.title = title.includes(TITLE_BRAND_SUFFIX) ? { absolute: title } : title;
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

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_API_URL || DEFAULT_SITE_URL;
  return raw.replace(/\/$/, '').replace(/^http:\/\//i, 'https://');
}

/** Square brand symbol served at /logo.png (the approved Top Webstak mark). */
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
