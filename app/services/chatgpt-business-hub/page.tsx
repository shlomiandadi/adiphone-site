import Link from 'next/link';
import {
  FaCalendarCheck,
  FaChartLine,
  FaCheck,
  FaClipboardCheck,
  FaComments,
  FaHeadset,
  FaIdCard,
  FaRobot,
  FaShieldAlt,
  FaStore,
  FaUserCheck,
  FaWhatsapp,
} from 'react-icons/fa';
import { isolateLatinPhrases } from '../../../lib/bidi';
import { ORGANIZATION_ID } from '../../../lib/local-business-schema';
import { getSiteUrl } from '../../../lib/seo';
import Hero3D from '../../components/hero3d/Hero3D';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import ChatGptBusinessHubFaq from './ChatGptBusinessHubFaq';
import { FAQ } from './content';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';
const WHATSAPP_HREF =
  'https://wa.me/972509159951?text=%D7%90%D7%A0%D7%99%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%20%D7%91%D7%A9%D7%99%D7%A8%D7%95%D7%AA%20ChatGPT%20Business%20Hub';

const WHAT_WE_DO = [
  {
    title: 'בדיקת זכאות והכנה',
    description:
      'בודקים אם העסק יכול לתבוע פרופיל היום, מה חסר באתר, ואיזו שיטת אימות הכי מתאימה (דומיין, מייל עסקי, טלפון או Shopify).',
    icon: FaClipboardCheck,
  },
  {
    title: 'תביעת הפרופיל ואימות טכני',
    description:
      'מלווים את פתיחת ה-Business Hub, מחפשים את הרישום או מוסיפים עסק אונליין כשאפשר, ומטפלים באימות — כולל רשומת DNS באתר אם צריך.',
    icon: FaShieldAlt,
  },
  {
    title: 'ליווי באימות הזהות',
    description:
      'OpenAI דורשת אימות זהות ב-Persona מול בעל העסק או מורשה חתימה. את השלב הזה חייב לבצע אדם מוסמך מצד הלקוח; אנחנו מכינים אותו מראש.',
    icon: FaUserCheck,
  },
  {
    title: 'בניית הפרופיל',
    description:
      'כותבים ומתאימים תיאור, קטגוריה, מדיניות ונכסים גרפיים כך שיתאימו לאתר ולשפה של הלקוחות. וי כחול בפרופיל מופיע רק אחרי אישור Persona — לא אחרי תביעה בלבד.',
    icon: FaIdCard,
  },
  {
    title: 'פיד מוצרים, אם זמין',
    description:
      'חיבור Shopify או הכנת פיד לפי המפרט, בלי הבטחה ש-ChatGPT ימליץ על המוצרים.',
    icon: FaStore,
  },
  {
    title: 'Insights וגישת סוכנות',
    description:
      'מחברים גישה מסודרת לצוות שלנו, ועוקבים אחרי אזכורים, קליקים ונושאי גילוי בחלון של 28 ימים.',
    icon: FaChartLine,
  },
];

const SETUP_STEPS = [
  {
    title: 'אפיון ותכנון',
    description:
      'שיחת היכרות קצרה: מה העסק מוכר, מאיפה מגיעים לידים, ואיך עונים היום באתר, בוואטסאפ ובטלפון. בודקים אם אפשר לתבוע פרופיל ב-Business Hub עכשיו, ומה ChatGPT כבר אומר על הקטגוריה. ממפים חיבורים נדרשים — דומיין, טופס, CRM או וואטסאפ — בלי להרחיב מעבר למה שצריך להשקה.',
  },
  {
    title: 'חיבור ואימות',
    description:
      'פותחים את ה-Business Hub, מאמתים בעלות (כולל רשומת DNS אם צריך) ומלווים את בעל העסק באימות זהות ב-Persona. מחברים את הכתובת של האתר הקיים, ומוודאים שדפי יצירת קשר ומדיניות נגישים. אם סוכם פיד מוצרים, Shopify או העברת ליד לוואטסאפ — מגדירים את זה בשלב הזה.',
  },
  {
    title: 'בניית הפרופיל והתהליך',
    description:
      'כותבים תיאור, קטגוריה ומדיניות בעברית שמתאימים לאתר ולשפה של הלקוחות. מגדירים גישת צוות ל-Insights. אם נדרש תהליך מענה — תסריט קצר לליד, לשירות או לקביעת פגישה — מנסחים אותו מול התהליך האמיתי של העסק, לא כתבנית כללית.',
  },
  {
    title: 'בדיקות לפני עלייה',
    description:
      'בודקים שהאימות עבר, שהקישורים בפרופיל מגיעים לדף הנכון, ושטופס או וואטסאפ עובדים בנייד. עוברים על תרחישים בעברית: פנייה חדשה, שאלה על שעות, בקשת פגישה. מתקנים ניסוח או חיבור לפני שמעבירים לכם את הגישה.',
  },
  {
    title: 'השקה וליווי',
    description:
      'מוסרים את הפרופיל ואת הרשאות הצוות, מסבירים מה רואים ב-Insights ומה לא, ומתעדים מה לעדכן כשהעסק משתנה. ניהול שוטף הוא אופציונלי: מעקב, עדכוני פרטים ודוח תקופתי. בלי ניהול — הפרופיל והגישה נשארים אצלכם.',
  },
];

