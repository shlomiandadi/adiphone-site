'use client';

import { homeFaqItems } from '../data/homeFaq';
import {
  BUSINESS_ALTERNATE_NAMES,
  BUSINESS_EMAIL_INFO,
  BUSINESS_NAME,
  ORGANIZATION_ID,
  WEBSITE_ALTERNATE_NAMES,
  WEBSITE_ID,
} from '../../lib/local-business-schema';
import { organizationLogo } from '../../lib/seo';
import { organizationSameAs } from '../../lib/social';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://topwebstack.co.il';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Top+webStak/@32.465799,34.952319,17z/data=!3m1!4b1!4m6!3m5!1s0x67bf58e7efcb5b51:0x3e583bedf92e1661!8m2!3d32.465799!4d34.952319!16s%2Fg%2F11thcjf6qd';
const description =
  'בניית אתרים וקידום לעסקים: דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. קידום בגוגל (SEO/AI) וקמפיינים. ייעוץ: 050-9159951.';

export default function HomeSchema() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: BUSINESS_NAME,
      alternateName: [...WEBSITE_ALTERNATE_NAMES],
      url: 'https://topwebstack.co.il/',
    },
    {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness', 'ProfessionalService', 'DigitalMarketingAgency'],
      '@id': ORGANIZATION_ID,
      name: BUSINESS_NAME,
      alternateName: [...BUSINESS_ALTERNATE_NAMES],
      description,
      url: siteUrl,
      logo: organizationLogo(siteUrl),
      telephone: '+972-50-9159951',
      email: BUSINESS_EMAIL_INFO,
      priceRange: 'החל מ-799 ₪',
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
        streetAddress: 'זמיר 95',
        addressLocality: 'פרדס חנה-כרכור',
        addressCountry: 'IL',
      },
      hasMap: GOOGLE_MAPS_URL,
      sameAs: organizationSameAs(GOOGLE_MAPS_URL),
      areaServed: [
        'פרדס חנה-כרכור',
        'חדרה',
        'קיסריה',
        'זכרון יעקב',
        'בנימינה',
        'חיפה',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: homeFaqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
