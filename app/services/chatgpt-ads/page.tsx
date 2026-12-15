import Link from 'next/link';
import {
  FaBullhorn,
  FaChartBar,
  FaCheck,
  FaClipboardCheck,
  FaCog,
  FaPen,
  FaShieldAlt,
} from 'react-icons/fa';
import { chatgptAdsHeroTitle, isolateLatinPhrases } from '../../../lib/bidi';
import { ORGANIZATION_ID } from '../../../lib/local-business-schema';
import { getSiteUrl } from '../../../lib/seo';
import Hero3D from '../../components/hero3d/Hero3D';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import ChatGptAdsFaq from './ChatGptAdsFaq';
import { FAQ } from './content';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';
const WHATSAPP_HREF =
  'https://wa.me/972509159951?text=%D7%90%D7%A0%D7%99%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%20%D7%91%D7%A9%D7%99%D7%A8%D7%95%D7%AA%20%D7%A4%D7%A8%D7%A1%D7%95%D7%9D%20%D7%91-ChatGPT';

const WHAT_WE_DO = [
  {
    title: 'בדיקת זכאות ומדיניות',
    description:
      'בודקים לפני הקמה אם הקטגוריה והעסק מתאימים למדיניות OpenAI — כולל מגבלות מחוץ לארה״ב לפיננסים, בריאות ומשפט.',
    icon: FaClipboardCheck,
  },
  {
    title: 'הקמת חשבון Ads Manager',
    description:
      'פתיחת חשבון מפרסם על שם העסק, אימות, לוגו ומותג, הגדרת ILS ואזור זמן — לפני שהשדות ננעלים.',
    icon: FaShieldAlt,
  },
  {
    title: 'מדידה ו-UTM',
    description:
      'חיבור מדידת המרות, פרמטרי UTM לדפי נחיתה, ווידוא שהעמודים נגישים לסורקי המודעות של OpenAI.',
    icon: FaChartBar,
  },
  {
    title: 'מודעות ורמזי הקשר',
    description:
      'כתיבת כותרות ותיאורים, בחירת קריאייטיב, והגדרת רמזי הקשר (Context hints) — לא מילות מפתח בהתאמה מדויקת.',
    icon: FaPen,
  },
  {
    title: 'השקה ואופטימיזציה',
    description:
      'העלאת קמפיינים, מעקב אחרי חשיפות וקליקים, וכיוונון תקציב והצעות מחיר לפי נתונים — בלי להגדיל תקציב בלי בסיס.',
    icon: FaCog,
  },
  {
    title: 'דיווח שקוף',
    description:
      'דוחות תקופתיים עם הוצאה, ביצועים והמלצות. החשבון וההיסטוריה נשארים בבעלות העסק.',
    icon: FaBullhorn,
  },
];

const SPONSORED_AGENT_STEPS = [
  { title: 'בניית הסוכן מתוכן האתר', icon: FaClipboardCheck },
  { title: 'בדיקה וכיוונון תשובות', icon: FaCog },
  { title: 'חיבור לקמפיין המרות', icon: FaBullhorn },
  { title: 'מדידת לידים והמרות', icon: FaChartBar },
] as const;

const PROCESS = [
  {
    title: 'אפיון וזכאות',
    description: 'שיחת היכרות, בדיקת קטגוריה ומטרות, והחלטה אם ChatGPT Ads מתאים לצד הערוצים האחרים.',
  },
  {
    title: 'הקמת חשבון ומדידה',
    description: 'פתיחת חשבון על שם העסק, חיוב, הרשאות צוות, וחיבור מדידת המרות לפני מדיה.',
  },
  {
    title: 'השקת קמפיין',
    description: 'בניית מבנה קמפיין, רמזי הקשר, מודעות וקריאייטיב — ואישור לפני עלייה לאוויר.',
  },
  {
    title: 'אופטימיזציה',
    description: 'ניתוח נתונים, שיפור ביצועים, והתאמת מסרים — בתקציב שמוסכם מראש.',
  },
];

const SETUP_PRICE = 799;