const USE_CASES = [
  {
    title: 'מענה ללידים',
    description:
      'ליד מהאתר או משיחה ב-ChatGPT צריך להגיע מהר לטופס, לוואטסאפ או למייל העסקי. מגדירים לאן הפנייה נופלת ומה נשלח חזרה ללקוח — בלי להבטיח ש-ChatGPT יביא יותר פניות רק בגלל הפרופיל.',
    icon: FaComments,
  },
  {
    title: 'שירות לקוחות',
    description:
      'שאלות חוזרות על שעות, משלוח, החזרה או היקף שירות מקבלות ניסוח אחיד בפרופיל ובדפי האתר. כך מי ששואל ב-ChatGPT או באתר מקבל את אותם פרטים שהעסק אישר, לא ניחוש ממקור ישן.',
    icon: FaHeadset,
  },
  {
    title: 'קביעת תורים ופגישות',
    description:
      'קליניקה, משרד או יועץ יכולים לחבר קישור לקביעת תור, טופס או וואטסאפ עם שעות קבלה. הפרופיל מפנה לאותו מסלול שכבר עובד אצלכם — לא יומן חדש שחייבים לאמץ.',
    icon: FaCalendarCheck,
  },
  {
    title: 'חיבור לאתר, ל-CRM ולוואטסאפ',
    description:
      'מאמתים את הדומיין, מקשרים לדפי שירות קיימים, ומעבירים ליד לוואטסאפ או למערכת שכבר בשימוש כשזה חלק מההיקף. לא מחליפים CRM בלי צורך, ולא בונים אתר מחדש רק כדי לתבוע את הפרופיל.',
    icon: FaWhatsapp,
  },
];

