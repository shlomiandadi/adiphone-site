import Team from '../components/Team';
import Hero3D from '../components/hero3d/Hero3D';
import { GOOGLE_RATING } from '../../lib/reviews';
import { t } from '../t8/cx';
import { Band, BandHead } from '../t8/inner';

const values = [
  {
    title: 'לקוח במרכז',
    tone: 'nv',
    description: 'אנחנו מאמינים שהצלחת הלקוח היא המפתח להצלחה שלנו. כל החלטה שאנחנו מקבלים מתחילה בשאלה - איך זה משרת את הלקוח?',
  },
  {
    title: 'חדשנות מתמדת',
    tone: 'bl',
    description: 'אנחנו תמיד בחזית הטכנולוגיה, מחפשים דרכים חדשות לשפר ולייעל את הפתרונות שלנו.',
  },
  {
    title: 'שותפות אמיתית',
    tone: 'wt',
    description: 'אנחנו לא רק ספקי שירות, אנחנו שותפים אמיתיים לדרך, מחויבים להצלחה המשותפת.',
  },
  {
    title: 'איכות ללא פשרות',
    tone: 'ink',
    description: 'כל פרויקט מקבל את מלוא תשומת הלב והמשאבים, עם דגש על איכות בכל פרט ופרט.',
  },
];

function AboutStage() {
  return (
    <div className={t('cube')}>
      <div className={t('wrap')} data-d="26">
        <div className={t('bx')}>
          <div className={t('f f1')}>
            <b>{GOOGLE_RATING.ratingValue}</b>
            <span>מ-{GOOGLE_RATING.reviewCount} ביקורות בגוגל</span>
          </div>
          <div className={t('f f2')}>
            <b>4</b>
            <span>ערכים</span>
          </div>
          <div className={t('f f3')}>
            <b>2</b>
            <span>עדי · שלומי</span>
          </div>
          <div className={t('f f4')}>
            <img src="/brand/logo-horizontal-light.svg" alt="" width={170} height={37} />
            <span>פרדס חנה-כרכור</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className={t('tpl abt8')}>
      <Hero3D
        theme="about"
        title="אודות Top Webstack | פרדס חנה"
        subtitle="סוכנות דיגיטל לבניית אתרים, קידום אורגני ופיתוח מערכות מותאמות לעסקים"
        align="center"
        ctas={[
          { href: '/contact', label: 'צרו קשר' },
          { href: '/portfolio', label: 'תיק עבודות', variant: 'secondary' },
        ]}
        stage={<AboutStage />}
        marquee={[...values.map((v) => v.title), 'מצוינות', 'יושרה', 'שירות']}
      />

      {/* Mission Statement */}
      <Band tone="dk">
        <BandHead kicker="החזון" title="החזון שלנו" small />
        <p className={t('lu abv8')}>אנחנו מאמינים שטכנולוגיה צריכה לשרת את האדם ולא להפך.</p>
        <div className={t('cg2 rz abp8')}>
          <p>
            המשימה שלנו היא להפוך את העולם הדיגיטלי לנגיש, יעיל ומועיל יותר עבור כולם. אנחנו מחויבים לספק פתרונות טכנולוגיים חדשניים שמשפרים את
            חיי היומיום של אנשים ועסקים, תוך שמירה על ערכי הליבה שלנו: מצוינות, יושרה ושירות.
          </p>
          <p>
            הצוות שלנו, המורכב ממומחים מובילים בתחומם, עובד ללא לאות כדי להביא את הפתרונות המתקדמים ביותר ללקוחותינו, תוך התאמה מדויקת לצרכיהם
            הייחודיים.
          </p>
        </div>
      </Band>

      {/* Values Section */}
      <Band tone="wt" sheet>
        <BandHead index={1} kicker="ערכים" title="הערכים שלנו" />
        <div className={t('sk7')}>
          {values.map((value, index) => (
            <div key={value.title} className={t('sp', value.tone)} style={{ ['--i' as string]: index }}>
              <span className={t('no')}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </Band>

      <Team />

      {/* Who's behind the business + real links (facts only) */}
      <Band tone="mi">
        <BandHead
          index={3}
          kicker="שקיפות"
          title="מי עומד מאחורי Top Webstack"
          side="Top Webstack היא סוכנות דיגיטל, הפועלת מפרדס חנה-כרכור (זמיר 95) ונותנת שירות לעסקים באזור ובפריסה ארצית מרחוק."
        />
        <div className={t('bg7')}>
          <a className={t('b')} href="tel:+972509159951">
            <span className={t('lb')}>טלפון</span>
            <b className={t('ltr')}>
              <bdi dir="ltr">050-9159951</bdi>
            </b>
            <span className={t('sb')}>חייגו או כתבו בוואטסאפ</span>
            <span className={t('go')} aria-hidden="true">
              ←
            </span>
          </a>
          <a className={t('b')} href="mailto:info@topwebstack.app" aria-label="שליחת דוא״ל אל info@topwebstack.app">
            <span className={t('lb')}>דוא&quot;ל</span>
            <b className={t('ltr em')}>info@topwebstack.app</b>
            <span className={t('sb')}>זמיר 95, פרדס חנה-כרכור</span>
            <span className={t('go')} aria-hidden="true">
              ←
            </span>
          </a>
          <a className={t('b')} href="https://www.facebook.com/profile.php?id=61578707397365" target="_blank" rel="noopener noreferrer">
            <span className={t('lb')}>פייסבוק</span>
            <b className={t('ltr')}>Facebook</b>
            <span className={t('sb')}>Top Webstack</span>
            <span className={t('go')} aria-hidden="true">
              ←
            </span>
          </a>
          <a className={t('b')} href="https://www.linkedin.com/in/shlomi-malfuf-709961221/" target="_blank" rel="noopener noreferrer">
            <span className={t('lb')}>לינקדאין</span>
            <b className={t('ltr')}>LinkedIn</b>
            <span className={t('sb')}>שלומי</span>
            <span className={t('go')} aria-hidden="true">
              ←
            </span>
          </a>
        </div>
      </Band>
    </div>
  );
}
