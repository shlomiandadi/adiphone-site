import Link from 'next/link';
import { t } from '../t8/cx';
import { Metadata } from 'next';
import { createSeoAgentGenerateMetadata } from '@/seo-agent-apply';

const pageMetadata: Metadata = {
  title: 'תודה על פנייתך',
  robots: {
    index: false,
    follow: false,
  },
};

export const generateMetadata = createSeoAgentGenerateMetadata('/thank-you', pageMetadata);

export default function ThankYou() {
  return (
    <section className={t('tpl ahz legal lgh8 thx8')}>
      <div className={t('w')}>
        <div className={t('tx')}>
          <h1>תודה!</h1>
          <p className={t('fqd8')}>הפנייה התקבלה ונחזור אליך בהקדם.</p>
          <Link href="/" className={t('btn wh thb8')}>
            חזרה לעמוד הבית
          </Link>
        </div>
      </div>
    </section>
  );
} 