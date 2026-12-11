import { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack' },
  description: 'בלוג בניית וקידום אתרים של Top Webstack: מדריכים מעשיים ל-SEO, עיצוב UX/UI, שיווק דיגיטלי וטיפים מהשטח לעסקים שרוצים לצמוח בגוגל.',
  keywords: 'בלוג, בניית אתרים, קידום אתרים, SEO, עיצוב אתרים, UX/UI, דיגיטל, Top Webstack',
  authors: [{ name: 'Top Webstack Team' }],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack',
    description: 'בלוג בניית וקידום אתרים של Top Webstack: מדריכים מעשיים ל-SEO, עיצוב UX/UI, שיווק דיגיטלי וטיפים מהשטח לעסקים שרוצים לצמוח בגוגל.',
    type: 'website',
    url: 'https://topwebstack.co.il/blog',
    images: [
      {
        url: 'https://res.cloudinary.com/dooxg35gj/image/upload/v1753685361/build_website_es36dq.png',
        width: 1200,
        height: 630,
        alt: 'בלוג Top Webstack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'בלוג בניית וקידום אתרים – מדריכים וטיפים | Top Webstack',
    description: 'בלוג בניית וקידום אתרים של Top Webstack: מדריכים מעשיים ל-SEO, עיצוב UX/UI, שיווק דיגיטלי וטיפים מהשטח לעסקים שרוצים לצמוח בגוגל.',
    images: ['https://res.cloudinary.com/dooxg35gj/image/upload/v1753685361/build_website_es36dq.png'],
  },
}; 