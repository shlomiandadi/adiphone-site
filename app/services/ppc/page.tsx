import Link from 'next/link';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../../lib/seo';
import { getPublishedPortfolioProjects } from '../../../lib/website-projects';
import Hero3D from '../../components/hero3d/Hero3D';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import FaqTopicMoreLink from '../../components/FaqTopicMoreLink';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';

const INCLUDED = [
  {
    title: 'קמפיינים בגוגל (Google Ads)',
    description: 'מודעות חיפוש שמופיעות ללקוחות בדיוק כשהם מחפשים את השירות או המוצר שלכם.',
  },
  {
    title: 'פרסום בפייסבוק ובאינסטגרם',
    description: 'קהלים, קריאייטיב ומעקב המרות במטא. פירוט בעמוד הייעודי.',
    href: '/services/ppc/meta-ads',
  },
  {
    title: 'פרסום בטיקטוק',
    description: 'פורמטים קצרים ופיקסל נפרד מגוגל וממטא. פירוט בעמוד הייעודי.',
    href: '/services/ppc/tiktok-ads',
  },
  {
    title: 'דפי נחיתה ומסרים שמביאים פניות',
    description: 'התאמת המסר ועמוד היעד כדי שהתקציב יתורגם לפניות ולא רק לקליקים.',
  },
  {
    title: 'רימרקטינג לגולשים שכבר ביקרו',
    description: 'חזרה לגולשים שכבר ביקרו באתר אך טרם השאירו פנייה.',
  },
  {
    title: 'מעקב המרות: שיחות, טפסים ורכישות',
    description: 'הגדרת מעקב אחר שיחות, טפסים ורכישות, כדי לדעת מאיפה מגיעות התוצאות.',
  },
  {
    title: 'אופטימיזציה שוטפת לעלות לפנייה',
    description: 'ניהול תקציב, בדיקות וכיוונון מתמשך לשיפור העלות לכל פנייה.',
  },
];

const PROCESS = [
  { title: 'אפיון ויעדים', description: 'הבנת העסק, קהל היעד והגדרת מטרות הקמפיין.' },
  { title: 'בנייה', description: 'הקמת מבנה חשבון, מודעות, קהלים ועמודי נחיתה.' },
  { title: 'השקה ומדידה', description: 'העלאת הקמפיין לאוויר והטמעת מעקב המרות.' },
  { title: 'אופטימיזציה', description: 'ניתוח נתונים ושיפור מתמשך של התוצאות והתקציב.' },
];

const FAQ = [
  {
    question: 'מה זה קידום ממומן (PPC)?',
    answer:
      'קידום ממומן (PPC – Pay Per Click) הוא פרסום בתשלום בגוגל וברשתות החברתיות, שבו משלמים בעיקר כשגולש מקליק על המודעה. היתרון הוא תנועה כמעט מיידית ושליטה מדויקת בקהל ובתקציב.',
  },
  {
    question: 'מה ההבדל בין קידום ממומן לקידום אורגני?',
    answer:
      'קידום ממומן מביא תוצאות מהירות אך התנועה נפסקת כשמפסיקים לשלם. קידום אורגני (SEO) לוקח זמן אך בונה נכס לטווח ארוך. לרוב שילוב בין השניים נותן את התוצאה הטובה ביותר.',
  },
  {
    question: 'כמה תקציב צריך לקמפיין ממומן?',
    answer:
      'התקציב תלוי בתחום, בתחרות ובמטרות. נגדיר יחד תקציב התחלתי שמאפשר לאסוף נתונים, ונעלה אותו בהדרגה לפי התוצאות. נשמח להמליץ על נקודת פתיחה בשיחה – חייגו 050-9159951.',
  },
  {
    question: 'איך מודדים הצלחה בקמפיין?',
    answer:
      'לפי מדדים כמו כמות הפניות (לידים), העלות לכל פנייה (CPL), ותשואת הפרסום (ROAS) בחנויות. המטרה היא לא רק קליקים – אלא פניות ומכירות במחיר שמשתלם לעסק.',
  },
  {
    question: 'כמה עולה ניהול קמפיינים ממומנים?',
    answer:
      'העלות מורכבת משני חלקים נפרדים: תקציב הפרסום שמשולם ישירות לגוגל או למטא, ודמי ניהול חודשיים שמתחילים מ-999 ₪ לחודש. גובה דמי הניהול תלוי במספר הפלטפורמות, בהיקף תקציב הפרסום, במספר הקמפיינים, בהפקת קריאייטיב ובתדירות הדיווח.',
  },
  {
    question: 'איך לבחור חברה לקידום ממומן?',
    answer:
      'בדקו שהחשבונות נשארים בבעלות העסק, שהדיווח שקוף, שאין חוזה נעילה ארוך, שיש מעקב המרות אמיתי, שיש ניסיון בתחום שלכם, ומי בפועל מנהל את החשבון. ב-Top Webstack אלה התנאים שאנחנו עובדים לפיהם.',
  },
  {
    question: 'למי שייך חשבון הפרסום?',
    answer:
      'חשבון Google Ads וחשבון מטא צריכים להיות בבעלות העסק. אנחנו מקבלים הרשאת ניהול ומנהלים את הקמפיינים משם. כך הנתונים, ההיסטוריה והנכסים נשארים אצלכם גם אם תחליטו לנהל את החשבון בעצמכם בהמשך.',
  },
];

