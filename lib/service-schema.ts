import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from './local-business-schema';
import { absoluteUrl, organizationLogo } from './seo';
import { ORGANIZATION_SAME_AS } from './social';

export const AGENCY_PROVIDER = {
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  name: BUSINESS_NAME,
  alternateName: [...BUSINESS_ALTERNATE_NAMES],
  url: 'https://topwebstack.co.il',
  logo: organizationLogo('https://topwebstack.co.il'),
  telephone: '+972-50-9159951',
  email: [...BUSINESS_EMAILS],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'זמיר 95',
    addressLocality: 'פרדס חנה-כרכור',
    addressCountry: 'IL',
  },
  sameAs: ORGANIZATION_SAME_AS,
} as const;

export const DEFAULT_AREA_SERVED = [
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
  'השרון',
  'הצפון',
  'IL',
];

const SERVICE_PATH_BY_TYPE: Record<string, string> = {
  ai: '/services/ai',
  analytics: '/services/analytics',
  cloud: '/services/cloud',
  ecommerce: '/services/ecommerce',
  'mobile-apps': '/services/mobile-apps',
  'app-development': '/services/mobile-apps',
  'software-development': '/services/software-development',
  software: '/services/software-development',
  'ui-design': '/services/ui-design',
  'web-development': '/services/web-development',
  wordpress: '/services/wordpress',
  seo: '/services/seo',
  ppc: '/services/ppc',
  'paid-promotion': '/services/ppc',
};

export function servicePathForType(serviceType?: string, explicitPath?: string): string {
  if (explicitPath) return explicitPath;
  if (serviceType && SERVICE_PATH_BY_TYPE[serviceType]) return SERVICE_PATH_BY_TYPE[serviceType];
  if (serviceType) return `/services/${serviceType}`;
  return '/services';
}

export type ServiceJsonLdOffer = {
  price: string;
  priceCurrency?: string;
};

export function buildServiceJsonLd({
  name,
  description,
  path,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  offers?: ServiceJsonLdOffer | ServiceJsonLdOffer[];
}) {
  const offerList = offers ? (Array.isArray(offers) ? offers : [offers]) : [];
  const mappedOffers = offerList.map((offer) => ({
    '@type': 'Offer' as const,
    price: offer.price,
    priceCurrency: offer.priceCurrency || 'ILS',
    url: absoluteUrl(path),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    provider: AGENCY_PROVIDER,
    areaServed: DEFAULT_AREA_SERVED,
    ...(mappedOffers.length === 1
      ? { offers: mappedOffers[0] }
      : mappedOffers.length > 1
        ? { offers: mappedOffers }
        : {}),
  };
}

export const SERVICES_HUB_ITEMS = [
  { name: 'קידום אתרים', path: '/services/seo' },
  { name: 'בניית אתרים', path: '/services/web-development' },
  { name: 'בניית אתרי וורדפרס', path: '/services/wordpress' },
  { name: 'חנויות אינטרנט', path: '/services/ecommerce' },
  { name: 'פיתוח אפליקציות', path: '/services/mobile-apps' },
  { name: 'עיצוב UI/UX', path: '/services/ui-design' },
  { name: 'פיתוח תוכנה', path: '/services/software-development' },
  { name: 'אנליטיקס ומדידה', path: '/services/analytics' },
  { name: 'פתרונות AI', path: '/services/ai' },
  { name: 'שירותי ענן', path: '/services/cloud' },
  { name: 'כרטיס ביקור דיגיטלי', path: '/services/digital-business-card' },
  { name: 'בניית דף נחיתה', path: '/services/landing-pages' },
  { name: 'מערכת CRM מותאמת', path: '/services/crm' },
  { name: 'קידום אתרים לוקאלי', path: '/services/local-seo' },
  { name: 'אוטומציה לעסקים', path: '/services/automation' },
  { name: 'בוט AI לוואטסאפ', path: '/services/automation/whatsapp-ai-bot' },
  { name: 'פרסום בפייסבוק ובאינסטגרם', path: '/services/ppc/meta-ads' },
  { name: 'פרסום בטיקטוק', path: '/services/ppc/tiktok-ads' },
] as const;
