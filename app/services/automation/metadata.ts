import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "אוטומציה לעסקים ובוט וואטסאפ | Top Webstak",
  description:
    "אוטומציה לעסקים, אוטומציה עסקית, בוט וואטסאפ וצ׳אט בוט לתהליכים חוזרים. סוכני AI נשארים בעמוד פתרונות AI. Top Webstak.",
  keywords:
    "אוטומציה לעסקים, אוטומציה עסקית, בוט וואטסאפ, צ׳אט בוט, Top Webstak",
  alternates: {
    canonical: absoluteUrl("/services/automation"),
  },
  openGraph: {
    title: "אוטומציה לעסקים ובוט וואטסאפ | Top Webstak",
    description:
      "אוטומציה לעסקים, אוטומציה עסקית, בוט וואטסאפ וצ׳אט בוט לתהליכים חוזרים. סוכני AI נשארים בעמוד פתרונות AI. Top Webstak.",
    url: absoluteUrl("/services/automation"),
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
