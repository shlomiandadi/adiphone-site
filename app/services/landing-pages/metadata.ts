import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "בניית דף נחיתה שממיר פניות | Top Webstak",
  description:
    "בניית דף נחיתה לקמפיין או לשירות אחד: מסר ברור, טופס, וואטסאפ ומדידה. דף נחיתה מ-2,500 ₪. Top Webstak.",
  keywords:
    "בניית דף נחיתה, דף נחיתה, דף נחיתה לדוגמא, Top Webstak",
  alternates: {
    canonical: absoluteUrl("/services/landing-pages"),
  },
  openGraph: {
    title: "בניית דף נחיתה שממיר פניות | Top Webstak",
    description:
      "בניית דף נחיתה לקמפיין או לשירות אחד: מסר ברור, טופס, וואטסאפ ומדידה. דף נחיתה מ-2,500 ₪. Top Webstak.",
    url: absoluteUrl("/services/landing-pages"),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstak',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
