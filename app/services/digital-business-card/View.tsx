import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  FaAddressCard,
  FaCheck,
  FaMobileAlt,
  FaQrcode,
  FaSyncAlt,
  FaWhatsapp,
} from 'react-icons/fa';
import HebrewServiceLanding from '../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const DigitalBusinessCardDemoExample = dynamic(
  () => import('../../components/DigitalBusinessCardDemoExample')
);

const WHAT = [
  {
    title: 'עמוד קשר ברור בנייד',
    description:
      'שם העסק, תפקיד, טלפון, מייל וכתובת במסך אחד — בלי לחפש באתר ארוך ובלי קובץ שצריך להוריד.',
    icon: FaMobileAlt,
  },
  {
    title: 'QR וקישור קצר',
    description:
      'קוד לסריקה במפגש, בחתימת מייל או על כרטיס מודפס. אותו קישור עובד גם בהודעת וואטסאפ.',
    icon: FaQrcode,
  },
  {
    title: 'פעולות מיידיות',
    description:
      'לחיצה לחיוג, לפתיחת וואטסאפ, לניווט או לשמירת איש קשר. המטרה היא חיבור, לא מצגת.',
    icon: FaWhatsapp,
  },
  {
    title: 'עדכון מרכזי',
    description:
      'כשמספר, כתובת או קישור משתנים — מעדכנים פעם אחת. ה-QR הישן ממשיך לעבוד.',
    icon: FaSyncAlt,
  },
  {
    title: 'חיבור לאתר או לדף נחיתה',
    description:
      'אם צריך הסבר על שירות, הכרטיס מפנה לעמוד קיים. הוא לא מחליף אתר, אלא מקצר את הצעד הראשון.',
    icon: FaAddressCard,
  },
  {
    title: 'עיצוב לפי המותג',
    description:
      'צבעים, לוגו וניסוח שמתאימים לעסק — לא תבנית גנרית עם שם מוחלף.',
    icon: FaCheck,
  },
];

const PROCESS = [
  { title: 'אפיון', description: 'מי מופיע על הכרטיס, אילו פעולות חשובות, ואילו קישורים כבר קיימים.' },
  { title: 'עיצוב ועמוד', description: 'בניית העמוד לנייד, QR וקישור קצר, ובדיקה על מכשירים אמיתיים.' },
  { title: 'חיבורים', description: 'וואטסאפ, חיוג, ניווט, אתר או דף נחיתה — לפי מה שסוכם.' },
  { title: 'מסירה', description: 'קבצים לשימוש בחתימת מייל, בהדפסה ובהודעות. הסבר קצר לצוות.' },
];

const WHY = [
  {
    title: 'בלי הבטחות מיותרות',
    description:
      'לא מוכרים «אלפי לידים מכרטיס». המטרה צנועה ומדידה: שהלקוח יצליח ליצור קשר אחרי המפגש.',
    icon: FaCheck,
  },
  {
    title: 'חלק ממערכת דיגיטלית',
    description:
      'Top Webstak בונה גם אתרים, דפי נחיתה ומערכות לידים. הכרטיס יושב באותה שפה, לא ככלי מנותק.',
    icon: FaAddressCard,
  },
];

