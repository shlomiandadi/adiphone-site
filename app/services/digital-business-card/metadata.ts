import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "כרטיס ביקור דיגיטלי לעסקים | Top Webstack",
  description:
    "כרטיס ביקור דיגיטלי לעסק: קישור אחד לפרטים, וואטסאפ, ניווט ואתר. Top Webstack בונה כרטיס ברור לנייד, בלי אפליקציה מיותרת.",
  keywords:
    "כרטיס ביקור דיגיטלי, כרטיס ביקור דיגיטלי לעסק, NFC, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/digital-business-card"),
  },
  openGraph: {
    title: "כרטיס ביקור דיגיטלי לעסקים | Top Webstack",
    description:
      "כרטיס ביקור דיגיטלי לעסק: קישור אחד לפרטים, וואטסאפ, ניווט ואתר. Top Webstack בונה כרטיס ברור לנייד, בלי אפליקציה מיותרת.",
    url: absoluteUrl("/services/digital-business-card"),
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
