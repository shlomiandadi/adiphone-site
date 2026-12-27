import { isPublishedSocialIcon, PUBLISHED_SOCIAL_NAV_LINKS, SOCIAL_NAV_LINKS } from '../social.ts';

export type FooterLinkView = {
  id?: string;
  title: string;
  url: string;
  icon?: string | null;
  openInNewTab?: boolean;
};

export type FooterColumnView = {
  id?: string;
  title: string;
  kind: 'links' | 'services' | 'contact';
  links: FooterLinkView[];
};

export type FooterView = {
  name: string;
  description: string;
  copyrightText: string;
  columns: FooterColumnView[];
};

export const FOOTER_BRAND_NAME = 'Top Webstack - בנייה וקידום אתרים';
export const FOOTER_DESCRIPTION = 'פתרונות דיגיטל מתקדמים לעסקים. בניית אתרים, קידום אתרים ופיתוח אפליקציות.';
export const FOOTER_COPYRIGHT_SUFFIX =
  'Top Webstack - בנייה וקידום אתרים. כל הזכויות שמורות.';

export const FOOTER_QUICK_LINKS: FooterLinkView[] = [
  { title: 'דף הבית', url: '/' },
  { title: 'שירותים', url: '/services' },
  { title: 'פורטפוליו', url: '/portfolio' },
  { title: 'אודות', url: '/about' },
  { title: 'צור קשר', url: '/contact' },
  { title: 'מחירון', url: '/pricing' },
  { title: 'שאלות נפוצות', url: '/faq' },
  { title: 'בדיקת אתר חינם', url: '/check' },
  { title: 'מדיניות פרטיות', url: '/privacy-policy' },
  { title: 'הצהרת נגישות', url: '/accessibility-statement' },
];

export const FOOTER_SERVICE_LINKS: FooterLinkView[] = [
  { title: 'בניית אתרים', url: '/services/web-development' },
  { title: 'כרטיס ביקור דיגיטלי', url: '/services/digital-business-card' },
  { title: 'בניית דף נחיתה', url: '/services/landing-pages' },
  { title: 'מחירון בניית אתרים', url: '/pricing' },
  { title: 'אתרי וורדפרס', url: '/services/wordpress' },
  { title: 'קידום אתרים SEO', url: '/services/seo' },
  { title: 'קידום אתרים לוקאלי', url: '/services/local-seo' },
  { title: 'קידום במנועי AI (AEO/GEO)', url: '/services/aeo-geo' },
  { title: 'עסק ב-ChatGPT', url: '/services/chatgpt-business-hub' },
  { title: 'מודעות ב-ChatGPT', url: '/services/chatgpt-ads' },
  { title: 'קידום ממומן PPC', url: '/services/ppc' },
  { title: 'פרסום בפייסבוק ובאינסטגרם', url: '/services/ppc/meta-ads' },
  { title: 'פרסום בטיקטוק', url: '/services/ppc/tiktok-ads' },
  { title: 'חנויות אונליין', url: '/services/ecommerce' },
  { title: 'פיתוח אפליקציות', url: '/services/mobile-apps' },
  { title: 'עיצוב UI/UX', url: '/services/ui-design' },
  { title: 'פיתוח תוכנה', url: '/services/software-development' },
  { title: 'מערכת CRM מותאמת', url: '/services/crm' },
  { title: 'אנליטיקס', url: '/services/analytics' },
  { title: 'פתרונות AI', url: '/services/ai' },
  { title: 'אוטומציה לעסקים', url: '/services/automation' },
  { title: 'בוט AI לוואטסאפ', url: '/services/automation/whatsapp-ai-bot' },
  { title: 'שירותי ענן', url: '/services/cloud' },
  { title: 'בלוג', url: '/blog' },
  { title: 'כמה עולה בניית אתר ב-2026', url: '/blog/kama-oleh-bniyat-atar-2026' },
];

