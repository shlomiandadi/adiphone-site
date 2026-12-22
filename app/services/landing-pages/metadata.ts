import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

const title = 'בניית ועיצוב דף נחיתה לעסק החל מ-799 ₪ | Top Webstack';
const description =
  'בניית דף נחיתה לקמפיין או לשירות אחד: מסר ברור, טופס, וואטסאפ ומדידה. דף נחיתה החל מ-799 ₪ - מוכן ביום אחד. Top Webstack.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "בניית דף נחיתה, דף נחיתה, דף נחיתה לדוגמא, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/landing-pages"),
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/services/landing-pages"),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
