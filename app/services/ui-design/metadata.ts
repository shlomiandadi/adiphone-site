import type { Metadata } from 'next';
import { absoluteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'עיצוב UI/UX | Top Webstack | עיצוב חווית משתמש שמניעה להמרה',
  description: 'עיצוב UI/UX הוא המדע והאמנות שמאחורי מוצר דיגיטלי מצליח. Top Webstack מתמחה בעיצוב ממשקים אינטואיטיביים וחווית משתמש שמעלה את שביעות הרצון ומגדילה המרות.',
  alternates: {
    canonical: absoluteUrl('/services/ui-design'),
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
}; 