export const FOOTER_AREA_LINKS: FooterLinkView[] = [
  { title: 'בניית אתרים בפרדס חנה', url: '/services/bniyat-atarim-pardes-hana' },
  { title: 'בניית אתרים בחדרה', url: '/services/bniyat-atarim-hadera' },
  { title: 'בניית אתרים בקיסריה', url: '/services/bniyat-atarim-caesarea' },
  { title: 'בניית אתרים בזכרון יעקב', url: '/services/bniyat-atarim-zichron-yaakov' },
  { title: 'בניית אתרים בחיפה', url: '/services/bniyat-atarim-haifa' },
  { title: 'בניית אתרים בנתניה', url: '/services/bniyat-atarim-netanya' },
  { title: 'בניית אתרים באור עקיבא', url: '/services/bniyat-atarim-or-akiva' },
  { title: 'בניית אתרים בבנימינה', url: '/services/bniyat-atarim-binyamina' },
  { title: 'בניית אתרים ביוקנעם', url: '/services/bniyat-atarim-yokneam' },
  { title: 'בניית אתרים בעפולה', url: '/services/bniyat-atarim-afula' },
  { title: 'קידום במנועי AI (AEO ו-GEO)', url: '/services/aeo-geo' },
];

export const FOOTER_CONTACT_LINKS: FooterLinkView[] = [
  { title: '0509159951', url: 'tel:0509159951', icon: 'phone' },
  { title: 'adiphoneseo@gmail.com', url: 'mailto:adiphoneseo@gmail.com', icon: 'envelope' },
  { title: 'info@topwebstack.co.il', url: 'mailto:info@topwebstack.co.il', icon: 'envelope' },
  { title: 'info@topwebstack.app', url: 'mailto:info@topwebstack.app', icon: 'envelope' },
  { title: 'זמיר 95, פרדס חנה', url: '', icon: 'map-marker' },
  ...PUBLISHED_SOCIAL_NAV_LINKS.map((link) => ({
    title: link.title,
    url: link.url,
    icon: link.icon,
    openInNewTab: link.openInNewTab,
  })),
];

const REQUIRED_SOCIAL_LINKS = FOOTER_CONTACT_LINKS.filter((link) =>
  PUBLISHED_SOCIAL_NAV_LINKS.some((item) => item.icon === link.icon)
);

const REQUIRED_EMAIL_LINKS = FOOTER_CONTACT_LINKS.filter((link) => link.icon === 'envelope');

/** Ensure CMS footers still list every public business email. */
export function withRequiredContactEmails(data: FooterView): FooterView {
  const index = data.columns.findIndex((column) => column.kind === 'contact');
  if (index < 0) return data;
  const column = data.columns[index];
  const links = [...column.links];
  for (const item of REQUIRED_EMAIL_LINKS) {
    if (!links.some((link) => link.url === item.url)) {
      const lastEmail = [...links].reverse().findIndex((link) => link.icon === 'envelope');
      if (lastEmail >= 0) {
        links.splice(links.length - lastEmail, 0, item);
      } else {
        links.unshift(item);
      }
    }
  }
  const columns = [...data.columns];
  columns[index] = { ...column, links };
  return { ...data, columns };
}

/** Ensure CMS footers still expose the verified public profiles. */
export function withRequiredSocialLinks(data: FooterView): FooterView {
  const index = data.columns.findIndex((column) => column.kind === 'contact');
  if (index < 0) return data;
  const column = data.columns[index];
  const configuredIcons = new Set(SOCIAL_NAV_LINKS.map((item) => item.icon));
  const links = column.links.filter((link) => {
    if (!link.icon || !configuredIcons.has(link.icon as (typeof SOCIAL_NAV_LINKS)[number]['icon'])) {
      return true;
    }
    return isPublishedSocialIcon(link.icon);
  });
  for (const item of REQUIRED_SOCIAL_LINKS) {
    if (!links.some((link) => link.url === item.url || link.icon === item.icon)) {
      links.push(item);
    }
  }
  const columns = [...data.columns];
  columns[index] = { ...column, links };
  return { ...data, columns };
}

export const BUSINESS_LEGAL_NAME = 'מלפוף עדי (עוסק פטור)';
export const BUSINESS_TRADE_NAME = 'Top Webstack';
export const BUSINESS_ADDRESS = 'זמיר 95, פרדס חנה-כרכור';
export const BUSINESS_PHONE_DISPLAY = '050-9159951';
export const BUSINESS_PHONE_HREF =
  FOOTER_CONTACT_LINKS.find((link) => link.icon === 'phone')?.url || 'tel:0509159951';
