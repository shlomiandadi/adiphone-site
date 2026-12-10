import { GOOGLE_MAPS_REVIEWS_URL } from './reviews.ts';
import { getSiteUrl, organizationLogo } from './seo.ts';
import { organizationSameAs } from './social.ts';

/** Stable entity id — one Organization / LocalBusiness graph node site-wide. */
export const ORGANIZATION_ID = 'https://topwebstack.co.il/#organization';
export const WEBSITE_ID = 'https://topwebstack.co.il/#website';

export const BUSINESS_NAME = 'Top Webstack';
export const BUSINESS_ALTERNATE_NAME = 'עדי פון תקשורת';
/** Structured-data spelling variant; visible brand remains Top Webstack. */
export const BUSINESS_NAME_VARIANT = 'Top WebStack';
export const BUSINESS_ALTERNATE_NAMES = [
  'טופ ווב סטאק',
  'טופ וובסטאק',
  'TopWebStack',
  'Top WebStack',
  'Top Webstack',
  'topwebstack',
  'עדי פון',
  'עדי פון תקשורת',
] as const;
export const WEBSITE_ALTERNATE_NAMES = [
  'טופ ווב סטאק',
  'TopWebStack',
  'Top WebStack',
  'Top Webstack',
  'topwebstack',
  'עדי פון',
] as const;
export const BUSINESS_PHONE = '+972-50-9159951';
export const BUSINESS_EMAIL = 'adiphoneseo@gmail.com';
export const BUSINESS_EMAIL_INFO = 'info@topwebstack.co.il';
export const BUSINESS_EMAIL_TOPWEBSTACK = 'info@topwebstack.app';
export const BUSINESS_EMAILS = [BUSINESS_EMAIL, BUSINESS_EMAIL_INFO, BUSINESS_EMAIL_TOPWEBSTACK] as const;
export const BUSINESS_STREET = 'זמיר 95';
export const BUSINESS_LOCALITY = 'פרדס חנה-כרכור';

export const OFFER_CATALOG_SERVICES = [
  { name: 'בניית אתרים', path: '/services/web-development' },
  { name: 'אתרי וורדפרס', path: '/services/wordpress' },
  { name: 'חנויות אונליין', path: '/services/ecommerce' },
  { name: 'קידום אורגני SEO', path: '/services/seo' },
  { name: 'קידום ממומן PPC', path: '/services/ppc' },
  { name: 'ניהול סושיאל', path: '/contact' },
  { name: 'בוטים AI', path: '/services/ai' },
] as const;

export const LOCAL_PAGE_CITIES = [
  'פרדס חנה-כרכור',
  'חדרה',
  'קיסריה',
  'זכרון יעקב',
  'חיפה',
  'נתניה',
  'אור עקיבא',
  'בנימינה',
  'יוקנעם',
  'עפולה',
] as const;

export const AREA_SERVED = [
  ...LOCAL_PAGE_CITIES,
  'השרון',
  'חיפה והקריות',
  'הצפון',
] as const;

type BuildOptions = {
  url?: string;
  extraAreaServed?: string[];
};

export function buildLocalBusinessJsonLd(options: BuildOptions = {}) {
  const siteUrl = getSiteUrl();
  const pageUrl = options.url || `${siteUrl}/contact`;
  const areas = Array.from(new Set([...(options.extraAreaServed || []), ...AREA_SERVED]));

  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: BUSINESS_NAME,
    alternateName: [...BUSINESS_ALTERNATE_NAMES],
    url: pageUrl,
    logo: organizationLogo(siteUrl),
    telephone: BUSINESS_PHONE,
    email: [...BUSINESS_EMAILS],
    openingHours: 'Su-Th 09:00-18:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_STREET,
      addressLocality: BUSINESS_LOCALITY,
      addressCountry: 'IL',
    },
    hasMap: GOOGLE_MAPS_REVIEWS_URL,
    sameAs: organizationSameAs(GOOGLE_MAPS_REVIEWS_URL, 'https://adi-phone.co.il'),
    areaServed: areas.map((name) => ({
      '@type': name === 'השרון' || name === 'הצפון' || name === 'חיפה והקריות' ? 'AdministrativeArea' : 'City',
      name,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי דיגיטל',
      itemListElement: OFFER_CATALOG_SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          url: `${siteUrl}${service.path}`,
        },
      })),
    },
  };
}
