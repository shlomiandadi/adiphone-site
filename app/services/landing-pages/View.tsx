import Link from 'next/link';
import { FaBullseye, FaCheck, FaMobileAlt, FaPaintBrush, FaRocket, FaWpforms } from 'react-icons/fa';
import HebrewServiceLanding from '../../components/HebrewServiceLanding';
import LandingPageDemoExample from '../../components/LandingPageDemoExample';
import { whatsappUrl } from '../../../lib/pricing';
import { getServiceCta } from '../../../lib/service-cta';
import { FAQ, PAGE } from './content';

const LANDING_WHATSAPP = whatsappUrl(getServiceCta('landing-pages').whatsappText);

const WHAT = [
  {
    title: 'מסר אחד מעל הקפל',
    description: 'כותרת, הבטחה ופעולה ברורות בלי גלילה ארוכה. הקמפיין והעמוד אומרים אותו דבר.',
    icon: FaBullseye,
  },
  {
    title: 'טופס וואטסאפ',
    description: 'שדות קצרים וכפתור וואטסאפ. המטרה היא פנייה, לא הרשמה מיותרת.',
    icon: FaWpforms,
  },
  {
    title: 'עיצוב לנייד קודם',
    description: 'רוב הקליקים מגיעים מהטלפון. הדף נבנה קודם למובייל ואחר כך למסך גדול.',
    icon: FaMobileAlt,
  },
  {
    title: 'מדידה לקמפיין',
    description: 'חיבור לאנליטיקס ולפיקסל, כדי לדעת איזו מודעה הביאה פנייה ולא רק קליק.',
    icon: FaRocket,
  },
  {
    title: 'עיצוב לפי המותג',
    description: 'לא תבנית זהה לעשרה עסקים. צבעים, תמונות וניסוח שמתאימים לכם.',
    icon: FaPaintBrush,
  },
  {
    title: 'בסיס טכני נקי',
    description: 'טעינה סבירה, כתובת ברורה, והפניה נכונה מהמודעה. SEO מלא שייך לאתר, לא לדף קמפיין.',
    icon: FaCheck,
  },
];

const PROCESS = [
  { title: 'אפיון המסר', description: 'קהל, הצעה, התנגדות נפוצה, ומה נחשב פנייה מוצלחת.' },
  { title: 'מבנה ועיצוב', description: 'סדר בלוקים, כותרות, הוכחות עדינות בלי ביקורות בדויות.' },
  { title: 'בנייה ומדידה', description: 'העמוד, הטופס, הוואטסאפ והפיקסל לפני עלייה לאוויר.' },
  { title: 'מסירה לקמפיין', description: 'כתובת סופית, בדיקת קליק מהמודעה, ותיקונים קצרים אחרי ההשקה.' },
];

const WHY = [
  {
    title: 'מחיר פתיחה שקוף ואספקה ביום אחד',
    description: 'דף נחיתה החל מ-799 ₪ ומוכן ביום אחד. אם צריך אתר עם כמה שירותים - אתר תדמית החל מ-1,499 ₪ (מוכן ביום אחד). המחיר הסופי נקבע אחרי אפיון קצר.',
    icon: FaCheck,
  },
  {
    title: 'אותו צוות לקמפיין ולעמוד',
    description:
      'אפשר לחבר את הדף לקידום ממומן בגוגל, במטא או בטיקטוק — בלי להעביר קבצים בין ספקים.',
    icon: FaRocket,
  },
];

