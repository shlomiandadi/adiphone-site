import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "אוטומציה לעסקים ובוט וואטסאפ | Top Webstack",
  description:
    "אוטומציה לעסקים החל מ-999 ₪: בוט וואטסאפ, צ׳אט בוט וחיבור תהליכים חוזרים בין טפסים, וואטסאפ וגיליונות. Top Webstack.",
  keywords:
    "אוטומציה לעסקים, אוטומציה עסקית, בוט וואטסאפ, צ׳אט בוט, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/automation"),
  },
  openGraph: {
    title: "אוטומציה לעסקים ובוט וואטסאפ | Top Webstack",
    description:
      "אוטומציה לעסקים החל מ-999 ₪: בוט וואטסאפ, צ׳אט בוט וחיבור תהליכים חוזרים בין טפסים, וואטסאפ וגיליונות. Top Webstack.",
    url: absoluteUrl("/services/automation"),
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
