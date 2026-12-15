import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'אודות Top Webstack - סוכנות דיגיטל מפרדס חנה' },
  description: 'הכירו את Top Webstack - סוכנות דיגיטל מפרדס חנה המתמחה בבניית אתרים, קידום אורגני (SEO/AEO), קמפיינים ממומנים ופיתוח מערכות. החזון, הערכים והצוות שלנו.',
  keywords: 'אודותינו, מי אנחנו, צוות, חזון, ערכים, Top Webstack, סוכנות דיגיטל פרדס חנה',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'אודות Top Webstack - סוכנות דיגיטל מפרדס חנה',
    description: 'הכירו את Top Webstack - סוכנות דיגיטל מפרדס חנה המתמחה בבניית אתרים, קידום אורגני (SEO/AEO) ופיתוח מערכות.',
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
