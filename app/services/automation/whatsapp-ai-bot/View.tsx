import Link from 'next/link';
import {
  FaClock,
  FaComments,
  FaRobot,
  FaUserFriends,
  FaWhatsapp,
  FaDatabase,
} from 'react-icons/fa';
import HebrewServiceLanding from '../../../components/HebrewServiceLanding';
import { Band, BandHead, Card, Grid } from '../../../t8/inner';
import { FAQ, PAGE } from './content';

const WHAT = [
  {
    title: 'מענה 24/7 בוואטסאפ',
    description:
      'הלקוח כותב לאותו מספר עסקי גם בלילה. הבוט מקבל, עונה לפי הכללים ומסמן מה דורש אדם.',
    icon: FaClock,
  },
  {
    title: 'קליטת ליד וסינון',
    description:
      'שאלות בסיסיות: שם, טלפון, מה מחפשים, אזור או שירות. בלי להבטיח סגירת עסקה.',
    icon: FaComments,
  },
  {
    title: 'שאלות נפוצות מנתוני העסק',
    description:
      'שעות, מחירים שסיפקתם, שירותים וכתובת — מתוך מידע שכתבנו יחד, לא ממודל חופשי בלי גבול.',
    icon: FaDatabase,
  },
  {
    title: 'הפניה לוואטסאפ, ל-CRM או לנציג',
    description:
      'תיוג שיחה והעברה לאדם, לגיליון או למערכת לידים. WhatsApp Business נשאר אצל העסק.',
    icon: FaWhatsapp,
  },
  {
    title: 'תיאום והעברה לאדם',
    description:
      'כשהפנייה חורגת מהכלל — עוצרים ומעבירים. תזכורת מעקב רק אם סיכמנו אותה מראש.',
    icon: FaUserFriends,
  },
  {
    title: 'אוטומציה לוואטסאפ כצינור',
    description:
      'טופס או מודעה יכולים להגיע כהודעת וואטסאפ. זה תהליך, לא «סוכן שמנהל את החברה».',
    icon: FaRobot,
  },
];

const PROCESS = [
  { title: 'אפיון ערוץ', description: 'איזה מספר, אילו שאלות, ומתי אסור לבוט לענות.' },
  { title: 'כללי מענה', description: 'תשובות מנתוני העסק, מסלול לנציג, ומה קורה בהודעה מוזרה.' },
  { title: 'בנייה ובדיקה', description: 'תרחישי לילה, כפילויות, והעברה לאדם — לפני השקה.' },
  { title: 'הפעלה וליווי', description: 'לוג של מה נענה אוטומטית ומה עבר לנציג. מתקנים כללים.' },
];

const WHY = [
  {
    title: 'ערוץ אחד, תהליך ברור',
    description:
      'בוט וואטסאפ לעסקים כאן. סוכנים רחבים ומודלים נשארים בפתרונות AI. אוטומציה רחבה יותר בעמוד האוטומציה.',
    icon: FaRobot,
  },
  {
    title: 'עבודה אמיתית סביב וואטסאפ',
    description:
      'יש פרויקטים בתיק: פנדה בוט (קליטת הודעות מקבוצות) ומערכת לידים לוואטסאפ (Facebook Lead Ads ל-Cloud API). תיאור מוצר, לא אחוזי הצלחה.',
    icon: FaWhatsapp,
  },
];