const MANAGEMENT_PACKAGES = [
  {
    id: 'starter',
    name: 'בסיס',
    price: 599,
    summary: 'לעסק עם קמפיין ממוקד ותקציב מדיה צנוע.',
    includes: [
      'קמפיין פעיל אחד',
      'עד שתי קבוצות מודעות',
      'אופטימיזציה חודשית',
      'דוח חודשי מסכם',
    ],
  },
  {
    id: 'standard',
    name: 'סטנדרט',
    price: 899,
    summary: 'לעסק שרוצה כיסוי רחב יותר בקמפיין אחד או שניים.',
    includes: [
      'עד שני קמפיינים פעילים',
      'עד שלוש קבוצות מודעות',
      'אופטימיזציה דו-שבועית',
      'דוח חודשי + המלצות לקריאייטיב',
    ],
  },
  {
    id: 'growth',
    name: 'צמיחה',
    price: 1299,
    summary: 'לעסק עם מספר מוצרים או קהלים שדורשים מעקב צמוד.',
    includes: [
      'עד שלושה קמפיינים פעילים',
      'וריאציות קריאייטיב נוספות',
      'אופטימיזציה שבועית',
      'מעקב המרות ודוח מפורט',
    ],
  },
  {
    id: 'premium',
    name: 'פרימיום',
    price: 1699,
    summary: 'להיקפים גדולים יותר ולשילוב עם ערוצים נוספים.',
    includes: [
      'מספר קמפיינים מורחב (לפי אפיון)',
      'בדיקות A/B לקריאייטיב',
      'אופטימיזציה שבועית מעמיקה',
      'דוח משולב מול גוגל/מטא כשמנהלים גם PPC',
    ],
  },
] as const;

