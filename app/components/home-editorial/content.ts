import { PRICING_ADDONS, PRICING_PACKAGES } from '../../../lib/pricing';
import { GOOGLE_RATING } from '../../../lib/reviews';

/**
 * Copy and data for the editorial homepage. Prices and ratings come from the
 * same sources as the rest of the site (lib/pricing, lib/reviews), so nothing
 * here can drift from the approved numbers. House rule: no em-dashes in copy.
 */

const pkg = (id: (typeof PRICING_PACKAGES)[number]['id']) => {
  const found = PRICING_PACKAGES.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown pricing package: ${id}`);
  return found;
};
const addon = (name: string) => {
  const found = PRICING_ADDONS.find((a) => a.name === name);
  if (!found) throw new Error(`Unknown pricing add-on: ${name}`);
  return found;
};

export const MARQUEE_HE = [
  'בניית אתרים מתקדמים',
  'קידום אורגני SEO',
  'אופטימיזציה למנועי AI - GEO & AEO',
  'חנויות איקומרס',
  'אוטומציות ואינטגרציות',
  'דפי נחיתה ממירים',
];

export const MARQUEE_EN = [
  'WEB ARCHITECTURE',
  'SEO & GEO ENGINE',
  'AI AUTOMATION',
  'CONVERSION SYSTEMS',
  'CORE WEB VITALS',
  'STRUCTURED DATA',
];

export type Solution = {
  id: string;
  tab: string;
  eyebrow: string;
  headline: string;
  deliverables: string[];
  stack: string[];
  kpis: string[];
  priceName: string;
  priceLabel: string;
  links: { href: string; label: string }[];
};

export const SOLUTIONS: Solution[] = [
  {
    id: 'leads',
    tab: 'להביא יותר לידים',
    eyebrow: 'CONVERSION SYSTEMS',
    headline: 'דף שממיר, קמפיין שמביא תנועה ומדידה שמראה מה עובד',
    deliverables: [
      'דף נחיתה ממוקד לקמפיין או לשירות בודד',
      'טופס יצירת קשר וכפתור וואטסאפ',
      'חיבור לאנליטיקס ולפיקסל',
      'ניהול קמפיינים בגוגל, מטא וטיקטוק',
    ],
    stack: ['Next.js', 'GA4', 'Meta Pixel', 'Google Ads'],
    kpis: ['עלות לליד', 'שיעור המרה בדף', 'מקור הליד לפי קמפיין'],
    priceName: pkg('landing').name,
    priceLabel: pkg('landing').priceLabel,
    links: [
      { href: '/services/landing-pages', label: 'בניית דף נחיתה' },
      { href: '/services/ppc', label: 'קידום ממומן PPC' },
    ],
  },
  {
    id: 'search',
    tab: 'להופיע בגוגל ובמנועי AI',
    eyebrow: 'SEO & GEO ENGINE',
    headline: 'אתר שגוגל, ChatGPT ו-Gemini מבינים וממליצים עליו',
    deliverables: [
      'SEO טכני ומחקר מילות מפתח',
      'נתונים מובנים (Schema) ושאלות ותשובות באתר',
      'מוכנות לחיפוש AI / GEO',
      'תוכן שעונה ישירות על שאלות הלקוחות',
    ],
    stack: ['Search Console', 'Schema.org', 'llms.txt', 'Core Web Vitals'],
    kpis: ['חשיפות וקליקים אורגניים', 'מיקומים בביטויי מפתח', 'אזכורים בתשובות AI'],
    priceName: addon('SEO / GEO חודשי').name,
    priceLabel: addon('SEO / GEO חודשי').priceLabel,
    links: [
      { href: '/services/seo', label: 'קידום אורגני SEO' },
      { href: '/services/aeo-geo', label: 'קידום במנועי AI (AEO ו-GEO)' },
    ],
  },
  {
    id: 'sell',
    tab: 'למכור אונליין',
    eyebrow: 'E-COMMERCE',
    headline: 'חנות אונליין עם סליקה ישראלית ומשלוחים, מוכנה למכור',
    deliverables: [
      'סליקה ישראלית',
      'ניהול משלוחים',
      'עד כ-50 מוצרים בהקמה',
      'SEO למוצרים',
    ],
    stack: ['סליקה ישראלית', 'Product Schema', 'GA4 eCommerce', 'התאמה לנייד'],
    kpis: ['שיעור המרה בקופה', 'ערך הזמנה ממוצע', 'נטישת עגלה'],
    priceName: pkg('store').name,
    priceLabel: pkg('store').priceLabel,
    links: [{ href: '/services/ecommerce', label: 'חנויות אונליין' }],
  },
  {
    id: 'automate',
    tab: 'לחסוך זמן בתפעול',
    eyebrow: 'AI AUTOMATION',
    headline: 'הטפסים, הוואטסאפ והמערכות מדברים ביניהם, בלי עבודה ידנית',
    deliverables: [
      'חיבור טפסים, וואטסאפ ותהליכים חוזרים',
      'בוט וואטסאפ ובוטים מבוססי AI',
      'סנכרון לידים למערכות העסק',
    ],
    stack: ['WhatsApp Cloud API', 'Google Sheets', 'CRM', 'AI'],
    kpis: ['זמן תגובה לליד', 'שעות עבודה ידנית שנחסכו', 'לידים שלא הולכים לאיבוד'],
    priceName: addon('אוטומציות ובוט וואטסאפ').name,
    priceLabel: addon('אוטומציות ובוט וואטסאפ').priceLabel,
    links: [
      { href: '/services/automation', label: 'אוטומציות לעסקים' },
      { href: '/services/ai', label: 'פתרונות AI' },
    ],
  },
];

export type ImpactStat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: pkg('landing').startingPrice,
    suffix: ' ₪',
    label: 'דף נחיתה, החל מ',
    note: 'מוכן ביום אחד',
  },
  {
    value: pkg('brochure').startingPrice,
    suffix: ' ₪',
    label: 'אתר תדמית, החל מ',
    note: 'עד 6-8 עמודים',
  },
  {
    value: 1,
    suffix: ' יום',
    label: 'עד שהאתר באוויר',
    note: 'מרגע קבלת החומרים',
  },
  {
    value: Number(GOOGLE_RATING.ratingValue),
    decimals: 1,
    label: 'דירוג בגוגל',
    note: `מתוך ${GOOGLE_RATING.reviewCount} ביקורות`,
  },
];
