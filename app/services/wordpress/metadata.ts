import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'פיתוח אתרי וורדפרס | Top Webstack | מומחים לבניית אתרי WordPress',
  description:
    'מחפשים מומחי וורדפרס? Top Webstack מתמחה בבניית אתרי וורדפרס מותאמים אישית, מהירים ומאובטחים. פתרון גמיש וחזק לאתרי תדמית, בלוגים וחנויות.',
  alternates: {
    canonical: absoluteUrl('/services/wordpress'),
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
