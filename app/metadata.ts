import type { Metadata } from 'next';

const HOME_TITLE =
  'Top Webstak (טופ ווב סטאק) – בניית וקידום אתרים בפרדס חנה-כרכור | עדי פון';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: 'בניית אתרים, קידום בגוגל (SEO), קמפיינים ממומנים וקידום במנועי AI לעסקים. סוכנות דיגיטל מפרדס חנה. ייעוץ חינם: 050-9159951.',
  keywords: 'פיתוח אתרים, בניית אתרים, קידום אתרים, SEO, בניית חנויות, אפליקציות, שיווק דיגיטלי, Top Webstak, עדי פון תקשורת',
  openGraph: {
    title: HOME_TITLE,
    description: 'פתרונות דיגיטליים מקצועיים לעסקים: פיתוח אתרים, קידום SEO, בניית חנויות אונליין, פיתוח אפליקציות ועוד.',
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstak',
    url: 'https://adi-phone.co.il',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: 'פתרונות דיגיטליים מקצועיים לעסקים: פיתוח אתרים, קידום SEO, בניית חנויות אונליין ועוד.',
  },
};
