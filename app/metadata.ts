import type { Metadata } from 'next';

const HOME_TITLE =
  'Top Webstak (טופ ווב סטאק) – בניית וקידום אתרים בפרדס חנה-כרכור | עדי פון';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: 'בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI לעסקים. סוכנות דיגיטל מפרדס חנה. ייעוץ חינם: 050-9159951.',
  keywords: 'פיתוח אתרים, בניית אתרים, קידום אתרים, SEO, בניית חנויות, אפליקציות, שיווק דיגיטלי, Top Webstak, עדי פון תקשורת',
  openGraph: {
    title: HOME_TITLE,
    description: 'בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI לעסקים. סוכנות דיגיטל מפרדס חנה. ייעוץ חינם: 050-9159951.',
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstak',
    url: 'https://adi-phone.co.il',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Top Webstak – בניית וקידום אתרים, מבית עדי פון תקשורת',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: 'פתרונות דיגיטליים מקצועיים לעסקים: פיתוח אתרים, קידום SEO, בניית חנויות אונליין ועוד.',
  },
};
