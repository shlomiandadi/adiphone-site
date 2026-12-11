import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'קידום GEO ו-AEO – הופעה בתשובות AI | Top Webstack' },
  description:
    'קידום GEO ו-AEO לעסקים: הופעה בתשובות של ChatGPT, Perplexity ו-Google AI Overviews. בדיקת נראות AI לעסק שלכם — דברו איתנו.',
  keywords:
    'AEO, GEO, קידום AEO, מה זה AEO, קידום GEO, קידום במנועי AI, Answer Engine Optimization, Generative Engine Optimization, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/services/aeo-geo'),
  },
  openGraph: {
    title: 'קידום GEO ו-AEO – הופעה בתשובות AI | Top Webstack',
    description:
      'קידום GEO ו-AEO לעסקים: הופעה בתשובות של ChatGPT, Perplexity ו-Google AI Overviews. בדיקת נראות AI לעסק שלכם — דברו איתנו.',
    url: absoluteUrl('/services/aeo-geo'),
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
