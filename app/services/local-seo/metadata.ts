import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "קידום אתרים לוקאלי וגוגל ביזנס | Top Webstak",
  description:
    "ניהול גוגל ביזנס לעסקים, קידום בגוגל מפות וקידום אתרים לוקאלי. Top Webstak מטפלת בפרופיל, בנתונים ובעמודי אזור.",
  keywords:
    "ניהול גוגל ביזנס לעסקים, קידום בגוגל מפות, קידום אתרים לוקאלי, Top Webstak",
  alternates: {
    canonical: absoluteUrl("/services/local-seo"),
  },
  openGraph: {
    title: "קידום אתרים לוקאלי וגוגל ביזנס | Top Webstak",
    description:
      "ניהול גוגל ביזנס לעסקים, קידום בגוגל מפות וקידום אתרים לוקאלי. Top Webstak מטפלת בפרופיל, בנתונים ובעמודי אזור.",
    url: absoluteUrl("/services/local-seo"),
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
