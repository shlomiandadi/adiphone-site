import type { Metadata } from 'next';
import { absoluteUrl } from '../../../../lib/seo';

export const metadata: Metadata = {
  title: "פרסום בטיקטוק וקידום ממומן בטיקטוק | Top Webstak",
  description:
    "פרסום בטיקטוק וקידום ממומן בטיקטוק: פורמטים קצרים, פיקסל ומדידת פניות. ערוץ נפרד מגוגל וממטא. Top Webstak.",
  keywords:
    "פרסום בטיקטוק, קידום ממומן בטיקטוק, Top Webstak",
  alternates: {
    canonical: absoluteUrl("/services/ppc/tiktok-ads"),
  },
  openGraph: {
    title: "פרסום בטיקטוק וקידום ממומן בטיקטוק | Top Webstak",
    description:
      "פרסום בטיקטוק וקידום ממומן בטיקטוק: פורמטים קצרים, פיקסל ומדידת פניות. ערוץ נפרד מגוגל וממטא. Top Webstak.",
    url: absoluteUrl("/services/ppc/tiktok-ads"),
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