export default async function PpcServicePage() {
  const projects = await getPublishedPortfolioProjects('seo', 1);
  const projectImage = projects.find((project) => project.image && !project.image.endsWith('.svg'))?.image;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/ppc`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'קידום ממומן (PPC)',
    name: 'קידום ממומן (PPC)',
    url: pageUrl,
    provider: {
      '@type': 'ProfessionalService',
      '@id': ORGANIZATION_ID,
      name: BUSINESS_NAME,
      alternateName: [...BUSINESS_ALTERNATE_NAMES],
      telephone: '+972-50-9159951',
      email: [...BUSINESS_EMAILS],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'זמיר 95',
        addressLocality: 'פרדס חנה-כרכור',
        addressCountry: 'IL',
      },
      url: siteUrl,
      logo: organizationLogo(siteUrl),
    },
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
        theme="ppc"
        title="קידום ממומן (PPC)"
        priceLine="ניהול קמפיינים ממומנים החל מ-999 ₪ לחודש"
        subtitle="ניהול קמפיינים ממומנים בגוגל ובמדיה החברתית - תנועה מהירה, ממוקדת ומדידה של לקוחות שמחפשים אתכם עכשיו."
        align="center"
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לייעוץ והצעת מחיר', variant: 'secondary' },
        ]}
      />

      {/* Intro */}
      <section className="t8-zs t8-wt t8-cv8 t8-sheet">
        <div className="t8-w t8-nar8">
          <div className="t8-callout8">
            <h2 className="t8-h8">מה זה קידום ממומן (PPC) ואיך הוא עובד?</h2>
            <p className="t8-p8">
              קידום ממומן (PPC) הוא פרסום בתשלום בגוגל וברשתות החברתיות, שבו משלמים בעיקר כאשר
              גולש מקליק על המודעה. זו הדרך המהירה והמדידה ביותר להביא לאתר תנועה ממוקדת של
              לקוחות פוטנציאליים, לצד{' '}
              <Link href="/services/seo">
                קידום אורגני (SEO)
              </Link>{' '}
              לטווח ארוך.
            </p>
          </div>
          <p className="t8-p8 t8-mt8">
            רוצים להעמיק? קראו את המדריך שלנו:{' '}
            <Link href="/blog/nyhvl-kmpyyn-mmvmn">
              איך לנהל קמפיין ממומן נכון
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8 t8-tight">
        <div className="t8-w t8-nar8 t8-ctr8">
          <p className="t8-p8">
            מודעה מסומנת מתחת לתשובת ChatGPT היא ערוץ נפרד מגוגל Ads וממטא — לא אותו חשבון ולא אותה
            מדידה. לפרסום ב-Ads Manager ראו{' '}
            <Link href="/services/chatgpt-ads">
              פרסום ממומן ב-ChatGPT
            </Link>
            . תקציב המדיה נקבע בנפרד לכל פלטפורמה.
          </p>
          <p className="t8-p8">
            לפייסבוק ולאינסטגרם ראו{' '}
            <Link href="/services/ppc/meta-ads">
              פרסום בפייסבוק ובאינסטגרם
            </Link>
            . לטיקטוק ראו{' '}
            <Link href="/services/ppc/tiktok-ads">
              פרסום בטיקטוק
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">מה כולל ניהול קמפיין ממומן אצלנו</h2>
          <div className="t8-g8 t8-g8-3">
            {INCLUDED.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <h3 className="t8-h38">
                  {'href' in item && item.href ? (
                    <Link href={item.href}>
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">למי מתאים קידום ממומן?</h2>
          <ul className="t8-ul8">
            <li>עסקים שרוצים פניות מהר, בלי להמתין לתוצאות של קידום אורגני.</li>
            <li>השקת מוצר, שירות או מבצע חדש שדורש חשיפה מיידית.</li>
            <li>עסקים מקומיים שרוצים להגיע ללקוחות באזור גיאוגרפי מוגדר.</li>
            <li>חנויות אונליין שרוצות להגדיל מכירות עם מעקב תשואה מדויק.</li>
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">תהליך העבודה: מאפיון ועד אופטימיזציה</h2>
          <div className="t8-g8 t8-g8-4">
            {PROCESS.map((step, index) => (
              <div key={step.title} className="t8-c6 t8-c8 t8-ctr8">
                <div className="t8-sn8">
                  {index + 1}
                </div>
                <h3 className="t8-h38">{step.title}</h3>
                <p className="t8-sm8">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How results are measured */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך מודדים תוצאות: לידים, CPL ו-ROAS</h2>
          <p className="t8-p8">
            אנחנו מגדירים מעקב המרות אמיתי (שיחות, טפסים ורכישות) ומודדים את העלות לכל פנייה
            (CPL) ואת תשואת הפרסום (ROAS) בחנויות. המטרה היא לא רק קליקים, אלא פניות ומכירות
            במחיר שמשתלם לעסק – עם דיווח שקוף על הביצועים ועל השינויים שאנחנו מבצעים.
          </p>
        </div>
      </section>

      {/* Pricing model */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">כמה עולה ניהול קמפיינים?</h2>
          <p className="t8-p8">
            ניהול קמפיין ממומן מורכב משני תשלומים שונים, וחשוב להפריד ביניהם מראש: תקציב
            הפרסום משולם ישירות לגוגל או למטא עבור החשיפות והקליקים, ודמי הניהול משולמים
            בנפרד על האפיון, ההקמה, המעקב והאופטימיזציה השוטפת. בהצעת המחיר נפרט כל חלק
            בנפרד, כדי שיהיה ברור מה הולך לפלטפורמה ומה לעבודה.
          </p>
          <p className="t8-p8">
            דמי הניהול אצלנו מתחילים מ-999 ₪ לחודש, והיקף ההצעה נקבע לפי מספר הפלטפורמות
            שמנהלים (גוגל, פייסבוק, אינסטגרם, טיקטוק), רמת תקציב הפרסום המתוכנן, מספר הקמפיינים
            הפעילים במקביל, הפקת הקריאייטיב ותדירות הדיווח.
          </p>
          <p className="t8-p8">
            אם לקמפיין חסר עמוד יעד ברור, אפשר להתחיל מדף נחיתה החל מ-799 ₪ שמוכן ביום אחד - המחירים
            המאושרים לבניית אתרים מופיעים ב
            <Link href="/pricing">
              מחירון בניית אתרים
            </Link>
            , ופירוט העבודה ב
            <Link href="/services/web-development">
              בניית אתרים
            </Link>
            . להצעת מחיר לניהול הקמפיין עצמו, פנו אלינו דרך{' '}
            <Link href="/contact">
              עמוד יצירת הקשר
            </Link>
            {' '}או חייגו {PHONE_DISPLAY}.
          </p>
        </div>
      </section>

      {/* How to choose a paid-ads company */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך לבחור חברה לקידום ממומן?</h2>
          <p className="t8-p8">
            חיפוש &quot;חברה לקידום ממומן&quot; מחזיר הרבה הבטחות דומות. ב-Top Webstack אנחנו
            מעדיפים רשימת בדיקה פשוטה שאפשר לבקש מכל ספק - כולל מאיתנו - לפני שחותמים:
          </p>
          <ul className="t8-ul8">
            <li>
              <strong>בעלות על חשבונות הפרסום:</strong> חשבון Google Ads וחשבון מטא נפתחים
              או נשארים על שם העסק. אנחנו מקבלים הרשאת ניהול, לא לוקחים את הנכס.
            </li>
            <li>
              <strong>דיווח שקוף:</strong> אתם רואים הוצאה, קליקים, פניות ועלות לפנייה – לא
              רק צילום מסך חלקי בסוף החודש.
            </li>
            <li>
              <strong>בלי חוזה נעילה ארוך:</strong> התקשרות שניתן לעצור או לשנות לפי התוצאות,
              בלי קנס על עזיבה אחרי כמה חודשים.
            </li>
            <li>
              <strong>מעקב המרות אמיתי:</strong> שיחות, טפסים ורכישות מוגדרים לפני שמגדילים
              תקציב. בלי מדידה אי אפשר לדעת אם הקמפיין עובד.
            </li>
            <li>
              <strong>ניסיון בתחום של הלקוח:</strong> חשוב להבין את מחזור המכירה, את השפה
              ואת המתחרים – לא רק &quot;ללחוץ על כפתור בגוגל&quot;.
            </li>
            <li>
              <strong>מי מנהל בפועל:</strong> שאלו מי יושב על החשבון ביום-יום, ולא רק מי
              חתם על ההצעה. אצלנו הניהול נשאר אצל הצוות שמכיר את העסק.
            </li>
          </ul>
          <p className="t8-p8 t8-mt8">
            אם אתם מחפשים חברה לקידום ממומן שגם יודעת לבנות את עמוד היעד, אפשר לשלב את
            הקמפיין עם{' '}
            <Link href="/services/web-development">
              בניית אתרים
            </Link>
            . לשאלות או להצעת מחיר:{' '}
            <Link href="/contact">
              צרו קשר
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">שאלות נפוצות</h2>
          <div className="t8-stk8">
            {FAQ.map((item) => (
              <div key={item.question} className="t8-c6 t8-c8">
                <h3 className="t8-h38">{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
          <FaqTopicMoreLink servicePath="/services/ppc" />
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8 t8-tight">
        <p>
          קשור:{' '}
          <Link href="/services/seo">קידום אורגני (SEO)</Link> ·{' '}
          <Link href="/services/aeo-geo">קידום במנועי AI (AEO/GEO)</Link> ·{' '}
          <Link href="/services/web-development">בניית אתרים</Link> ·{' '}
          <Link href="/pricing">מחירון</Link> ·{' '}
          <Link href="/contact">צור קשר</Link>
        </p>
      </section>
      <ServiceCtaBanner serviceKey="ppc" image={projectImage} imageAlt="פרויקט קידום ממומן" />
    </div>
  );
}
