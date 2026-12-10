import type { Metadata } from 'next';
import { absoluteUrl } from '../../../../lib/seo';

export const metadata: Metadata = {
  title: "פרסום בפייסבוק ובאינסטגרם | Top Webstack",
  description:
    "פרסום בפייסבוק, פרסום באינסטגרם וניהול קמפיין בפייסבוק: קהלים, קריאייטיב ומעקב המרות. החשבון נשאר אצלכם. Top Webstack.",
  keywords:
    "פרסום בפייסבוק, פרסום באינסטגרם, ניהול קמפיין בפייסבוק, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/ppc/meta-ads"),
  },
  openGraph: {
    title: "פרסום בפייסבוק ובאינסטגרם | Top Webstack",
    description:
      "פרסום בפייסבוק, פרסום באינסטגרם וניהול קמפיין בפייסבוק: קהלים, קריאייטיב ומעקב המרות. החשבון נשאר אצלכם. Top Webstack.",
    url: absoluteUrl("/services/ppc/meta-ads"),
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
