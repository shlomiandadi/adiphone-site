import Link from 'next/link';
import { FaBullhorn, FaChartLine, FaPlay, FaShieldAlt, FaVideo, FaMobileAlt } from 'react-icons/fa';
import HebrewServiceLanding from '../../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'חשבון מפרסם על שמכם',
    description: 'הקמה והרשאות. ההיסטוריה לא נעולה אצל המנהל.',
    icon: FaShieldAlt,
  },
  {
    title: 'פורמט וידאו קצר',
    description: 'מודעות שמתאימות לטיקטוק, לא העתקה עיוורת מפייסבוק.',
    icon: FaVideo,
  },
  {
    title: 'פיקסל ומדידה',
    description: 'אירועי המרה באתר או בטופס, כדי לדעת אם הקליק הפך לפנייה.',
    icon: FaChartLine,
  },
  {
    title: 'קהלים ובדיקות',
    description: 'פתיחה מבוקרת, בדיקת יצירתיות, וכיבוי מה שלא עובד.',
    icon: FaPlay,
  },
  {
    title: 'מסר לנייד',
    description: 'הטקסט והכפתור נקראים על מסך קטן תוך שניות.',
    icon: FaMobileAlt,
  },
  {
    title: 'חיבור לעמוד יעד',
    description: 'דף נחיתה או עמוד שירות ברור. בלי לשלוח קהל לעמוד בית עמוס.',
    icon: FaBullhorn,
  },
];

const PROCESS = [
  { title: 'התאמה לערוץ', description: 'בודקים אם הקהל והחומר בכלל מתאימים לטיקטוק.' },
  { title: 'הקמה', description: 'חשבון, פיקסל, קמפיין ראשון ומודעות.' },
  { title: 'השקה קטנה', description: 'תקציב למידה, לא «לשרוף את החודש».' },
  { title: 'החלטה לפי נתונים', description: 'להמשיך, לשנות קריאייטיב, או לעצור.' },
];

const WHY = [
  {
    title: 'כנות לגבי הערוץ',
    description: 'אם טיקטוק לא מתאים לעסק שלכם, נגיד את זה ונפנה לגוגל או למטא.',
    icon: FaShieldAlt,
  },
  {
    title: 'אותו צוות מדידה',
    description: 'אותם עקרונות PPC: בעלות על חשבון, מעקב המרות, בלי חוזה נעילה ארוך.',
    icon: FaChartLine,
  },
];

export default function TiktokAdsView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="ui-design"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      accentClass="border-orange-500"
      accentBgClass="bg-orange-50"
      stepBgClass="bg-orange-500"
      iconClass="text-orange-500"
      introTitle="קידום ממומן בטיקטוק כערוץ נפרד"
      introBody={
        <>
          <p>
            פרסום בטיקטוק הוא מודעות בתוך פיד הווידאו, עם כללי פורמט ומדידה משלו. זה לא העתק של
            קמפיין פייסבוק. Top Webstack מנהלת קידום ממומן בטיקטוק כשזה מתאים לקהל ולחומר — ומפנה
            לערוץ אחר כשזה לא.
          </p>
          <p>
            הסקירה הרחבה נשארת ב
            <Link href="/services/ppc" className="text-orange-600 underline">
              קידום ממומן
            </Link>
            . לפייסבוק ואינסטגרם יש עמוד{' '}
            <Link href="/services/ppc/meta-ads" className="text-orange-600 underline">
              פרסום במטא
            </Link>
            . עמוד יעד חסר?{' '}
            <Link href="/services/landing-pages" className="text-orange-600 underline">
              בניית דף נחיתה
            </Link>
            , דף נחיתה החל מ-799 ₪ (מוכן ביום אחד).
          </p>
          <p>
            להרחבה כללית:{' '}
            <Link href="/blog/nyhvl-kmpyyn-mmvmn" className="text-orange-600 underline">
              ניהול קמפיין ממומן
            </Link>
            ,{' '}
            <Link href="/blog/mvmchh-kydvm-mmvmn" className="text-orange-600 underline">
              מומחה קידום ממומן
            </Link>
            ,{' '}
            <Link href="/faq/ppc" className="text-orange-600 underline">
              FAQ קידום ממומן
            </Link>
            {' '}ו
            <Link href="/faq/social" className="text-orange-600 underline">
              FAQ סושיאל
            </Link>
            .
          </p>
          <p>
            קידום ממומן בטיקטוק דורש חומר שנראה טבעי בפיד: תנועה, קול, וכיתוב קריא בלי סאונד.
            באנר סטטי עם לוגו גדול נכשל מהר. אם אין לכם צילום, נגיד מה חסר לפני שמבקשים תקציב
            מדיה. פיקסל ומעקב המרות מחוברים לאותו עמוד יעד כמו בשאר הערוצים, כדי שאפשר יהיה
            להשוות עלות לפנייה — לא «צפיות».
          </p>
          <p>
            תקופת הלמידה קצרה ומבוקרת. רואים חשיפות מהר; החלטה על כדאיות באה אחרי מספיק נתונים,
            לא אחרי יום אחד. אם הערוץ לא מתאים לקהל, עוצרים ומפנים לגוגל או למטא. בלי הבטחת
            ויראליות ובלי מספר עוקבים בדוי. החשבון על שם העסק, התקציב שקוף, והדוח מדבר פניות.
          </p>
        </>
      }
      whatTitle="מה כולל פרסום בטיקטוק"
      whatYouGet={WHAT}
      whoTitle="למי זה מתאים"
      whoItems={[
        'מוצר או שירות שאפשר להראות בתנועה, לא רק בטקסט.',
        'עסק שמוכן לבדוק ערוץ נוסף אחרי שיש מדידה באתר.',
        'מותג שפונה לקהל שכבר נמצא בטיקטוק.',
        'מי שמבין שתקציב המדיה נפרד וצריך חומר וידאו.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="tiktok-ads"
      related={
        <>
          קשור:{' '}
          <Link href="/services/ppc" className="underline">
            קידום ממומן
          </Link>{' '}
          ·{' '}
          <Link href="/services/ppc/meta-ads" className="underline">
            פרסום בפייסבוק
          </Link>
        </>
      }
    />
  );
}
