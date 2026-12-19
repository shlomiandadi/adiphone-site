import Link from 'next/link';
import { FaMapMarkerAlt, FaSearch, FaStore, FaSyncAlt, FaStar, FaMap } from 'react-icons/fa';
import HebrewServiceLanding from '../../components/HebrewServiceLanding';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'ניהול גוגל ביזנס',
    description: 'קטגוריה נכונה, שעות, תיאור, תמונות ושירותים. פרופיל שמספר את האמת על העסק.',
    icon: FaStore,
  },
  {
    title: 'קידום בגוגל מפות',
    description: 'חיזוק האותות שמפות צריכות: פרטים עקביים, אזור שירות, וקישור לאתר שעובד בנייד.',
    icon: FaMap,
  },
  {
    title: 'NAP זהה',
    description: 'שם, כתובת וטלפון זהים באתר, בפרופיל ובמקומות שציינתם. בלגן בפרטים פוגע במפות.',
    icon: FaSyncAlt,
  },
  {
    title: 'עמודי אזור אמיתיים',
    description: 'רק ליישובים שאתם באמת משרתים, עם תוכן שלא מועתק מעיר לעיר.',
    icon: FaMapMarkerAlt,
  },
  {
    title: 'חיבור לקידום אורגני',
    description: 'כשיש גם ביטויים ארציים — עובדים עם עמוד ה-SEO הכללי, בלי לערבב מטרות.',
    icon: FaSearch,
  },
  {
    title: 'ביקורות בדרך אתית',
    description: 'בקשה מלקוחות מרוצים וקישור ישיר לפרופיל. בלי קנייה ובלי תסריט מזויף.',
    icon: FaStar,
  },
];

const PROCESS = [
  { title: 'אבחון פרופיל', description: 'מה חסר בגוגל ביזנס, מה לא תואם לאתר, ואילו קטגוריות שגויות.' },
  { title: 'יישור פרטים', description: 'NAP, שעות, אזור שירות וקישורים מהפרופיל לאתר.' },
  { title: 'תוכן מקומי', description: 'עמודי שירות או אזור רק במקומות הרלוונטיים.' },
  { title: 'מעקב', description: 'Search Console, תובנות הפרופיל, ותיקונים לפי מה שגוגל מציג בפועל.' },
];

const WHY = [
  {
    title: 'עובדים מהשרון והצפון',
    description:
      'Top Webstack יושבת בפרדס חנה ומכירה חיפוש מקומי באזור. יש עמודי בניית אתרים לפי יישוב — לא טקסט מוחלף בשם העיר.',
    icon: FaMapMarkerAlt,
  },
  {
    title: 'בלי הבטחת מפה',
    description: 'גוגל לא מוכר מיקום. אנחנו משפרים את הבסיס ומדווחים מה השתנה, לא «מקום ראשון תוך חודש».',
    icon: FaSearch,
  },
];

