import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

const title = 'קידום אתרים לוקאלי וגוגל לעסק שלי (גוגל ביזנס) | Top Webstack';
const description =
  'קידום אתרים לוקאלי וגוגל לעסק שלי: ניהול גוגל ביזנס, קידום בגוגל מפות ועמודי אזור. Top Webstack מטפלת בפרופיל ובנתונים.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords:
    "ניהול גוגל ביזנס לעסקים, קידום בגוגל מפות, קידום אתרים לוקאלי, גוגל לעסק שלי, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/local-seo"),
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/services/local-seo"),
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
