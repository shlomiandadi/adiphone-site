export const PHONE_DISPLAY = '050-9159951';
export const PHONE_TEL = '+972509159951';
export { WHATSAPP_BASE, whatsappUrl, whatsappHrefForPath, PRICING_ARTICLE_PATH, PRICING_ARTICLE_WHATSAPP_TEXT } from './whatsapp';
export const PRICING_PATH = '/pricing';

export type PricingPackageId = 'landing' | 'brochure' | 'store' | 'custom';

export type PricingPackage = {
  id: PricingPackageId;
  name: string;
  startingPrice: number;
  priceLabel: string;
  summary: string;
  includes: string[];
  serviceHref: string;
  serviceLabel: string;
  whatsappText: string;
  highlighted?: boolean;
};

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'landing',
    name: 'דף נחיתה',
    startingPrice: 799,
    priceLabel: 'החל מ-799 ₪',
    summary: 'עמוד אחד ממוקד לקמפיין או לשירות בודד - מוכן ביום אחד.',
    includes: [
      'מוכן ביום אחד',
      'עיצוב מותאם אישית',
      'התאמה מלאה לנייד',
      'טופס יצירת קשר וכפתור וואטסאפ',
      'חיבור לאנליטיקס ולפיקסל',
    ],
    serviceHref: '/services/landing-pages',
    serviceLabel: 'בניית דף נחיתה',
    whatsappText: 'שלום, אשמח לקבל הצעת מחיר לדף נחיתה.',
  },
  {
    id: 'brochure',
    name: 'אתר תדמית',
    startingPrice: 1499,
    priceLabel: 'החל מ-1,499 ₪',
    summary: 'עד 6-8 עמודים ב-Next.js או בוורדפרס - מוכן ביום אחד.',
    includes: [
      'מוכן ביום אחד',
      'עיצוב ייחודי לעסק',
      'SEO טכני',
      'סכמת LocalBusiness',
      'שאלות ותשובות באתר',
      'מוכנות לחיפוש AI / GEO',
    ],
    serviceHref: '/services/wordpress',
    serviceLabel: 'אתרי וורדפרס',
    whatsappText: 'שלום, אשמח לקבל הצעת מחיר לאתר תדמית של עד 6-8 עמודים.',
    highlighted: true,
  },
  {
    id: 'store',
    name: 'חנות אונליין',
    startingPrice: 2999,
    priceLabel: 'החל מ-2,999 ₪',
    summary: 'מכירה ישירה עם סליקה ישראלית ומשלוחים.',
    includes: [
      'סליקה ישראלית',
      'משלוחים',
      'עד כ-50 מוצרים',
      'SEO למוצרים',
    ],
    serviceHref: '/services/ecommerce',
    serviceLabel: 'חנויות אונליין',
    whatsappText: 'שלום, אשמח לקבל הצעת מחיר לחנות אונליין.',
  },
  {
    id: 'custom',
    name: 'פיתוח מותאם / מערכת / פורטל',
    startingPrice: 4999,
    priceLabel: 'החל מ-4,999 ₪',
    summary: 'מערכת, פורטל או אתר מורכב לפי אפיון.',
    includes: [
      'אפיון משותף',
      'פיתוח לפי מפרט',
      'פורטל לקוחות או ספקים עם אזור אישי',
      'התאמה לתהליך העסקי שלכם',
    ],
    serviceHref: '/services/software-development',
    serviceLabel: 'פיתוח תוכנה',
    whatsappText: 'שלום, אשמח לקבל הצעת מחיר לפיתוח מערכת או אתר מותאם.',
  },
];

export const PRICING_ADDONS = [
  {
    name: 'כרטיס ביקור דיגיטלי',
    priceLabel: 'החל מ-399 ₪',
    detail: 'עמוד מהיר לנייד עם QR, וואטסאפ וחיוג - מוכן ביום אחד.',
  },
  {
    name: 'תחזוקה בסיסית',
    priceLabel: '149 ₪ לחודש',
    detail: 'עדכונים, גיבויים ובדיקת זמינות (uptime).',
  },
  {
    name: 'תחזוקה מורחבת',
    priceLabel: '299 ₪ לחודש',
    detail: 'כולל שינויי תוכן ותמיכה בעדיפות.',
  },
  { name: 'אחסון מנוהל', priceLabel: '49-99 ₪ לחודש', detail: 'אחסון ותפעול טכני של האתר.' },
  { name: 'כתיבת תוכן', priceLabel: '149-249 ₪ לעמוד', detail: 'ניסוח מקצועי לעמוד חדש או קיים.' },
  {
    name: 'אוטומציות ובוט וואטסאפ',
    priceLabel: 'החל מ-999 ₪',
    detail: 'חיבור טפסים, וואטסאפ ותהליכים חוזרים לעסק.',
  },
  {
    name: 'SEO / GEO חודשי',
    priceLabel: 'החל מ-999 ₪ לחודש',
    detail: 'קידום אורגני ומוכנות לחיפוש מבוסס בינה מלאכותית. תשלום חודשי.',
  },
  {
    name: 'ניהול קמפיינים ממומנים (PPC)',
    priceLabel: 'החל מ-999 ₪ לחודש',
    detail: 'ניהול קמפיינים בגוגל, מטא וטיקטוק. תקציב המדיה משולם בנפרד.',
  },
  {
    name: 'פרופיל עסקי ב-ChatGPT: הקמה',
    priceLabel: 'החל מ-799 ₪',
    detail: 'תביעה, אימות, בניית פרופיל וחיבור ל-Insights - לפי זכאות OpenAI.',
  },
  {
    name: 'פרופיל עסקי ב-ChatGPT: ניהול',
    priceLabel: '149 ₪ לחודש',
    detail: 'מעקב Insights, עדכוני פרטים בפרופיל ודוח תקופתי.',
  },
  {
    name: 'פרסום ב-ChatGPT Ads: הקמה',
    priceLabel: '799 ₪',
    detail: 'בדיקת זכאות, הקמת חשבון, מדידה, מודעות ראשונות ורמזי הקשר - לפי מדיניות OpenAI.',
  },
  {
    name: 'פרסום ב-ChatGPT Ads: ניהול',
    priceLabel: 'החל מ-599 ₪ לחודש',
    detail: 'ניהול קמפיינים ב-Ads Manager לפי חבילה (599 / 899 / 1,299 / 1,699 ₪). תקציב מדיה ל-OpenAI בנפרד.',
  },
  { name: 'עמודים נוספים', priceLabel: 'לפי היקף העמוד', detail: 'מעבר להיקף החבילה שנבחרה.' },
] as const;

/** Which approved website-building packages belong on a given service page. */
const PACKAGES_FOR_SERVICE: Record<string, PricingPackageId[]> = {
  'web-development': ['landing', 'brochure', 'store', 'custom'],
  wordpress: ['landing', 'brochure', 'store', 'custom'],
  ecommerce: ['store'],
  'software-development': ['custom'],
  software: ['custom'],
};

export function packagesForService(serviceType: string): PricingPackage[] {
  const ids = PACKAGES_FOR_SERVICE[serviceType];
  if (!ids) return [];
  return PRICING_PACKAGES.filter((pkg) => ids.includes(pkg.id));
}
