import type { Metadata } from 'next';
import { absoluteUrl } from '../../lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'כמה עולה בניית אתר? מחירון בניית אתרים החל מ-799 ₪ | Top Webstack' },
  description:
    'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
  keywords:
    'מחירון בניית אתרים, כמה עולה לבנות אתר, מחיר בניית אתר, בניית אתר מחיר, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/pricing'),
  },
  openGraph: {
    title: 'כמה עולה בניית אתר? מחירון בניית אתרים החל מ-799 ₪ | Top Webstack',
    description:
      'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
    url: absoluteUrl('/pricing'),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'כמה עולה בניית אתר? מחירון בניית אתרים החל מ-799 ₪ | Top Webstack',
    description:
      'כמה עולה לבנות אתר? דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. חנות אונליין החל מ-2,999 ₪. מחירים שקופים לעסקים.',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
