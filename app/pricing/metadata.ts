import type { Metadata } from 'next';
import { absoluteUrl } from '../../lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'מחירון בניית אתרים ודפי נחיתה | Top Webstack' },
  description:
    'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
  keywords:
    'מחירון בניית אתרים, כמה עולה לבנות אתר, מחיר בניית אתר, בניית אתר מחיר, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/pricing'),
  },
  openGraph: {
    title: 'מחירון בניית אתרים ודפי נחיתה | Top Webstack',
    description:
      'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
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