export default function DigitalBusinessCardView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="apps"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      accentClass="border-blue-600"
      accentBgClass="bg-blue-50"
      stepBgClass="bg-blue-600"
      iconClass="text-blue-600"
      introTitle="למה כרטיס ביקור דיגיטלי ולא רק נייר?"
      introBody={
        <>
          <p>
            כרטיס נייר נשאר בארנק או נזרק. כרטיס ביקור דיגיטלי נותן ללקוח דרך אחת ברורה ליצור קשר:
            סריקת QR או לחיצה על קישור, ואז חיוג, וואטסאפ או ניווט בלי להעתיק מספר ביד. זה שימושי
            בירידים, בפגישות מכירה, אצל בעלי מקצוע שמגיעים לשטח, ובצוות שיש לו כמה אנשי קשר.
          </p>
          <p>
            ב-Top Webstak הכרטיס הוא עמוד מהיר לנייד, לא אפליקציה שצריך להתקין ולא כרטיס NFC חובה.
            אם כבר יש לכם חומרה או כרטיס מודפס, אפשר להדפיס עליו את ה-QR שלנו. אם אין אתר — אפשר
            להתחיל מהכרטיס ולהוסיף אחר כך{' '}
            <Link href="/services/web-development" className="text-blue-700 underline">
              אתר תדמית
            </Link>
            . איך מעדכנים כרטיס קיים עם כלי שיחה? קראו את המדריך{' '}
            <Link href="/blog/idkun-kartis-esk-b-chatgpt" className="text-blue-700 underline">
              עדכון כרטיס עסק ב-ChatGPT
            </Link>
            — המדריך מסביר, והעמוד הזה הוא השירות עצמו.
          </p>
          <p>
            מה בודקים באפיון: האם מספיק כרטיס לאדם אחד או צריך סדרה לצוות; האם הפעולה החשובה היא
            שיחה, וואטסאפ או הגעה פיזית; והאם יש כבר דף שירות לחבר אליו. בלי זה הכרטיס נהיה אוסף
            קישורים.             עם זה הוא הופך לכלי יומיומי שהצוות באמת שולח.
          </p>
          <p>
            כרטיס ביקור דיגיטלי טוב לא מנסה להיות קטלוג. הוא עונה על שלוש שאלות: איך קוראים לכם,
            במה אתם עוזרים במשפט אחד, ואיך יוצרים קשר עכשיו. כל קישור מעבר לזה צריך נימוק. קישור
            לאינסטגרם עוזר אם זה ערוץ מכירה; הוא מפריע אם הלקוח רצה רק מספר טלפון. בשיחה גוזרים
            את הרשימה הזו כדי שהמסך יישאר קצר גם ביד אחת ברחוב.
          </p>
          <p>
            אחרי המסירה תקבלו קישור קצר, קובץ QR, והנחיות לחתימת מייל ולהדפסה על כרטיס קיים.
            אם תרצו כרטיסים נפרדים לנציגים, נשמור עיצוב אחד ונשנה שם ותפקיד. עדכונים שוטפים —
            מספר חדש, כתובת, שעות — נעשים בעמוד, בלי סבב דפוס. אין כאן הבטחה שמספר פניות יקפוץ;
            יש כלי שמונע את הרגע שבו הלקוח מחפש את הפתק ולא מוצא.
          </p>
        </>
      }
      whatTitle="מה מקבלים בכרטיס ביקור דיגיטלי"
      whatYouGet={WHAT}
      whoTitle="למי זה מתאים"
      whoItems={[
        'בעלי מקצוע שמחלקים כרטיס במפגשים ורוצים שהמספר באמת יישמר בנייד.',
        'צוות מכירות או שטח עם כמה אנשי קשר ואותו מותג.',
        'עסק שמחליף כתובת או מספר ולא רוצה להדפיס מחדש בכל שינוי.',
        'מי שכבר יש לו אתר או דף נחיתה ורוצה שכבת קשר קצרה מעליהם.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstak"
      whyItems={WHY}
      beforeFaq={<DigitalBusinessCardDemoExample />}
      faq={FAQ}
      serviceKey="digital-business-card"
      related={
        <>
          קשור:{' '}
          <Link href="/services/web-development" className="underline">
            בניית אתרים
          </Link>{' '}
          ·{' '}
          <Link href="/services/landing-pages" className="underline">
            בניית דף נחיתה
          </Link>{' '}
          ·{' '}
          <Link href="/blog/idkun-kartis-esk-b-chatgpt" className="underline">
            עדכון כרטיס עסק
          </Link>
        </>
      }
    />
  );
}
