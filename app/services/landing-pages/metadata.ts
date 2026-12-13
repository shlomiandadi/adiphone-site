import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "בניית דף נחיתה לקמפיין | Top Webstack",
  description:
    "בניית דף נחיתה לקמפיין או לשירות אחד: מסר ברור, טופס, וואטסאפ ומדידה. דף נחיתה החל מ-799 ₪ - מוכן ביום אחד. Top Webstack.",
  keywords:
    "בניית דף נחיתה, דף נחיתה, דף נחיתה לדוגמא, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/landing-pages"),
  },
  openGraph: {
    title: "בניית דף נחיתה לקמפיין | Top Webstack",
    description:
      "בניית דף נחיתה לקמפיין או לשירות אחד: מסר ברור, טופס, וואטסאפ ומדידה. דף נחיתה החל מ-799 ₪ - מוכן ביום אחד. Top Webstack.",
    url: absoluteUrl("/services/landing-pages"),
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