export default function LocalSeoView() {
  return (
    <HebrewServiceLanding
      path={PAGE.path}
      serviceType={PAGE.serviceType}
      serviceName={PAGE.serviceName}
      description={PAGE.description}
      heroTheme="local"
      cityName="האזור"
      h1={PAGE.h1}
      subtitle={PAGE.subtitle}
      accentClass="border-green-600"
      accentBgClass="bg-green-50"
      stepBgClass="bg-green-600"
      iconClass="text-green-600"
      introTitle="קידום אתרים לוקאלי מתחיל בפרופיל ובמפות"
      introBody={
        <>
          <p>
            לקוח שמחפש «אינסטלטור לידי» או «קליניקה בחדרה» לא תמיד נכנס לאתר קודם. הוא רואה מפה,
            שעות וטלפון. ניהול גוגל ביזנס לעסקים הוא תחזוקה שוטפת של הפרופיל הזה: קטגוריה נכונה,
            תמונות עדכניות, ושעות שלא מפתיעות את מי שמגיע. קידום בגוגל מפות נשען על אותו בסיס, יחד
            עם עקביות הפרטים באתר. לעסק בחדרה שמחפש גם אתר וגם נוכחות מקומית ראו{' '}
            <Link href="/services/bniyat-atarim-hadera" className="text-green-700 underline">
              קידום אתרים בחדרה
            </Link>
            .
          </p>
          <p>
            קידום אתרים לוקאלי משלים את{' '}
            <Link href="/services/seo" className="text-green-700 underline">
              קידום האתרים האורגני
            </Link>
            : כאן המיקוד הוא אזור, מפות ופרופיל; שם — ביטויים ותוכן רחב יותר. המדריך{' '}
            <Link href="/blog/kydvm-atrym-mkvmy" className="text-green-700 underline">
              קידום אתרים מקומי
            </Link>{' '}
            והשאלות ב
            <Link href="/faq/local-seo" className="text-green-700 underline">
              מרכז השאלות על קידום מקומי
            </Link>{' '}
            נשארים מידע. העמוד הזה הוא השירות: מה עושים בפועל בחשבון ובאתר.
          </p>
          <p>
            לא רושמים אתכם באינדקסים מפוקפקים ולא ממציאים סניפים. אם אתם מגיעים ללקוח ולא מקבלים
            קהל בחנות, נבדוק יחד איך גוגל מאפשר להגדיר אזור שירות. התוצאה תלויה בכללים של גוגל
            ובאיכות האותות — לא בסיסמה.
          </p>
          <p>
            ניהול גוגל ביזנס לעסקים הוא עבודה שוטפת, לא הקמה חד־פעמית. שעות משתנות, תמונות
            מתיישנות, ושאלות בפרופיל נשארות בלי מענה. אנחנו מסמנים מה לתקן עכשיו ומה לבדוק
            מדי חודש. קידום בגוגל מפות נשען גם על האתר: עמוד יצירת קשר עם אותה כתובת, עמודי
            שירות שמזכירים יישובים אמיתיים, ומהירות סבירה בנייד. בלי זה הפרופיל נשאר כרטיס יפה
            שמפנה לעמוד שבור.
          </p>
          <p>
            קידום אתרים לוקאלי לא מחליף ביקורות אמיתיות ולא קונה קישורים מפוקפקים. אם יש כפילות
            פרופילים — נסביר איך לטפל לפי הכלים שגוגל נותנת באותו רגע, בלי להבטיח מחיקה מהירה.
            אם אתם מפרסמים גם בממומן, כדאי שעמוד היעד והפרופיל יספרו אותו סיפור על האזור. לדיווח
            נשתמש במה שרואים בפועל בפרופיל וב-Search Console, לא בטבלאות דירוג מומצאות.
          </p>
        </>
      }
      whatTitle="מה כולל השירות"
      whatYouGet={WHAT}
      whoTitle="למי מתאים קידום מקומי"
      whoItems={[
        'עסק שמקבל לקוחות מאזור גיאוגרפי: קליניקה, בעל מקצוע, משרד, חנות.',
        'מי שהפרופיל בגוגל לא מעודכן או לא תואם לאתר.',
        'מי שמופיע במפות עם פרטים שגויים או כפילות פרופילים.',
        'עסק שרוצה קידום אורגני אבל הצורך הדחוף הוא חיפוש «לידי».',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="local-seo"
      related={
        <>
          קשור:{' '}
          <Link href="/services/seo" className="underline">
            קידום אורגני
          </Link>{' '}
          ·{' '}
          <Link href="/faq/local-seo" className="underline">
            שאלות על קידום מקומי
          </Link>{' '}
          ·{' '}
          <Link href="/blog/kydvm-atrym-mkvmy" className="underline">
            מדריך קידום מקומי
          </Link>{' '}
          ·{' '}
          <Link href="/services/bniyat-atarim-pardes-hana" className="underline">
            בניית אתרים בפרדס חנה
          </Link>{' '}
          ·{' '}
          <Link href="/services/bniyat-atarim-hadera" className="underline">
            בניית אתרים בחדרה
          </Link>{' '}
          ·{' '}
          <Link href="/services/bniyat-atarim-haifa" className="underline">
            בניית אתרים בחיפה
          </Link>
        </>
      }
    />
  );
}