export default function ChatGptBusinessHubPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/chatgpt-business-hub`;
  const organizationId = ORGANIZATION_ID;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'ChatGPT Business Hub setup and management',
    name: 'הקמה וניהול פרופיל עסקי ב-ChatGPT Business Hub',
    url: pageUrl,
    description:
      'תביעה, אימות והקמת פרופיל עסקי ב-ChatGPT Business Hub, עדכון פרטים ומעקב אחרי אזכורים וקליקים לאתר.',
    provider: { '@id': organizationId },
    areaServed: 'IL',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="t8-tpl t8-cvp8" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero3D
        theme="aeo-geo"
        title="הקמה וניהול של העסק שלכם ב-ChatGPT"
        subtitle={isolateLatinPhrases(
          'תביעת הפרופיל ב-ChatGPT Business Hub, אימות, עדכון פרטים ומעקב אחרי אזכורים וקליקים לאתר — לעסקים בישראל עם אתר.'
        )}
        align="center"
        ctas={[
          { href: '/contact', label: 'שיחת ייעוץ של 15 דקות' },
          {
            href: WHATSAPP_HREF,
            label: `וואטסאפ: ${PHONE_DISPLAY}`,
            variant: 'secondary',
            external: true,
          },
        ]}
      >
        <p className="t8-sm8 t8-ctr8">
          {isolateLatinPhrases(
            'השירות בבטא אצל OpenAI, והזכאות תלויה בסוג העסק ובאישור שלהם. תביעת פרופיל לא מבטיחה ש-ChatGPT ימליץ עליכם יותר.'
          )}
        </p>
      </Hero3D>

      <section className="t8-zs t8-wt t8-cv8 t8-sheet">
        <div className="t8-w t8-nar8">
          <p className="t8-p8">
            ChatGPT כבר מדבר על עסקים, מפנה לאתרים ומשווה בין מותגים. עד לאחרונה כמעט לא הייתה דרך לנהל
            את מה שמופיע שם. OpenAI פתחה בבטא את Business Hub — הלוח שבו תובעים את הפרופיל, מעדכנים
            פרטים ורואים נתוני Insights על אזכורים וקליקים.
          </p>
          <p className="t8-p8">
            לעסק ישראלי זה אומר דבר מעשי: אפשר לאמת בעלות, לכתוב תיאור בעברית, לקשר לאתר הקיים ולראות
            סיכומי אזכורים — בלי מנוי צוות ובלי חשבון מודעות. זה לא מחליף אתר ברור, טופס פנייה או מענה
            בוואטסאפ. זה שכבה שמנהלת איך העסק מוצג בתוך ChatGPT, לצד הערוצים שכבר עובדים אצלכם.
          </p>
          <p className="t8-p8">
            ב-Top Webstack, אנחנו מלווים את ההקמה ואת הניהול השוטף — כולל אימות,
            כתיבת הפרופיל, בדיקות בעברית וחיבור ל
            <Link href="/services/aeo-geo">
              אופטימיזציה של האתר לתשובות AI
            </Link>
            . השירות מיועד לעסק עם אתר, לא למי שמחפש קיצור דרך בלי נוכחות דיגיטלית.
          </p>
          <p className="t8-sm8 t8-mt8">Top Webstack אינה קשורה ל-OpenAI.</p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <div className="t8-callout8">
            <h2 className="t8-h8">
              מה זה {isolateLatinPhrases('ChatGPT Business Hub')}?
            </h2>
            <p className="t8-p8">
              Business Hub הוא לוח הניהול של התוכנית &quot;עסקים ב-ChatGPT&quot; (Businesses in ChatGPT),
              שהושקה בבטא ב-10 בנובמבר 2026. אחרי אימות בעלות ואימות זהות ב-Persona, אפשר לעדכן אתר,
              תיאור, קטגוריה, לוגו ומדיניות, ולראות נתונים מצטברים על 28 הימים האחרונים: אזכורים,
              קליקים לאתר ונושאי גילוי.
            </p>
            <p className="t8-p8">
              לחנויות אפשר לחבר פיד מוצרים עם מחיר וזמינות כשהאפשרות זמינה לעסק — חיבור פיד לא מבטיח
              שהמוצרים יופיעו בהמלצות של ChatGPT.
            </p>
            <p className="t8-p8">
              <strong>זה לא מנוי ChatGPT Business.</strong> מנוי הצוות הוא מוצר בתשלום נפרד. Business Hub
              הוא כלי לניהול איך העסק מופיע מול משתמשים — בלי חובה על מנוי צוות או חשבון מודעות.
            </p>
          </div>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">למי זה מתאים עכשיו, ולמי עדיין לא</h2>
          <p className="t8-p8">
            <strong>מתאים בעיקר ל:</strong> חנויות אונליין עם אתר (כולל Shopify), עסקי שירות דיגיטליים עם
            אתר ברור, ומותגים שכבר מופיעים בתשובות ChatGPT ורוצים לנהל פרטים ומדידה.
          </p>
          <p className="t8-p8">
            <strong>כדאי לבדוק לפני שמתחילים:</strong> עסק פיזי מקומי — לפי OpenAI, חנויות רחוב ומסעדות
            יכולות כרגע לתבוע רק רשומה קיימת בארצות הברית. חנויות אונליין ועסקי שירות מקוון מחוץ לארצות
            הברית יכולים עכשיו, בהדרגה, לתבוע פרופיל ולפרסם סוכן AI בתוך ChatGPT — בכפוף לזכאות ולאישור של
            OpenAI. תמיכה רשמית בעברית בתוך ChatGPT לא אושרה.
          </p>
          <p className="t8-p8">
            אנחנו בודקים זכאות מול החשבון והמדיניות העדכנית של OpenAI לפני תביעה. לא כל בקשה מאושרת.
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">מה אנחנו עושים</h2>
          <div className="t8-g8 t8-g8-3">
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <item.icon className="t8-ico8" aria-hidden />
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <p className="t8-ctr8 t8-mt8">
            משלבים עם{' '}
            <Link href="/services/aeo-geo">
              אופטימיזציה של האתר לתשובות AI
            </Link>
            ,{' '}
            <Link href="/services/seo">
              קידום אורגני
            </Link>
            ,{' '}
            <Link href="/services/ecommerce">
              בניית חנות מוכנה לקניות של סוכני AI
            </Link>{' '}
            ו
            <Link href="/services/web-development">
              בניית אתרים
            </Link>{' '}
            לפי הצורך.
          </p>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">שלבי הקמה</h2>
          <p className="t8-p8 t8-ctr8">
            כך Top Webstack מתכננים, מחברים, בודקים ומשיקים פרופיל ב-ChatGPT Business Hub ותהליך עבודה
            מתאים לעסק בישראל. כל שלב תלוי בזכאות ובאישור של OpenAI; לא מתחילים תביעה לפני בדיקה.
          </p>
          <ol className="t8-stk8 t8-nar8">
            {SETUP_STEPS.map((step, index) => (
              <li key={step.title} className="t8-c6 t8-c8 t8-row8">
                <div className="t8-sn8">
                  {index + 1}
                </div>
                <div>
                  <h3 className="t8-h38">{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">למי זה מתאים ומה מקבלים בפועל</h2>
          <p className="t8-p8 t8-ctr8">
            מתאים בעיקר לעסק עם אתר שרוצה לנהל איך הוא מופיע ב-ChatGPT, ולחבר את הפנייה חזרה לתהליך
            שכבר קיים. לא מתאים כתחליף לאתר, ולא מבטיח המלצות או מכירות. ארבע הדוגמאות למטה הן שימושים
            נפוצים — ההיקף המדויק נקבע באפיון.
          </p>
          <div className="t8-g8 t8-g8-2">
            {USE_CASES.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <item.icon className="t8-ico8" aria-hidden />
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">מחירים</h2>
          <p className="t8-p8 t8-ctr8">
            מחירי פתיחה. אחרי בדיקת זכאות ושיחת אפיון קצרה תקבלו הצעה מדויקת להיקף שלכם.
          </p>
          <div className="t8-g8 t8-g8-3">
            <article className="t8-c6 t8-c8">
              <h3 className="t8-h38">הקמת פרופיל (חד-פעמי)</h3>
              <p className="t8-pp8 t8-b8">
                החל מ-799 ₪
              </p>
              <p>
                תביעה, אימות, בניית פרופיל, חיבור פיד אם זמין והגדרת גישה ל-Insights.
              </p>
              <ul className="t8-ul8 t8-plain8">
                {['בדיקת זכאות וליווי אימות Persona', 'כתיבה ועדכון פרטי הפרופיל'].map((line) => (
                  <li key={line} className="t8-li8">
                    <FaCheck className="t8-ico8" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="t8-c6 t8-c8">
              <h3 className="t8-h38">ניהול שוטף</h3>
              <p className="t8-pp8 t8-b8">
                149 ₪ לחודש
              </p>
              <p>מעקב Insights, עדכוני פרטים בפרופיל ודוח תקופתי.</p>
              <ul className="t8-ul8 t8-plain8">
                {['אופציונלי — לא חובה עם ההקמה', 'ניתן לשלב עם קידום במנועי AI'].map((line) => (
                  <li key={line} className="t8-li8">
                    <FaCheck className="t8-ico8" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="t8-c6 t8-c8">
              <div className="t8-li8">
                <FaRobot className="t8-ico8" aria-hidden />
                <h3 className="t8-h38">הקמת סוכן ChatGPT לחנות אונליין</h3>
              </div>
              <p>
                לחנויות אונליין ולעסקי שירות מקוון זכאים. אחרי בדיקת זכאות ושיחת אפיון קצרה תקבלו הצעה
                מדויקת להיקף שלכם. בלי הבטחת המלצות או מכירות.
              </p>
              <ul className="t8-ul8 t8-plain8">
                {[
                  'תביעת פרופיל העסק ב-Business Hub',
                  'פיד מוצרים עם מחירים ומלאי',
                  'הגדרת הסוכן בתוך ChatGPT',
                  'מעקב Insights',
                ].map((line) => (
                  <li key={line} className="t8-li8">
                    <FaCheck className="t8-ico8" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="t8-acts8">
                <Link href="/contact"
                  className="t8-btn t8-nv"
                >
                  שיחת ייעוץ של 15 דקות
                </Link>
                <a href={WHATSAPP_HREF}
                  className="t8-btn t8-ol"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  וואטסאפ: {PHONE_DISPLAY}
                </a>
              </div>
            </article>
          </div>
          <p className="t8-ctr8 t8-mt8">
            פירוט נוסף ב
            <Link href="/pricing">
              מחירון
            </Link>
            . מודעות ב-ChatGPT — מוצר נפרד; ראו{' '}
            <Link href="/services/chatgpt-ads">
              פרסום ממומן ב-ChatGPT
            </Link>
            .
          </p>
        </div>
      </section>

      <ChatGptBusinessHubFaq />

      <ServiceCtaBanner serviceKey="chatgpt-business-hub" />
    </div>
  );
}
