export type RelatedLink = { href: string; label: string };

const SEO_GUIDES: RelatedLink[] = [
  { href: '/blog/mh-zh-seo', label: 'מדריך SEO למתחילים' },
  { href: '/blog/ayk-lbchvr-chbrt-kydvm-atrym', label: 'איך לבחור חברת קידום אתרים' },
];

const AI_GUIDES: RelatedLink[] = [
  { href: '/blog/ptrvnvt-bynh-mlakvtyt', label: 'מדריך בינה מלאכותית לעסקים' },
  { href: '/services/aeo-geo', label: 'קידום במנועי AI' },
  { href: '/services/chatgpt-business-hub', label: 'עסק ב-ChatGPT Business Hub' },
];

const SEO_SLUGS = new Set([
  'mh-zh-seo',
  'ayk-lbchvr-chbrt-kydvm-atrym',
  'kydvm-atrym-avrgny',
  'pytvch-tvknh',
  'pytvch-atrym-seo-shyvvk-dygytly',
  'seo-tips-google-ranking-guide',
]);

const AI_SLUGS = new Set([
  'ptrvnvt-bynh-mlakvtyt',
  'ai-bot-for-businesses',
  'ptrvnvt-cloud-abtchh-v-devops',
  'chatgpt-business-mvl-profil-chevra',
  'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change',
]);

/** AI posts that should show a ChatGPT Business Hub service callout (code-level, not DB). */
export const CHATGPT_HUB_CALLOUT_SLUGS = new Set([
  'ptrvnvt-bynh-mlakvtyt',
  'ai-bot-for-businesses',
  'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change',
]);

const WEBSITE_SLUGS = new Set([
  'kama-oleh-bniyat-atar-2026',
  'mvmchh-vvrdprs',
  'bnyyt-atrym-laskym-ktnym',
]);

const PPC_SLUGS = new Set(['nyhvl-kmpyyn-mmvmn', 'mvmchh-kydvm-mmvmn']);
const CLOUD_SLUGS = new Set(['ptrvnvt-bann', 'ptrvnvt-cloud-abtchh-v-devops', 'shyrvty-ann-laskym']);

function looksSeo(category: string) {
  return /seo|קידום/i.test(category);
}

function looksAi(category: string) {
  return /\bai\b|בינה|מלאכות/i.test(category);
}

function looksWebsite(category: string) {
  return /אתר|וורדפרס|wordpress|בניית/i.test(category);
}

export function relatedArticleLinks(slug: string, category = ''): RelatedLink[] {
  const links: RelatedLink[] = [];
  const pushAll = (items: RelatedLink[]) => {
    for (const item of items) {
      if (item.href !== `/blog/${slug}` && !links.some((row) => row.href === item.href)) {
        links.push(item);
      }
    }
  };

  if (SEO_SLUGS.has(slug) || looksSeo(category)) {
    pushAll([...SEO_GUIDES, { href: '/services/aeo-geo', label: 'קידום במנועי AI (AEO ו-GEO)' }]);
  }
  if (AI_SLUGS.has(slug) || looksAi(category)) pushAll(AI_GUIDES);
  if (WEBSITE_SLUGS.has(slug) || looksWebsite(category)) {
    pushAll([
      { href: '/services/web-development', label: 'בניית אתרים' },
      { href: '/services/bniyat-atarim-haifa', label: 'בניית אתרים בחיפה' },
      { href: '/services/bniyat-atarim-hadera', label: 'בניית אתרים בחדרה' },
    ]);
  }
  if (PPC_SLUGS.has(slug)) {
    pushAll([
      { href: '/services/ppc', label: 'קמפיינים ממומנים' },
      { href: '/services/ppc/meta-ads', label: 'פרסום בפייסבוק ובאינסטגרם' },
      { href: '/services/ppc/tiktok-ads', label: 'פרסום בטיקטוק' },
      { href: '/services/aeo-geo', label: 'קידום במנועי AI' },
    ]);
  }
  if (CLOUD_SLUGS.has(slug)) {
    pushAll([
      { href: '/services/cloud', label: 'שירותי ענן' },
      { href: '/services/aeo-geo', label: 'קידום במנועי AI' },
    ]);
  }
  return links.slice(0, 6);
}

export const FEATURED_HOME_POSTS: RelatedLink[] = [
  { href: '/blog/ayk-lbchvr-chbrt-kydvm-atrym', label: 'איך לבחור חברת קידום אתרים' },
  { href: '/blog/mh-zh-seo', label: 'מה זה SEO – מדריך למתחילים' },
  { href: '/blog/ptrvnvt-bynh-mlakvtyt', label: 'מדריך בינה מלאכותית לעסקים' },
];

export type PortfolioRelated = {
  serviceHref: string;
  serviceLabel: string;
};

/** Service mapping from published project type — no city claims. */
export const PORTFOLIO_RELATED_SERVICE: Record<string, PortfolioRelated> = {
  'oil-cbd': { serviceHref: '/services/ecommerce', serviceLabel: 'חנות אונליין' },
  'avora-home': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'top-aventa': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'lev-bagan': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'meditation-day': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'shaer-finance': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'work-accidents': { serviceHref: '/services/web-development', serviceLabel: 'אתר תדמית' },
  'topwebstack-landing': { serviceHref: '/services/landing-pages', serviceLabel: 'דף נחיתה' },
  'leads-wa-system': { serviceHref: '/services/crm', serviceLabel: 'מערכת CRM מותאמת' },
  'panda-bot': { serviceHref: '/services/automation/whatsapp-ai-bot', serviceLabel: 'בוט AI לוואטסאפ' },
};

export const FEATURED_HOME_PORTFOLIO: RelatedLink[] = [
  { href: '/portfolio/oil-cbd', label: 'חנות אונליין לשמני CBD' },
  { href: '/portfolio/avora-home', label: 'אתר שיווק פרויקטים ל-AVORA' },
  { href: '/portfolio/top-aventa', label: 'אתר השכרת ציוד לאירועים' },
];
