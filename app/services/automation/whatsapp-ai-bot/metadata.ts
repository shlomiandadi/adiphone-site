import type { Metadata } from 'next';
import { absoluteUrl } from '../../../../lib/seo';

const title = 'בוט AI לוואטסאפ לעסקים | Top Webstack';
const description =
  'בוט AI לוואטסאפ: מענה 24/7, קליטת לידים, שאלות נפוצות מנתוני העסק והעברה לנציג. צ׳אטבוט AI ואוטומציה לוואטסאפ לעסקים בישראל. Top Webstack.';

export const metadata: Metadata = {
  title,
  description,
  keywords:
    'בוט AI לוואטסאפ, בוט וואטסאפ לעסקים, צ׳אטבוט AI לוואטסאפ, אוטומציה לוואטסאפ, Top Webstack',
  alternates: {
    canonical: absoluteUrl('/services/automation/whatsapp-ai-bot'),
  },
  openGraph: {
    title,
    description,
    url: absoluteUrl('/services/automation/whatsapp-ai-bot'),
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#03173A',
};