export default function ChatGptAdsPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/chatgpt-ads`;
  const organizationId = ORGANIZATION_ID;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'ChatGPT Ads management',
    name: 'פרסום ממומן ב-ChatGPT לעסקים בישראל',
    url: pageUrl,
    description:
      'הקמת חשבון ב-ChatGPT Ads Manager, מודעות, רמזי הקשר, מדידה וניהול קמפיינים לעסקים בישראל.',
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
        theme="chatgpt-ads"
        title={chatgptAdsHeroTitle()}
        subtitle={isolateLatinPhrases(
          'הקמת חשבון ב-ChatGPT Ads Manager, מודעות, מדידה וניהול קמפיינים — תקציב המדיה ל-OpenAI בנפרד מדמי הניהול.'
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
            'Top Webstack אינה קשורה ל-OpenAI. מודעה בתשלום אינה המלצה של ChatGPT ואינה משנה את התשובה האורגנית.'
          )}
        </p>
      </Hero3D>

      <section className="t8-zs t8-wt t8-cv8 t8-sheet">
        <div className="t8-w t8-nar8">
          <p className="t8-p8">
            {isolateLatinPhrases(
              'ChatGPT Ads הוא מערכת מודעות נפרדת: כרטיס מסומן שמופיע בדרך כלל מתחת לתשובת ChatGPT, לפי הקשר השיחה. זה לא תביעת פרופיל ב-'
            )}
            <Link href="/services/chatgpt-business-hub">
              ChatGPT Business Hub
            </Link>
            {isolateLatinPhrases(' ולא «קידום ב-ChatGPT» האורגני ב-')}
            <Link href="/services/aeo-geo">
              קידום במנועי AI (AEO/GEO)
            </Link>
            . שלושת השירותים משלימים זה את זה — אבל הם לא אותו מוצר.
          </p>
          <p className="t8-sm8">Top Webstack אינה קשורה ל-OpenAI.</p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8 t8-tight">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">
            מודעה בתשלום לעומת פרופיל עסקי ב-{isolateLatinPhrases('Business Hub')}
          </h2>
          <div className="t8-p8">
            <p>
              <strong>{isolateLatinPhrases('ChatGPT Ads')}:</strong> כרטיס מודעה מסומן שמופיע בדרך כלל
              מתחת לתשובת ChatGPT. משלמים ל-OpenAI על חשיפות/קליקים לפי הגדרות הקמפיין. המודעה לא
              משנה את התשובה האורגנית ולא נראית כהמלצה של ChatGPT (לפי{' '}
              <a href="https://help.openai.com/he-il/articles/20001207-ads-in-chatgpt-the-basics"
                rel="noopener noreferrer"
                target="_blank"
              >
                מרכז העזרה של OpenAI
              </a>
              ).
            </p>
            <p>
              <strong>{isolateLatinPhrases('Business Hub')}:</strong> לוח לתביעת הפרופיל הרשמי,
              עדכון פרטי העסק ומעקב אחרי אזכורים וקליקים אורגניים — בלי לשלם על מודעה מתחת לתשובה.
              השירות שלנו לפרופיל:{' '}
              <Link href="/services/chatgpt-business-hub">
                עסק ב-ChatGPT Business Hub
              </Link>
              . אפשר לשלב את שני הערוצים, אבל הם לא מחליפים זה את זה.
            </p>
          </div>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <div className="t8-callout8">
            <h2 className="t8-h8">למי מוצגות מודעות?</h2>
            <p className="t8-p8">
              לפי{' '}
              <a href="https://help.openai.com/he-il/articles/20001207-ads-in-chatgpt-the-basics"
                rel="noopener noreferrer"
                target="_blank"
              >
                מרכז העזרה של OpenAI
              </a>
              , {isolateLatinPhrases(
                'מודעות מוצגות במסלולי Free ו-Go בלבד — לא ב-Plus, Pro או תוכניות Business. אין מודעות'
              )}
              למשתמשים שזוהו כמתחת לגיל 18. המודעות מסומנות ומופרדות מהתשובה, והמפרסם מקבל מדדים
              מצטברים בלבד, בלי תוכן השיחות.
            </p>
            <p className="t8-p8">
              {isolateLatinPhrases(
                'ברשימת OpenAI ל-Ads Manager ישראל מסומנת כ-Available לשירות עצמי ('
              )}
              <a href="https://help.openai.com/en/articles/20001245-ads-manager-availability"
                rel="noopener noreferrer"
                target="_blank"
              >
                {isolateLatinPhrases('Ads Manager Availability')}
              </a>
              {isolateLatinPhrases(
                '). הישות המשפטית שמפרסמת צריכה להיות רשומה במדינה זמינה. הפריסה למשתמשים בישראל עשויה להיות הדרגתית — אין להבטיח שכל משתמש רואה מודעות בכל רגע, ואין להבטיח חשיפה מלאה.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">למי זה מתאים — ולמי לא</h2>
          <p className="t8-p8">
            <strong>מתאים בעיקר ל:</strong> מוצרים לצרכן, שירותים מקומיים, תיירות וחוויות, ומוצרים
            דיגיטליים והשכלה — לפי{' '}
            <a href="https://openai.com/policies/ad-policies/"
              rel="noopener noreferrer"
              target="_blank"
            >
              מדיניות המודעות של OpenAI
            </a>
            .
          </p>
          <p className="t8-p8">
            <strong>לא מתאים כרגע (מחוץ לארה״ב, לפי המדיניות):</strong> שירותים פיננסיים, רפואיים
            ומשפטיים ככלל; ובכל מקום — הימורים, פוליטיקה, היכרויות, אלכוהול וטבק. בודקים זכאות לפני
            כל התחייבות. {isolateLatinPhrases('האישור הסופי הוא של OpenAI.')}.
          </p>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">
            פורמט, מיקוד וחיוב — לפי {isolateLatinPhrases('OpenAI')}
          </h2>
          <p className="t8-p8">
            {isolateLatinPhrases(
              'פורמט מודעה סטנדרטי כולל שם מפרסם, כותרת, תיאור, דף נחיתה וקריאייטיב; ייתכנו אפשרויות נוספות (למשל תמונה בודדת או ריבוי תמונות) לפי מה שפתוח בחשבון — ראו '
            )}
            <a href="https://help.openai.com/en/articles/20001212-create-ads-for-chatgpt-ads"
              rel="noopener noreferrer"
              target="_blank"
            >
              {isolateLatinPhrases('Creating ads for ChatGPT Ads')}
            </a>
            .
          </p>
          <p className="t8-p8">
            {isolateLatinPhrases(
              'מיקוד כולל מדינות ולעיתים מיקומים מדויקים יותר, פלטפורמות אופציונליות וקהלים מותאמים כשהם זמינים. רמזי הקשר (Context hints) מתארים נושאים רלוונטיים — הם אינם מילות מפתח בהתאמה מדויקת ואינם מבטיחים הופעה בשיחה מסוימת. זמינות אפשרויות המיקוד משתנה לפי מדינה, סוג קמפיין והחשבון; אנחנו לא מבטיחים מיקוד דמוגרפי או כיסוי מלא של כל המשתמשים.'
            )}
          </p>
          <p className="t8-p8">
            {isolateLatinPhrases('חיוב המדיה הוא לאחר הצגת המודעות (פוסטפיי). יעדי קמפיין ותקציב מוגדרים לפי ')}
            <a href="https://help.openai.com/en/articles/20001210"
              rel="noopener noreferrer"
              target="_blank"
            >
              יצירת קמפיינים
            </a>{' '}
            ו
            <a href="https://help.openai.com/en/articles/20001216-billing-payment"
              rel="noopener noreferrer"
              target="_blank"
            >
              חיוב ותשלום
            </a>{' '}
            {isolateLatinPhrases('של OpenAI.')}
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
                <p>{isolateLatinPhrases(item.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">תהליך העבודה</h2>
          <div className="t8-g8 t8-g8-4">
            {PROCESS.map((step, index) => (
              <div key={step.title} className="t8-c6 t8-c8 t8-ctr8">
                <div className="t8-sn8">
                  {index + 1}
                </div>
                <h3 className="t8-h38">{step.title}</h3>
                <p className="t8-sm8">{isolateLatinPhrases(step.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">
            {isolateLatinPhrases('סוכן AI ממומן ב-ChatGPT (Sponsored Business Agents)')}
          </h2>
          <div className="t8-callout8">
            <div className="t8-p8">
              <p>
                {isolateLatinPhrases(
                  'סוכן AI ממומן הוא פורמט בקידום ממומן ב-ChatGPT: במודעה זכאית אפשר לבחור Start chat ולשאול על מוצרים או שירותים בתוך ChatGPT, או Visit site לאתר. לפי OpenAI המודעות אינן משפיעות על התשובות האורגניות. זה פרסום סוכן עסקי ב-ChatGPT — Sponsored Agents של OpenAI — שמתאים לעסק שרוצה לידים והמרות מתוך השיחה, לא רק כרטיס מתחת לתשובה.'
                )}
              </p>
              <p>
                {isolateLatinPhrases(
                  'הפורמט בהשקה הדרגתית למפרסמים זכאים ב-Ads Manager, בלי רשימת מדינות שפורסמה. Top Webstack מחברת אותו ברגע שהוא נפתח בחשבון שלכם. לפי '
                )}
                <a href="https://help.openai.com/en/articles/20001651-setting-up-a-sponsored-business-agent-in-ads-manager"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {isolateLatinPhrases('מרכז העזרה של OpenAI')}
                </a>
                {isolateLatinPhrases(
                  ', סוכן ממומן רץ רק בקמפיין עם יעד המרות (Conversion); מפרסמים את הסוכן ומפעילים Enable agent chats. פרסום הסוכן לבד לא מתחיל הצגת מודעות. אין חיוב נפרד על שיחה או על הודעה — חלים תנאי החיוב של הקמפיין.'
                )}
              </p>
            </div>
          </div>
          <p className="t8-p8 t8-ctr8 t8-mt8">ארבעה צעדים קצרים:</p>
          <div className="t8-g8 t8-g8-4 t8-g8m2">
            {SPONSORED_AGENT_STEPS.map((step, index) => (
              <div key={step.title}
                className="t8-c6 t8-c8 t8-ctr8"
              >
                <div className="t8-sn8">
                  {index + 1}
                </div>
                <step.icon className="t8-ico8" aria-hidden />
                <h3 className="t8-h38">{step.title}</h3>
              </div>
            ))}
          </div>
          <div className="t8-c6 t8-c8 t8-ctr8">
            <p className="t8-p8">אפשר לשלב את הקמפיין עם</p>
            <Link href="/services/chatgpt-business-hub"
              className="t8-btn t8-ol"
            >
              הקמת סוכן עסקי ב-{isolateLatinPhrases('ChatGPT')}
            </Link>
            <p className="t8-p8">
              {isolateLatinPhrases('כחבילה משולבת של סוכן ממומן וסוכן אורגני.')}
            </p>
          </div>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך משלמים ל-OpenAI</h2>
          <p className="t8-p8">
            לפי{' '}
            <a href="https://help.openai.com/en/articles/20001210"
              rel="noopener noreferrer"
              target="_blank"
            >
              תיעוד OpenAI ליצירת קמפיינים
            </a>
            , יעדי קמפיין כוללים חשיפות (CPM), קליקים (CPC) או אופטימיזציה להמרות — בלי תשלום פר
            המרה בפני עצמו. בחשבון שקלי מוגדר תקציב יומי מינימלי של <strong>60 ₪</strong>, כממוצע על
            פני שבעה ימים (ביום בודד ההוצאה עשויה להגיע עד פי שניים). התשלום למדיה הוא ישירות ל-OpenAI,
            נפרד מדמי הניהול שלנו.
          </p>
          <p className="t8-p8">
            לשילוב עם{' '}
            <Link href="/services/ppc">
              קידום ממומן בגוגל וברשתות חברתיות (PPC)
            </Link>
            , עם{' '}
            <Link href="/services/chatgpt-business-hub">
              פרופיל עסקי ב-Business Hub
            </Link>
            , ועם{' '}
            <Link href="/services/aeo-geo">
              קידום אורגני במנועי AI
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">מחירים</h2>
          <p className="t8-p8 t8-ctr8">
            מחירי השירות. תקציב המדיה משולם ישירות ל-OpenAI (מינימום רשמי 60 ₪ ליום בחשבון
            שקלי). אחרי בדיקת זכאות ואפיון קצר נאשר את חבילת הניהול המתאימה.
          </p>
          <article className="t8-c6 t8-c8 t8-nar8">
            <h3 className="t8-h38">הקמה חד-פעמית</h3>
            <p className="t8-pp8 t8-b8">
              {SETUP_PRICE.toLocaleString('he-IL')} ₪
            </p>
            <p>
              בדיקת זכאות, הקמת חשבון, חיוב ומדידה, מודעות ראשונות ורמזי הקשר.
            </p>
            <ul className="t8-ul8 t8-plain8">
              {['חשבון על שם העסק והרשאות צוות', 'חיבור מדידת המרות ו-UTM', 'מודעות ראשונות לפני השקה'].map(
                (line) => (
                  <li key={line} className="t8-li8">
                    <FaCheck className="t8-ico8" aria-hidden />
                    <span>{line}</span>
                  </li>
                )
              )}
            </ul>
          </article>
          <h3 className="t8-h38">חבילות ניהול חודשי</h3>
          <div className="t8-g8 t8-g8-2">
            {MANAGEMENT_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="t8-c6 t8-c8"
              >
                <h4 className="t8-h38">{pkg.name}</h4>
                <p className="t8-sm8">{pkg.summary}</p>
                <p className="t8-pp8 t8-b8">
                  {pkg.price.toLocaleString('he-IL')} ₪{' '}
                  <span className="t8-b8">לחודש</span>
                </p>
                <ul className="t8-ul8 t8-plain8">
                  {pkg.includes.map((line) => (
                    <li key={line} className="t8-li8">
                      <FaCheck className="t8-ico8" aria-hidden />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="t8-ctr8 t8-mt8">
            פירוט נוסף ב
            <Link href="/pricing">
              מחירון
            </Link>
            . צריכים גם דף נחיתה מותאם? ראו{' '}
            <Link href="/services/web-development">
              בניית אתרים
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8 t8-tight">
        <div className="t8-w t8-nar8 t8-ctr8">
          <p className="t8-p8">
            מחפשים קמפיינים בגוגל ובמטא? ראו{' '}
            <Link href="/services/ppc">
              קידום ממומן (PPC)
            </Link>
            — ערוץ נפרד, עם חשבונות פרסום נפרדים ותקציב מדיה משלו.
          </p>
        </div>
      </section>

      <ChatGptAdsFaq />

      <ServiceCtaBanner serviceKey="chatgpt-ads" />
    </div>
  );
}