export default function LandingPagesView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="wordpress"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      priceLine={PAGE.priceLine}
      accentClass="border-blue-600"
      accentBgClass="bg-blue-50"
      stepBgClass="bg-blue-600"
      iconClass="text-blue-600"
      introTitle="בניית דף נחיתה — לא מדריך, שירות"
      introBody={
        <>
          <p>
            דף נחיתה הוא עמוד אחד שמכוון לפעולה אחת. הוא מתאים כשמגיעים ממודעה, מהודעה או מקישור
            לשירות בודד, ולא כשצריך להציג את כל העסק. לכן הכותרת כאן היא בניית דף נחיתה לקמפיינים
            ולשירות אחד — שונה מהמדריך{' '}
            <Link href="/blog/dp-nchyth" className="text-blue-700 underline">
              מה זה דף נחיתה
            </Link>
            , שנשאר הסבר כללי.
          </p>
          <p>
            מה מקבלים בפועל: מבנה שמסביר במהירות למי זה, מה מציעים, ומה לעשות עכשיו; עיצוב שמתאים
            למותג; וטופס שעובד בנייד. דף נחיתה החל מ-799 ₪ ומוכן ביום אחד. אם העסק צריך כמה עמודי שירות, אודות
            וקידום אורגני - זה כבר{' '}
            <Link href="/services/web-development" className="text-blue-700 underline">
              אתר תדמית
            </Link>
            {' '}(אתר תדמית החל מ-1,499 ₪, מוכן ביום אחד), לא «עוד בלוקים על אותו דף».
          </p>
          <p>
            דף נחיתה לדוגמא אצלנו:{' '}
            <Link href="/portfolio/topwebstack-landing" className="text-blue-700 underline">
              דף הנחיתה של Top Webstack
            </Link>
            . לשאלות קצרות בלי הזמנת פרויקט ראו את{' '}
            <Link href="/faq/landing-page" className="text-blue-700 underline">
              שאלות ותשובות על דף נחיתה
            </Link>
            . לקמפיין עצמו:{' '}
            <Link href="/services/ppc" className="text-blue-700 underline">
              קידום ממומן
            </Link>
            .
          </p>
          <p>
            טעות נפוצה היא להעתיק אתר שלם לדף אחד. התוצאה: גלילה ארוכה, כמה כפתורים, ואחוז פנייה
            נמוך. אנחנו גוזרים: משפט אחד על ההצעה, הוכחה קצרה (תהליך, אזור שירות, או דוגמה מהתיק),
            וטופס.             בלי ביקורות מומצאות ובלי מספרים שלא מדדנו.
          </p>
          <p>
            בניית דף נחיתה אצלנו כוללת גם מה לא לשים: תפריט מלא, חמישה כפתורים, וגלריה בלי קשר
            להצעה. אם צריך אמון, שמים משפט על אזור שירות או קישור לתיק עבודות — לא רשימת לקוחות
            בדויה. אם הקמפיין מדבר על תור לשיחת ייעוץ, הטופס מבקש שם וטלפון בלבד. ככל שהשדות
            רבים יותר, כך פחות אנשים מסיימים בנייד.
          </p>
          <p>
            אחרי העלייה לאוויר בודקים שהמודעה נוחתת בכתובת הנכונה, שהפיקסל רושם המרה, ושכפתור
            הוואטסאפ נפתח עם טקסט מוכן. תיקוני ניסוח קצרים אחרי הימים הראשונים הם חלק מהמסירה,
            כי המסר האמיתי מתגלה רק כשיש קליקים. דף נחיתה החל מ-799 ₪ הוא נקודת הפתיחה; היקף חריג,
            כמו טפסי תורים מורכבים או כמה שפות, מתומחר בהצעה שקופה מראש.
          </p>
        </>
      }
      afterIntro={
        <>
          <h2>כמה עולה דף נחיתה?</h2>
          <p>
            מחפשים דף נחיתה מחיר ברור לפני שמתחילים? דף נחיתה החל מ-799 ₪ הוא נקודת הפתיחה אצל
            Top Webstack. במחיר הזה כלולים עיצוב ייחודי, התאמה לנייד, טופס, כפתור וואטסאפ ומדידה —
            והדף מוכן ביום אחד.
          </p>
          <p>
            מה יכול להעלות את המחיר: כתיבת תוכן, חיבור ל-CRM, וריאנטים ל-A/B, טפסי הזמנת תורים
            מורכבים, או כמה שפות. אם העסק צריך כמה עמודי שירות, המסלול הבא הוא אתר תדמית החל מ-1,499 ₪.
          </p>
          <p>
            רוצים לדעת כמה עולה דף נחיתה לפרויקט שלכם? כתבו ב{' '}
            <a
              href={LANDING_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline"
            >
              וואטסאפ
            </a>
            {' '}או{' '}
            <Link href="/contact" className="text-blue-700 underline">
              השאירו פרטים בטופס יצירת קשר
            </Link>
            .
          </p>
        </>
      }
      whatTitle="מה כלול בבניית דף נחיתה"
      whatYouGet={WHAT}
      whoTitle="למי מתאים דף נחיתה"
      whoItems={[
        'השקת קמפיין בגוגל, בפייסבוק, באינסטגרם או בטיקטוק שצריך עמוד יעד ברור.',
        'שירות אחד שקל להסביר במסך או שניים, בלי תפריט מלא.',
        'עסק שרוצה לבדוק מסר לפני שמשקיעים באתר תדמית.',
        'מי שכבר מפרסם ומפסיד קליקים על עמוד בית עמוס.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      beforeFaq={<LandingPageDemoExample />}
      faq={FAQ}
      serviceKey="landing-pages"
      related={
        <>
          קשור:{' '}
          <Link href="/pricing" className="underline">
            מחירון
          </Link>{' '}
          ·{' '}
          <Link href="/faq/landing-page" className="underline">
            שאלות על דף נחיתה
          </Link>{' '}
          ·{' '}
          <Link href="/blog/dp-nchyth" className="underline">
            מדריך דף נחיתה
          </Link>
        </>
      }
    />
  );
}
