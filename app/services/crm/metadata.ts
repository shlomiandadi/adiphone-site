import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: "מערכת CRM מותאמת לעסק | Top Webstack",
  description:
    "מערכת CRM מותאמת לעסק: ניהול לידים ולקוחות לפי התהליך שלכם, לא תוכנת מדף. Top Webstack בונה מערכת ניהול לקוחות מותאמת.",
  keywords:
    "מערכת CRM מותאמת לעסק, מערכת ניהול לידים, מערכת ניהול לקוחות, Top Webstack",
  alternates: {
    canonical: absoluteUrl("/services/crm"),
  },
  openGraph: {
    title: "מערכת CRM מותאמת לעסק | Top Webstack",
    description:
      "מערכת CRM מותאמת לעסק: ניהול לידים ולקוחות לפי התהליך שלכם, לא תוכנת מדף. Top Webstack בונה מערכת ניהול לקוחות מותאמת.",
    url: absoluteUrl("/services/crm"),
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
