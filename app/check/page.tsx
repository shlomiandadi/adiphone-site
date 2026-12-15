import WebsiteCheckForm from '../components/WebsiteCheckForm';
import { t } from '../t8/cx';
import Hero3D from '../components/hero3d/Hero3D';
import { checkStageHtml } from '../components/hero3d/stages';
import { isolateLatinPhrases } from '../../lib/bidi';
import { PHONE_DISPLAY } from '../../lib/pricing';
import { WHATSAPP_BASE } from '../../lib/whatsapp';

const CHECKS = [
  {
    title: 'מהירות ומובייל',
    text: 'האם האתר נטען מהר מספיק בטלפון, והאם אפשר לפעול בו ביד אחת.',
  },
  {
    title: 'נראות בגוגל וב-AI',
    text: 'האם העסק ברור למנועי חיפוש ולמנועי AI — או שהאתר נעלם בתשובות.',
  },
  {
    title: 'חסמי המרה ולידים',
    text: 'מה עוצר פנייה: כפתור, טופס, וואטסאפ, או מסר שלא ברור מה לעשות.',
  },
];

export default function WebsiteCheckPage() {
  return (
    <div className={t('tpl chp8')} dir="rtl" lang="he">
      <Hero3D
        theme="check"
        eyebrow="Top Webstack · בדיקת אתר חינם"
        title="בדיקת אתר חינם תוך 24 שעות — 3 תקלות שמונעות ממך לידים"
        stageHtml={checkStageHtml}
      />

      <section className={t('zs wt sheet')}>
        <div className={t('w chg8')}>
          {CHECKS.map((item) => (
            <article key={item.title} className={t('c6 chc8')}>
              <h2>{isolateLatinPhrases(item.title)}</h2>
              <p>{isolateLatinPhrases(item.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="check-form" className={t('zs mi lfs8')}>
        <div className={t('w lfw8')}>
          <h2>השאירו פרטים לבדיקה</h2>
          <p className={t('sub8')}>
            שני שדות בלבד. נחזור אליכם עם הבדיקה — בלי התחייבות.
          </p>
          <div className={t('form')}>
          <WebsiteCheckForm />

          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="true"
            data-cta-location="hero"
            className={t('chw8')}
          >
            וואטסאפ עכשיו · {PHONE_DISPLAY}
          </a>
          </div>
        </div>
      </section>
    </div>
  );
}
