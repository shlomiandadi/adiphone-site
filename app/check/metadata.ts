import type { Metadata } from 'next';
import { absoluteUrl } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'בדיקת אתר חינם',
  description:
    'בדיקת אתר חינם תוך 24 שעות מ-Top Webstack: מהירות ומובייל, נראות בגוגל וב-AI, וחסמי המרה ולידים. השאירו כתובת אתר וטלפון.',
  keywords:
    'בדיקת אתר חינם, בדיקת אתר, מהירות אתר, מובייל, נראות בגוגל, AI, המרות, לידים, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/check'),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'בדיקת אתר חינם | Top Webstack',
    description:
      'בדיקת אתר חינם תוך 24 שעות: מהירות ומובייל, נראות בגוגל וב-AI, וחסמי המרה ולידים.',
    url: absoluteUrl('/check'),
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
