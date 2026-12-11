import Link from 'next/link';
import { FaDatabase, FaFilter, FaLock, FaProjectDiagram, FaUsers, FaWhatsapp } from 'react-icons/fa';
import HebrewServiceLanding from '../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'צינור לידים לפי השלבים שלכם',
    description: 'חדש, בטיפול, הצעה, סגור — או כל שמות שאתם כבר משתמשים בהם ביומיום.',
    icon: FaFilter,
  },
  {
    title: 'כרטיס לקוח אמיתי',
    description: 'היסטוריית פניות, הערות, קבצים ושדות שחשובים לתחום — לא 200 שדות ריקים.',
    icon: FaUsers,
  },
  {
    title: 'חיבור לואטסאפ ולטפסים',
    description: 'ליד שנכנס מהאתר או מהמודעה מגיע לטיפול, לא לקובץ אקסל שנשכח.',
    icon: FaWhatsapp,
  },
  {
    title: 'הרשאות וצוות',
    description: 'מי רואה מה, מי מקבל ליד חדש, ומי יכול לשנות סטטוס. בלי שכולם דורסים אחד את השני.',
    icon: FaLock,
  },
  {
    title: 'דוחות פשוטים',
    description: 'כמה לידים נכנסו, כמה נסגרו, איפה נתקעים. בלי דשבורד יפה שלא עונים עליו.',
    icon: FaDatabase,
  },
  {
    title: 'תהליך שאפשר להרחיב',
    description: 'מתחילים ממודול שעובד. אחר כך מוסיפים תזכורות, משימות או חיבור נוסף.',
    icon: FaProjectDiagram,
  },
];

const PROCESS = [
  { title: 'מיפוי תהליך', description: 'איך נכנס ליד היום, מי מטפל, ואיפה הוא נעלם.' },
  { title: 'אפיון שדות', description: 'רק מה שצריך למכירה ולשירות. פחות שדות — יותר שימוש.' },
  { title: 'בנייה והטמעה', description: 'מערכת ראשונה לצוות קטן, תיקונים לפי שימוש אמיתי.' },
  { title: 'הדרכה ומסירה', description: 'הצוות יודע להזין, לחפש ולדווח. הנתונים אצלכם.' },
];

const WHY = [
  {
    title: 'מותאם, לא מדף',
    description:
      'SaaS גנרי מתאים לחלק מהעסקים. אם התהליך שלכם חריג, או שהמחיר לפי משתמש לא הגיוני, בניית מערכת משתלמת יותר לאורך זמן.',
    icon: FaProjectDiagram,
  },
  {
    title: 'יש דוגמה בתיק',
    description: 'מערכת לידים לוואטסאפ מראה איך פנייה מגיעה מיד לטיפול. זה לא הבטחת תוצאות — זה תיאור מוצר שבנינו.',
    icon: FaWhatsapp,
  },
];

export default function CrmView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="software"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      accentClass="border-blue-600"
      accentBgClass="bg-blue-50"
      stepBgClass="bg-blue-600"
      iconClass="text-blue-600"
      introTitle="מערכת CRM מותאמת לעסק — לא תוכנת מדף"
      introBody={
        <>
          <p>
            מערכת ניהול לקוחות אמורה לשקף איך אתם מוכרים בפועל. תוכנות SaaS מביאות מאות שדות
            ואוטומציות שלא תשתמשו בהן, וגובות לפי משתמש. Top Webstack בונה מערכת CRM מותאמת לעסק:
            צינור לידים, כרטיס לקוח, והרשאות — לפי מה שסיכמנו בכתב, לא לפי תבנית עולמית.
          </p>
          <p>
            מערכת ניהול לידים מתחילה בשאלה פשוטה: מאיפה מגיעה הפנייה ומי חייב לראות אותה בתוך
            דקות. אחר כך מוסיפים שלבים, תזכורות ודוח שבועי. בלי זה «CRM» הופך למחסן שמות. דוגמה
            מהתיק:{' '}
            <Link href="/portfolio/leads-wa-system" className="text-blue-700 underline">
              מערכת לידים לוואטסאפ
            </Link>
            — ליד נכנס, הודעה יוצאת, והפנייה נשמרת במסך אחד.
          </p>
          <p>
            זה לא מחליף{' '}
            <Link href="/services/software-development" className="text-blue-700 underline">
              פיתוח תוכנה
            </Link>{' '}
            כללי ולא{' '}
            <Link href="/services/automation" className="text-blue-700 underline">
              אוטומציה עסקית
            </Link>
            . האוטומציה מזיזה פעולות; ה-CRM הוא מקום האמת על הלקוחות. סוכני AI וצ׳אט חכם נשארים
            ב
            <Link href="/services/ai" className="text-blue-700 underline">
              פתרונות AI
            </Link>
            .
          </p>
          <p>
            באפיון נמפה מקורות (אתר, מודעות, וואטסאפ), תפקידים בצוות, ומה אסור לאבד. לא מבטיחים
            «עלייה במכירות באחוזים». מבטיחים מערכת שהצוות יכול לפתוח בבוקר ולדעת             מי מחכה למענה.
          </p>
          <p>
            מערכת ניהול לקוחות מותאמת נכשלת כשמבקשים ממנה לחקות תוכנת ענק. לכן מתחילים קטן:
            מקורות כניסה, שלבים, בעלים של ליד, ותאריך למעקב. רק אחרי שהצוות משתמש בזה שבוע
            מוסיפים דוחות או תזכורות. אם כבר יש לכם אקסל שעובד, לא מוחקים אותו ביום הראשון —
            מייבאים, מוודאים כפילויות, ורק אז מכבים את הקובץ הישן.
          </p>
          <p>
            אבטחה והרשאות הן חלק מהאפיון: מי רואה את כל הצינור, מי רואה רק את הלידים שלו, ומי
            יכול למחוק. גיבוי והתנתקות מספק חיצוני נכתבים מראש. אין כאן רישיון חודשי לכל משתמש
            ואין נעילת אנשי קשר. יש פיתוח לפי מפרט, הדרכה קצרה, ומסך שהצוות יכול לפתוח בטלפון
            כשמגיעה פנייה באמצע היום.
          </p>
        </>
      }
      whatTitle="מה כוללת מערכת ניהול הלקוחות"
      whatYouGet={WHAT}
      whoTitle="למי מתאים CRM מותאם"
      whoItems={[
        'עסק עם כמה אנשי מכירות שצריך לראות מי טיפל בליד.',
        'פניות שמגיעות מכמה ערוצים ונופלות בין וואטסאפ לאקסל.',
        'תהליך מכירה עם שלבים ברורים שלא נכנסים לתוכנת מדף בלי פשרות כואבות.',
        'מי שרוצה בעלות על הנתונים ולא תלות ברישיון חודשי לכל משתמש.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="crm"
      related={
        <>
          קשור:{' '}
          <Link href="/portfolio/leads-wa-system" className="underline">
            מערכת לידים לוואטסאפ
          </Link>{' '}
          ·{' '}
          <Link href="/services/software-development" className="underline">
            פיתוח תוכנה
          </Link>{' '}
          ·{' '}
          <Link href="/services/automation" className="underline">
            אוטומציה
          </Link>
        </>
      }
    />
  );
}