export const BUSINESS_TRADEMARK_NOTE = 'Top Webstack - סוכנות דיגיטל לבניית אתרים, קידום אורגני ופיתוח מערכות.';

export const FOOTER_COLUMNS: FooterColumnView[] = [
  { title: 'קישורים מהירים', kind: 'links', links: FOOTER_QUICK_LINKS },
  { title: 'השירותים שלנו', kind: 'services', links: FOOTER_SERVICE_LINKS },
  { title: 'אזורי שירות', kind: 'links', links: FOOTER_AREA_LINKS },
  { title: 'צור קשר', kind: 'contact', links: FOOTER_CONTACT_LINKS },
];

export function footerCopyrightLine(text?: string | null) {
  const year = new Date().getFullYear();
  if (text && text.trim()) {
    return text.replace(/\{year\}/g, String(year)).replace(/©\s*\d{4}/, `© ${year}`);
  }
  return `© ${year} ${FOOTER_COPYRIGHT_SUFFIX}`;
}

export function columnKind(title: string, links: FooterLinkView[]): FooterColumnView['kind'] {
  if (title === 'צור קשר' || links.some((link) => link.icon === 'phone' || link.icon === 'whatsapp')) {
    return 'contact';
  }
  if (title === 'השירותים שלנו') return 'services';
  return 'links';
}

const REQUIRED_FAQ_LINK: FooterLinkView = {
  title: 'שאלות נפוצות',
  url: '/faq',
};

const REQUIRED_FOOTER_HUB_LINK: FooterLinkView = {
  title: 'עסק ב-ChatGPT',
  url: '/services/chatgpt-business-hub',
};

const REQUIRED_FOOTER_ADS_LINK: FooterLinkView = {
  title: 'מודעות ב-ChatGPT',
  url: '/services/chatgpt-ads',
};

const REQUIRED_FOOTER_SERVICE_INSERTS: Array<{ after: string; link: FooterLinkView }> = [
  { after: '/services/web-development', link: { title: 'כרטיס ביקור דיגיטלי', url: '/services/digital-business-card' } },
  { after: '/services/digital-business-card', link: { title: 'בניית דף נחיתה', url: '/services/landing-pages' } },
  { after: '/services/seo', link: { title: 'קידום אתרים לוקאלי', url: '/services/local-seo' } },
  { after: '/services/ppc', link: { title: 'פרסום בפייסבוק ובאינסטגרם', url: '/services/ppc/meta-ads' } },
  { after: '/services/ppc/meta-ads', link: { title: 'פרסום בטיקטוק', url: '/services/ppc/tiktok-ads' } },
  { after: '/services/software-development', link: { title: 'מערכת CRM מותאמת', url: '/services/crm' } },
  { after: '/services/ai', link: { title: 'אוטומציה לעסקים', url: '/services/automation' } },
  { after: '/services/automation', link: { title: 'בוט AI לוואטסאפ', url: '/services/automation/whatsapp-ai-bot' } },
];

/** Ensure CMS quick links include the FAQ hub. */
export function withRequiredFaqLink(data: FooterView): FooterView {
  const index = data.columns.findIndex(
    (column) => column.kind === 'links' && column.title === 'קישורים מהירים'
  );
  const fallbackIndex = index >= 0 ? index : data.columns.findIndex((column) => column.kind === 'links');
  if (fallbackIndex < 0) return data;
  const column = data.columns[fallbackIndex];
  if (column.links.some((link) => link.url === REQUIRED_FAQ_LINK.url)) return data;
  const links = [...column.links];
  const pricingIndex = links.findIndex((link) => link.url === '/pricing');
  const insertAt = pricingIndex >= 0 ? pricingIndex + 1 : links.length;
  links.splice(insertAt, 0, REQUIRED_FAQ_LINK);
  const columns = [...data.columns];
  columns[fallbackIndex] = { ...column, links };
  return { ...data, columns };
}

const REQUIRED_CHECK_LINK: FooterLinkView = {
  title: 'בדיקת אתר חינם',
  url: '/check',
};

