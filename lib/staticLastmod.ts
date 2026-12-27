export const STATIC_ROUTES = [
  '',
  '/about',
  '/services',
  '/portfolio',
  '/blog',
  '/contact',
  '/check',
  '/pricing',
  '/faq',
  '/faq/aeo-geo',
  '/faq/ai-bots',
  '/faq/chatgpt-ads',
  '/faq/chatgpt-business-hub',
  '/faq/ecommerce',
  '/faq/general',
  '/faq/glossary',
  '/faq/landing-page',
  '/faq/local-areas',
  '/faq/local-seo',
  '/faq/mobile-apps',
  '/faq/objections',
  '/faq/ownership-hosting-security',
  '/faq/ppc',
  '/faq/pricing',
  '/faq/sentry-guard',
  '/faq/seo',
  '/faq/social',
  '/faq/ui-software-analytics-cloud',
  '/faq/verticals',
  '/faq/web-development',
  '/faq/automation',
  '/faq/crm',
  '/faq/digital-business-card',
  '/privacy-policy',
  '/accessibility-statement',
  '/services/ai',
  '/services/analytics',
  '/services/cloud',
  '/services/ecommerce',
  '/services/mobile-apps',
  '/services/ppc',
  '/services/seo',
  '/services/aeo-geo',
  '/services/chatgpt-business-hub',
  '/services/chatgpt-ads',
  '/services/digital-business-card',
  '/services/landing-pages',
  '/services/crm',
  '/services/local-seo',
  '/services/automation',
  '/services/automation/whatsapp-ai-bot',
  '/services/ppc/meta-ads',
  '/services/ppc/tiktok-ads',
  '/services/software-development',
  '/services/ui-design',
  '/services/web-development',
  '/services/web-development/lawyers',
  '/services/web-development/clinics',
  '/services/web-development/accountants',
  '/services/wordpress',
  '/blog/kama-oleh-bniyat-atar-2026',
  '/services/bniyat-atarim-pardes-hana',
  '/services/bniyat-atarim-hadera',
  '/services/bniyat-atarim-caesarea',
  '/services/bniyat-atarim-zichron-yaakov',
  '/services/bniyat-atarim-haifa',
  '/services/bniyat-atarim-netanya',
  '/services/bniyat-atarim-or-akiva',
  '/services/bniyat-atarim-binyamina',
  '/services/bniyat-atarim-yokneam',
  '/services/bniyat-atarim-afula',
] as const;

export type StaticLastmodMap = {
  source?: string;
  unshallowAttempted?: boolean;
  stillShallow?: boolean;
  routes?: Record<string, string>;
};

export function getStaticLastmodRoutes(
  data: StaticLastmodMap
): Record<string, string> {
  return data.routes && typeof data.routes === 'object' ? data.routes : {};
}

/**
 * Per-route lastmod from the prebuild git map.
 * Missing or invalid dates are omitted — never invent a date, and never
 * apply a single CMS lastModified to every static URL.
 */
export function resolveStaticLastModified(
  route: string,
  data: StaticLastmodMap
): Date | undefined {
  const iso = getStaticLastmodRoutes(data)[route];
  if (typeof iso !== 'string' || !iso.trim()) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  return date;
}
