import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'שירותי בניית וקידום אתרים לעסקים | Top Webstack' },
  description: 'שירותי בניית וקידום אתרים לעסקים: פיתוח אתרים, SEO, חנויות אונליין, אפליקציות, עיצוב UI/UX וקמפיינים ממומנים בליווי Top Webstack.',
  keywords: 'שירותים, פיתוח אתרים, קידום אתרים, SEO, בניית חנויות, אפליקציות, עיצוב, שיווק דיגיטלי, Top Webstack',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'שירותי בניית וקידום אתרים לעסקים | Top Webstack',
    description: 'גלו את כל השירותים הדיגיטליים שלנו: פיתוח אתרים, קידום SEO, בניית חנויות אונליין, פיתוח אפליקציות ועוד.',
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
