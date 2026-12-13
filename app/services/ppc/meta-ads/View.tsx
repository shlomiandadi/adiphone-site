import Link from 'next/link';
import { FaBullhorn, FaFacebook, FaInstagram, FaChartLine, FaUsers, FaShieldAlt } from 'react-icons/fa';
import HebrewServiceLanding from '../../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'חשבון מטא על שמכם',
    description: 'הקמה או סידור הרשאות. הפיקסל וההיסטוריה שייכים לעסק.',
    icon: FaShieldAlt,
  },
  {
    title: 'פרסום בפייסבוק',
    description: 'קמפיינים לפי מטרה: פניות, תנועה לאתר או חשיפה מקומית — עם מסר שמתאים לפיד.',
    icon: FaFacebook,
  },
  {
    title: 'פרסום באינסטגרם',
    description: 'אותו חשבון מטא, פורמטים שמתאימים לאינסטגרם. לא «פוסט ממומן» בלי מדידה.',
    icon: FaInstagram,
  },
  {
    title: 'קהלים ורימרקטינג',
    description: 'קהל חדש, קהל מותאם, וחזרה למי שביקר ולא פנה.',
    icon: FaUsers,
  },
  {
    title: 'קריאייטיב ומסר',
    description: 'כמה גרסאות קצרות לבדיקה. בלי הבטחות שווא בטקסט המודעה.',
    icon: FaBullhorn,
  },
  {
    title: 'מעקב פניות',
    description: 'פיקסל, אירועי המרה ודוח עלות לפנייה — לא רק CTR.',
    icon: FaChartLine,
  },
];

const PROCESS = [
  { title: 'יעדים ותקציב', description: 'מה נחשב פנייה ומה התקציב למדיה, בנפרד מדמי הניהול.' },
  { title: 'הקמה', description: 'חשבון, פיקסל, קהלים ומודעות ראשונות.' },
  { title: 'השקה', description: 'בדיקת אירועים לפני שמגדילים הוצאה.' },
  { title: 'אופטימיזציה', description: 'כיבוי מה שלא מביא פניות, חיזוק מה שכן.' },
];

const WHY = [
  {
    title: 'חלק ממערך PPC',
    description: 'אפשר לנהל גם גוגל וטיקטוק, עם חשבונות נפרדים ותקציבים נפרדים.',
    icon: FaChartLine,
  },
  {
    title: 'שקיפות',
    description: 'אתם רואים את מנהל המודעות. אין «קופסה שחורה» של דוח חלקי.',
    icon: FaShieldAlt,
  },
];

export default function MetaAdsView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="ppc"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      accentClass="border-orange-500"
      accentBgClass="bg-orange-50"
      stepBgClass="bg-orange-500"
      iconClass="text-orange-500"
      introTitle="פרסום בפייסבוק ובאינסטגרם כערוץ נפרד"
      introBody={
        <>
          <p>
            ניהול קמפיין בפייסבוק ופרסום באינסטגרם רצים מאותו מנהל מודעות של מטא, אבל הם לא גוגל
            ולא טיקטוק. כאן בונים קהל, מסר ופיקסל סביב הרשתות האלה. סקירה של כל הערוצים נמצאת ב
            <Link href="/services/ppc" className="text-orange-600 underline">
              קידום ממומן (PPC)
            </Link>
            .
          </p>
          <p>
            עסקים מגיעים לפייסבוק כשהלקוח עדיין לא חיפש בגוגל, או כשרוצים לחזור למי שכבר ביקר.
            בלי מעקב המרות זה הופך לתקציב לחשיפות. לכן מחברים דף יעד — לעיתים{' '}
            <Link href="/services/landing-pages" className="text-orange-600 underline">
              בניית דף נחיתה
            </Link>{' '}
            (דף נחיתה החל מ-799 ₪, מוכן ביום אחד) - לפני שמגדילים מדיה.
          </p>
          <p>
            מדריכים כלליים:{' '}
            <Link href="/blog/nyhvl-kmpyyn-mmvmn" className="text-orange-600 underline">
              איך לנהל קמפיין ממומן
            </Link>
            ,{' '}
            <Link href="/blog/mvmchh-kydvm-mmvmn" className="text-orange-600 underline">
              מומחה קידום ממומן
            </Link>
            , ו
            <Link href="/faq/ppc" className="text-orange-600 underline">
              שאלות על PPC
            </Link>
            {' '}ו
            <Link href="/faq/social" className="text-orange-600 underline">
              סושיאל
            </Link>
            .             המדריכים נשארים מידע; כאן מזמינים ניהול בפועל.
          </p>
          <p>
            פרסום בפייסבוק בלי פיקסל הוא ניחוש. לכן קודם מוודאים שחשבון מטא, הדומיין והאירועים
            תקינים, ורק אז מעלים מודעות. ניהול קמפיין בפייסבוק כולל מבנה ברור: קמפיין לפי מטרה,
            קבוצות לפי קהל, ומודעות לפי מסר. מערבבים הכול — ואי אפשר לדעת מה עבד. פרסום באינסטגרם
            משתמש באותו שלד, עם קריאייטיב שמתאים לפורמט האנכי, לא לבאנר ישן מגוגל.
          </p>
          <p>
            דיווח אצלנו מדבר על הוצאה, פניות ועלות לפנייה. לא על «חשיפה ויראלית». אם אחרי תקופת
            למידה אין פניות במחיר שהעסק יכול לשאת, אומרים זאת ומציעים לשנות מסר, קהל או עמוד —
            או לעצור. החשבון נשאר שלכם, כך שאפשר להמשיך לבד או עם מנהל אחר בלי לאבד היסטוריה.
          </p>
        </>
      }
      whatTitle="מה כולל הניהול במטא"
      whatYouGet={WHAT}
      whoTitle="למי מתאים פרסום במטא"
      whoItems={[
        'עסק מקומי שרוצה קהל לפי אזור ועניין.',
        'השקה שצריכה חשיפה מהירה לצד חיפוש בגוגל.',
        'חנות או שירות עם פיקסל ומעקב רכישה או ליד.',
        'מי שכבר מפרסם לבד ורוצה סידור חשבון ומדידה.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="meta-ads"
      related={
        <>
          קשור:{' '}
          <Link href="/services/ppc" className="underline">
            קידום ממומן
          </Link>{' '}
          ·{' '}
          <Link href="/services/ppc/tiktok-ads" className="underline">
            פרסום בטיקטוק
          </Link>{' '}
          ·{' '}
          <Link href="/faq/ppc" className="underline">
            שאלות PPC
          </Link>
        </>
      }
    />
  );
}
