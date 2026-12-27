import Link from 'next/link';
import { FaCogs, FaComments, FaRobot, FaRandom, FaWhatsapp, FaClock } from 'react-icons/fa';
import HebrewServiceLanding from '../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'מיפוי תהליך',
    description: 'מה ידני היום, כמה פעמים זה קורה בשבוע, ומה אסור לאוטומציה לגעת בו.',
    icon: FaRandom,
  },
  {
    title: 'WhatsApp Business',
    description: 'תבניות, תיוג שיחות והעברה לנציג. העסק נשאר בתוך הוואטסאפ שהלקוחות כבר כותבים אליו.',
    icon: FaWhatsapp,
  },
  {
    title: 'בוט וואטסאפ',
    description: 'מענה לשאלות חוזרות, קבלת פרטים בסיסיים והפניה לאדם — בלי להעמיד פנים שזה אדם.',
    icon: FaRobot,
  },
  {
    title: 'צ׳אט בוט באתר',
    description: 'חלון שיחה באתר שמסנן פניות מחוץ לשעות או אוסף ליד קצר.',
    icon: FaComments,
  },
  {
    title: 'חיבור בין מערכות',
    description: 'טופס → וואטסאפ → גיליון או CRM. בלי להעתיק שורה ביד.',
    icon: FaCogs,
  },
  {
    title: 'תזמון ותזכורות',
    description: 'הודעת מעקב אחרי זמן שסוכם, לא «נזכור מחר».',
    icon: FaClock,
  },
];

const PROCESS = [
  { title: 'בחירת תהליך אחד', description: 'מתחילים מזרימה אחת מדידה, לא מ«לאוטמט את החברה».' },
  { title: 'כללי מענה', description: 'מה הבוט אומר, מתי הוא שותק, ומתי עובר אדם.' },
  { title: 'בנייה ובדיקה', description: 'תרחישים אמיתיים, כולל הודעות מוזרות ושעות לילה.' },
  { title: 'הפעלה וליווי', description: 'מעקב אחרי כשלונות, תיקון כללים, והרחבה רק כשזה יציב.' },
];

const WHY = [
  {
    title: 'גבול ברור מול AI',
    description:
      'סוכנים חכמים, מודלים והמלצות נשארים בפתרונות AI. כאן בונים צינורות אמינים שרצים כל יום.',
    icon: FaRobot,
  },
  {
    title: 'חיבור ל-CRM וללידים',
    description: 'אם צריך מסך ניהול לקוחות, האוטומציה נשפכת לשם — לא להפך.',
    icon: FaCogs,
  },
];

export default function AutomationView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="analytics"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      priceLine={PAGE.priceLine}
      accentClass="border-blue-600"
      accentBgClass="bg-blue-50"
      stepBgClass="bg-blue-600"
      iconClass="text-blue-600"
      introTitle="אוטומציה לעסקים — תהליכים, לא סוכן כל-יכול"
      introBody={
        <>
          <p>
            אוטומציה עסקית מחליפה פעולה חוזרת: ליד מטופס מגיע לוואטסאפ, סטטוס מתעדכן, תזכורת
            נשלחת. זה לא «בינה שמנהלת את החברה». Top Webstack בונה אוטומציה לעסקים סביב תהליך
            אחד ברור, עם כללי מענה שאפשר להסביר לעובד חדש בלי קסם.
          </p>
          <p>
            בוט וואטסאפ וצ׳אט בוט הם כלים בתוך האוטומציה: הם שואלים שאלות קבועות ומעבירים אדם.
            סוכן AI שמסכם מסמכים או עונה מתוך ידע רחב שייך ל
            <Link href="/services/ai" className="text-blue-700 underline">
              פתרונות AI
            </Link>
            . שני העמודים מקשרים זה לזה כדי שלא תבלבלו בין מוצרים.
          </p>
          <p>
            לפירוט על{' '}
            <Link href="/services/automation/whatsapp-ai-bot" className="text-blue-700 underline">
              בוט AI לוואטסאפ
            </Link>
            {' '}יש עמוד ייעודי. להסבר כללי קראו את{' '}
            <Link href="/blog/ai-bot-for-businesses" className="text-blue-700 underline">
              בוט AI לעסקים
            </Link>{' '}
            ואת{' '}
            <Link href="/faq/ai-bots" className="text-blue-700 underline">
              השאלות על בוטים ואוטומציה
            </Link>
            . אם כבר יש לכם צינור לידים, אפשר לחבר גם ל
            <Link href="/services/crm" className="text-blue-700 underline">
              מערכת CRM מותאמת
            </Link>
            .
          </p>
          <p>
            לא מבטיחים חיסכון באחוזים ולא «בוט שמחליף מוקד». מבטיחים זרימה שרצה לפי הכללים שכתבנו
            יחד, עם לוג כשזה נכשל —             כדי לתקן, לא כדי להסתיר.
          </p>
          <p>
            אוטומציה לעסקים מתחילה ממפה על נייר: אירוע, תנאי, פעולה, ומה קורה כשהפעולה נכשלת.
            בוט וואטסאפ בלי נתיב לנציג הופך לתסכול. צ׳אט בוט בלי שעות פעילות ממשיך להבטיח מענה
            בלילה בלי אדם. WhatsApp Business עם תבניות מאושרות מתאים כשצריך הודעות יזומות לפי
            הכללים של מטא — וגם את זה כותבים באפיון, לא ממציאים אחרי ההשקה.
          </p>
          <p>
            אחרי ההפעלה מסתכלים על לוג: כמה פניות נענו אוטומטית, כמה עברו לאדם, ואיפה הכלל שבור.
            משפרים משפטים, לא «מאמנים מודל» בלי גבול. אם אחר כך תרצו סוכן שמסכם שיחות או עונה
            מתוך מאגר ידע, זה מעבר לעמוד פתרונות AI. כך נשמרת הבחנה ברורה ללקוח ולגוגל: כאן
            תהליכים, שם סוכנים.
          </p>
        </>
      }
      whatTitle="מה כוללת האוטומציה"
      whatYouGet={WHAT}
      whoTitle="למי מתאימה אוטומציה עסקית"
      whoItems={[
        'עסק שעונה על אותן שאלות בוואטסאפ עשרות פעמים ביום.',
        'לידים שמגיעים ממודעות ונענים באיחור כי מישהו העתיק לאקסל.',
        'צוות קטן שצריך תזכורות ולא מערכת ERP.',
        'מי שרוצה בוט כשכבה ראשונה, עם אדם מאחורי הקלעים.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="automation"
      related={
        <>
          קשור:{' '}
          <Link href="/services/ai" className="underline">
            פתרונות AI
          </Link>{' '}
          ·{' '}
          <Link href="/services/automation/whatsapp-ai-bot" className="underline">
            בוט AI לוואטסאפ
          </Link>{' '}
          ·{' '}
          <Link href="/faq/ai-bots" className="underline">
            שאלות על בוטים
          </Link>{' '}
          ·{' '}
          <Link href="/blog/ai-bot-for-businesses" className="underline">
            מדריך בוט לעסקים
          </Link>
        </>
      }
    />
  );
}
