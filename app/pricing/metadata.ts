import type { Metadata } from 'next';
import { absoluteUrl } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'מחירון בניית אתרים',
  description:
    'מחירון בניית אתרים של Top Webstack: דף נחיתה מ-2,500 ₪, אתר תדמית מ-6,500 ₪, חנות מ-12,000 ₪ ומערכת מ-20,000 ₪. מחירים התחלתיים שקופים.',
  keywords:
    'מחירון בניית אתרים, כמה עולה לבנות אתר, מחיר בניית אתר, בניית אתר מחיר, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/pricing'),
  },
  openGraph: {
    title: 'מחירון בניית אתרים | Top Webstack',
    description:
      'מחירים התחלתיים שקופים לבניית אתר: דף נחיתה, אתר תדמית, חנות אונליין ופיתוח מותאם.',
    url: absoluteUrl('/pricing'),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