export default function WhatsappAiBotView() {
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
      introTitle="מה בוט AI לוואטסאפ עושה לעסק בישראל"
      introBody={
        <>
          <p>
            בוט AI לוואטסאפ יושב בתוך WhatsApp Business: הלקוח שולח הודעה, מקבל מענה ראשון גם מחוץ
            לשעות, ממלא פרטים, ושואל שאלות שחוזרות כל יום. כשצריך אדם — השיחה עוברת לנציג. Top
            Webstack בונה צ׳אטבוט AI לוואטסאפ סביב כללים שאפשר להסביר לעובד חדש, לא סביב הבטחה
            שמודל «ידע הכול».
          </p>
          <p>
            אוטומציה לוואטסאפ משלימה את הבוט: ליד מטופס או ממודעה יכול להגיע כהודעה, להישמר במסך
            טיפול, ולקבל תזכורת רק אם כתבתם אותה. סקירת התהליכים הרחבה יותר נמצאת ב
            <Link href="/services/automation" className="text-blue-700 underline">
              אוטומציה לעסקים
            </Link>
            . סוכן שמסכם מסמכים או עונה ממאגר ידע רחב שייך ל
            <Link href="/services/ai" className="text-blue-700 underline">
              פתרונות AI
            </Link>
            .
          </p>
          <p>
            עסקים מגיעים לבוט וואטסאפ לעסקים כשיש עשרות הודעות זהות ביום, כשלידים מקמפיין נענים
            באיחור, או כשרוצים שכבה ראשונה עם אדם מאחורי הקלעים. לא מבטיחים חיסכון באחוזים ולא
            «בוט שמחליף מוקד». מבטיחים זרימה לפי הכללים שכתבנו יחד, עם לוג כשזה נכשל.
          </p>
          <p>
            אם חסר עמוד יעד לקמפיין שמזין את הוואטסאפ, אפשר לבנות{' '}
            <Link href="/services/landing-pages" className="text-blue-700 underline">
              דף נחיתה
            </Link>{' '}
            (דף נחיתה החל מ-799 ₪, מוכן ביום אחד). אתר תדמית החל מ-1,499 ₪, חנות וירטואלית החל
            מ-2,999 ₪. המדריך{' '}
            <Link href="/blog/ai-bot-for-businesses" className="text-blue-700 underline">
              בוט AI לעסקים
            </Link>{' '}
            ו
            <Link href="/faq/automation" className="text-blue-700 underline">
              השאלות על אוטומציה
            </Link>{' '}
            נשארים מידע; כאן מזמינים הקמה.
          </p>
        </>
      }
      beforeFaq={
        <Band tone="mi">
          <BandHead title="פרויקטים אמיתיים בוואטסאפ" />
          <Grid cols={2}>
            <Card n={1} title="פנדה בוט — לוח נסיעות מקבוצות וואטסאפ">
              <p>
                מערכת לנהגי מוניות שקולטת הודעות מקבוצות וואטסאפ, מפענחת מוצא, יעד ומחיר, ומפרסמת
                כרטיסי נסיעה עם כפתור «בקש». מסננים לפי ערים, מסירים כפילויות, ויש פאנל מנהל עם תור
                פענוח, מנויים ותשלום בביט. זה תיאור המוצר שבנינו — לא אחוזי הצלחה.
              </p>
              <p>
                <Link href="/portfolio/panda-bot" className="text-blue-700 underline">
                  פנדה בוט בתיק העבודות
                </Link>
              </p>
            </Card>
            <Card n={2} title="לידים לוואטסאפ — מפייסבוק להודעה בזמן אמת">
              <p>
                כל ליד מטופס Facebook Lead Ads מגיע כהודעת וואטסאפ דרך WhatsApp Cloud API הרשמי,
                עם זיהוי לפי טופס ושמירה בדשבורד. אפשר גם Zapier או Make ממקורות אחרים. שתי חבילות:
                מספר שלנו להקמה מהירה, או מספר הוואטסאפ של העסק.
              </p>
              <p>
                <Link href="/portfolio/leads-wa-system" className="text-blue-700 underline">
                  מערכת לידים לוואטסאפ
                </Link>
              </p>
            </Card>
          </Grid>
        </Band>
      }
      whatTitle="מה כולל בוט AI לוואטסאפ"
      whatYouGet={WHAT}
      whoTitle="למי מתאים צ׳אטבוט AI לוואטסאפ"
      whoItems={[
        'עסק שעונה על אותן שאלות בוואטסאפ עשרות פעמים ביום.',
        'לידים מקמפיין או מטופס שמגיעים באיחור כי מישהו העתיק ידנית.',
        'צוות קטן שצריך מענה ראשון בלילה, עם אדם בבוקר.',
        'מי שרוצה אוטומציה לוואטסאפ כשכבה ראשונה, לא מוקד בלי נציגים.',
      ]}
      processTitle="תהליך העבודה"
      process={PROCESS}
      whyTitle="למה Top Webstack"
      whyItems={WHY}
      faq={FAQ}
      serviceKey="whatsapp-ai-bot"
      related={
        <>
          קשור:{' '}
          <Link href="/services/automation" className="underline">
            אוטומציה לעסקים
          </Link>{' '}
          ·{' '}
          <Link href="/portfolio/panda-bot" className="underline">
            פנדה בוט
          </Link>{' '}
          ·{' '}
          <Link href="/portfolio/leads-wa-system" className="underline">
            לידים לוואטסאפ
          </Link>{' '}
          ·{' '}
          <Link href="/faq/automation" className="underline">
            שאלות על אוטומציה
          </Link>
        </>
      }
    />
  );
}
