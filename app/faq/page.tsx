import type { Metadata } from 'next';
import FaqAccordion from '../components/FaqAccordion';
import {
  FAQ_TOTAL,
  faqPageJsonLd,
  featuredFaqItems,
  loadFaqIndexWithDescriptions,
} from '../../lib/faq';
import { DEFAULT_OG_IMAGE } from '../../lib/seo';
import { t } from '../t8/cx';
import Hero3D from '../components/hero3d/Hero3D';
import { faqStageHtml } from '../components/hero3d/stages';
import { Band, BandHead } from '../t8/inner';
import FaqTopics from './FaqTopics';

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
      <Hero3D
        theme="faq"
        title="שאלות נפוצות"
        eyebrow={`${topics.length} נושאים`}
        stageHtml={faqStageHtml(FAQ_TOTAL)}
        ctas={[
          { href: '/contact', label: 'ייעוץ חינם' },
          { href: '#topics', label: 'לנושאים', variant: 'secondary' },
        ]}
        facts={[
          { value: String(FAQ_TOTAL), label: 'שאלות ותשובות' },
          { value: String(topics.length), label: 'נושאים' },
          { value: 'עברית', label: 'כל התשובות' },
        ]}
        marquee={topics.slice(0, 10).map((tp) => tp.titleHe)}
      >
        <p className={t('fqd8')}>
          ריכזנו כאן {FAQ_TOTAL} שאלות ותשובות על בניית אתרים, קידום בגוגל, קמפיינים ממומנים,
          בינה מלאכותית, מחירים ואמון. בחרו נושא כדי לקרוא את כל התשובות בעברית.
        </p>
        <p className={t('fql8')}>
          <a href="https://leads.adi-phone.co.il/faq">שאלות על מערכת לידים לוואטסאפ</a>
        </p>
      </Hero3D>

      <Band tone="wt" sheet id="topics">
        <div className={t('zh rz')}>
          <div className={t('ix')} aria-hidden="true">
            01
          </div>
          <div className={t('hb')}>
            <div className={t('kk')}>בחרו נושא</div>
            <p className={t('h2x')}>{topics.length} נושאים</p>
          </div>
          <div className={t('side')}>{FAQ_TOTAL} שאלות בחמש קבוצות. מצביעים על נושא ורואים כמה שאלות יש בו.</div>
        </div>
        <FaqTopics topics={topics} total={FAQ_TOTAL} />
      </Band>

      <Band tone="mi">
        <BandHead
          index={2}
          kicker="הכי נשאלות"
          title="שאלות נבחרות"
          side="כמה תשובות קצרות שחוזרות הרבה. את כל השאלות לפי נושא תמצאו למעלה."
        />
        <FaqAccordion items={featured} />
      </Band>
    </div>
  );
}
