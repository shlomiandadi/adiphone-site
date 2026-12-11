import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'פיתוח תוכנה ומערכות Web בהתאמה אישית | Top Webstack' },
  description:
    'פיתוח תוכנה בהתאמה אישית לעסקים: מערכות Web, ממשקי ניהול ואינטגרציות שחוסכים זמן. ספרו לנו על הצורך ונבנה פתרון שמתאים בדיוק לכם.',
  alternates: {
    canonical: absoluteUrl('/services/software-development'),
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
}; 