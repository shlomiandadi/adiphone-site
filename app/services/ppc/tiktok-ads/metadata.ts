import type { Metadata } from 'next';
import { absoluteUrl } from '../../../../lib/seo';

export const metadata: Metadata = {
  title: "פרסום בטיקטוק לעסקים | Top Webstack",
  description:
    "פרסום בטיקטוק וקידום ממומן בטיקטוק: פורמטים קצרים, פיקסל ומדידת פניות. ערוץ נפרד מגוגל וממטא. Top Webstack.",
  keywords:
    "פרסום בטיקטוק, קידום ממומן בטיקטוק, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/ppc/tiktok-ads"),
  },
  openGraph: {
    title: "פרסום בטיקטוק לעסקים | Top Webstack",
    description:
      "פרסום בטיקטוק וקידום ממומן בטיקטוק: פורמטים קצרים, פיקסל ומדידת פניות. ערוץ נפרד מגוגל וממטא. Top Webstack.",
    url: absoluteUrl("/services/ppc/tiktok-ads"),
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