/** Ensure CMS quick links include the free site-check landing page. */
export function withRequiredCheckLink(data: FooterView): FooterView {
  const index = data.columns.findIndex(
    (column) => column.kind === 'links' && column.title === 'קישורים מהירים'
  );
  const fallbackIndex = index >= 0 ? index : data.columns.findIndex((column) => column.kind === 'links');
  if (fallbackIndex < 0) return data;
  const column = data.columns[fallbackIndex];
  if (column.links.some((link) => link.url === REQUIRED_CHECK_LINK.url)) return data;
  const links = [...column.links];
  const faqIndex = links.findIndex((link) => link.url === '/faq');
  const pricingIndex = links.findIndex((link) => link.url === '/pricing');
  const insertAt = faqIndex >= 0 ? faqIndex + 1 : pricingIndex >= 0 ? pricingIndex + 1 : links.length;
  links.splice(insertAt, 0, REQUIRED_CHECK_LINK);
  const columns = [...data.columns];
  columns[fallbackIndex] = { ...column, links };
  return { ...data, columns };
}

/** Ensure CMS footers list new service links (e.g. after AEO/GEO). */
export function withRequiredServiceLinks(data: FooterView): FooterView {
  const index = data.columns.findIndex(
    (column) => column.kind === 'services' || column.title === 'השירותים שלנו'
  );
  if (index < 0) return data;

  const column = data.columns[index];
  let links = [...column.links];

  if (!links.some((link) => link.url === REQUIRED_FOOTER_HUB_LINK.url)) {
    const aeoIndex = links.findIndex((link) => link.url === '/services/aeo-geo');
    const insertAt = aeoIndex >= 0 ? aeoIndex + 1 : links.length;
    links.splice(insertAt, 0, REQUIRED_FOOTER_HUB_LINK);
  }

  if (!links.some((link) => link.url === REQUIRED_FOOTER_ADS_LINK.url)) {
    const hubIndex = links.findIndex((link) => link.url === REQUIRED_FOOTER_HUB_LINK.url);
    const insertAt = hubIndex >= 0 ? hubIndex + 1 : links.length;
    links.splice(insertAt, 0, REQUIRED_FOOTER_ADS_LINK);
  }

  for (const item of REQUIRED_FOOTER_SERVICE_INSERTS) {
    if (links.some((link) => link.url === item.link.url)) continue;
    const afterIndex = links.findIndex((link) => link.url === item.after);
    const insertAt = afterIndex >= 0 ? afterIndex + 1 : links.length;
    links.splice(insertAt, 0, item.link);
  }

  const columns = [...data.columns];
  columns[index] = { ...column, links };
  return { ...data, columns };
}

export function withServiceAreaColumn(data: FooterView): FooterView {
  const required = FOOTER_AREA_LINKS;
  const index = data.columns.findIndex((column) => column.title === 'אזורי שירות');
  if (index >= 0) {
    const column = data.columns[index];
    const links = [...column.links];
    for (const item of required) {
      if (!links.some((link) => link.url === item.url)) {
        links.push(item);
      }
    }
    const columns = [...data.columns];
    columns[index] = { ...column, links };
    return { ...data, columns };
  }

  const contactIndex = data.columns.findIndex((column) => column.kind === 'contact');
  const column: FooterColumnView = { title: 'אזורי שירות', kind: 'links', links: required };
  const columns = [...data.columns];
  if (contactIndex >= 0) columns.splice(contactIndex, 0, column);
  else columns.push(column);
  return { ...data, columns };
}

export const HARDCODED_FOOTER: FooterView = {
  name: FOOTER_BRAND_NAME,
  description: FOOTER_DESCRIPTION,
  copyrightText: footerCopyrightLine(),
  columns: FOOTER_COLUMNS,
};

export const FOOTER_IMPORT = {
  logoAlt: FOOTER_BRAND_NAME,
  description: FOOTER_DESCRIPTION,
  copyrightText: `© {year} ${FOOTER_COPYRIGHT_SUFFIX}`,
  columns: FOOTER_COLUMNS.map((column) => ({
    title: column.title,
    links: column.links.map((link) => ({
      title: link.title,
      url: link.url,
      icon: link.icon || null,
      openInNewTab: Boolean(link.openInNewTab),
    })),
  })),
};
