import type { Metadata } from 'next';
import Link from 'next/link';
import FaqAccordion from '../components/FaqAccordion';
import {
  FAQ_TOTAL,
  faqPageJsonLd,
  featuredFaqItems,
  loadFaqIndexWithDescriptions,
} from '../../lib/faq';
import { DEFAULT_OG_IMAGE } from '../../lib/seo';
import { t } from '../t8/cx';

export const dynamic = 'force-static';
export const revalidate = false;

const FAQ_HUB_META_DESCRIPTION =
  `תשובות בעברית: כמה עולה אתר תדמית, מה זה SEO, ומה זה AEO במנועי AI. ${FAQ_TOTAL} שאלות על בניית אתרים, מחירים, אחסון, אמון ויצירת קשר.`;

export const metadata: Metadata = {
  title: 'שאלות נפוצות על בניית אתרים, SEO וקידום דיגיטלי',
  description: FAQ_HUB_META_DESCRIPTION,
  alternates: {
    canonical: 'https://topwebstack.co.il/faq',
  },
  openGraph: {
    title: 'שאלות נפוצות | Top Webstack',
    description: FAQ_HUB_META_DESCRIPTION,
    url: 'https://topwebstack.co.il/faq',
    type: 'website',
    locale: 'he_IL',
    siteName: 'Top Webstack',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    description: FAQ_HUB_META_DESCRIPTION,
  },
};

export default function FaqIndexPage() {
  const topics = loadFaqIndexWithDescriptions();
  const featured = featuredFaqItems();
  const schema = faqPageJsonLd(featured);

  return (
    <div className={t('tpl')}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className={t('ahz legal lgh8')}>
        <div className={t('w')}>
          <div className={t('tx')}>
            <h1>שאלות נפוצות</h1>
            <p className={t('fqd8')}>
              ריכזנו כאן {FAQ_TOTAL} שאלות ותשובות על בניית אתרים, קידום בגוגל, קמפיינים ממומנים,
              בינה מלאכותית, מחירים ואמון. בחרו נושא כדי לקרוא את כל התשובות בעברית.
            </p>
            <p className={t('fql8')}>
              <a href="https://leads.adi-phone.co.il/faq">שאלות על מערכת לידים לוואטסאפ</a>
            </p>
          </div>
        </div>
      </section>

      <section className={t('zs wt sheet')} aria-label="שאלות נבחרות">
        <div className={t('w')}>
          <div className={t('fqh8')}>
            <h2>שאלות נבחרות</h2>
            <p>כמה תשובות קצרות שחוזרות הרבה. את כל השאלות לפי נושא תמצאו בכרטיסים למטה.</p>
          </div>
          <FaqAccordion items={featured} />
        </div>
      </section>

      <section className={t('zs mi')} aria-label="נושאי שאלות נפוצות">
        <div className={t('w')}>
          <div className={t('g8 g8-3 fqt8')}>
            {topics.map((topic) => (
              <Link key={topic.topic} href={`/faq/${topic.topic}`} className={t('c6 fqc8')}>
                <h2>{topic.titleHe}</h2>
                <p>{topic.descriptionHe}</p>
                <span className={t('fqn8')}>{topic.count} שאלות</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
