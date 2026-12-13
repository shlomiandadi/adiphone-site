'use client';

import type { ReactNode } from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import GoogleReviews from '../../components/GoogleReviews';
import LeadFormSection from '../../components/LeadFormSection';
import Hero3D from '../../components/hero3d/Hero3D';
import { WEB_DEVELOPMENT_SERVICE_PAGE_REVIEWS } from '../../../lib/reviews';
import { FaLaptopCode, FaMobileAlt, FaTachometerAlt } from 'react-icons/fa';
import { LOCAL_WEBSITE_PAGES } from '../../../lib/local-website-building';
import type { WebsiteProjectCard } from '../../../lib/website-projects';

const FALLBACK_IMAGE = '/images/portfolio/project1.svg';
const HAIFA_LOCAL_PATH = '/services/bniyat-atarim-haifa';
const PARDES_HANA_LOCAL_PATH = '/services/bniyat-atarim-pardes-hana';

type Props = {
  projects: WebsiteProjectCard[];
  children?: ReactNode;
};

export default function WebDevelopmentView({ projects, children }: Props) {
  return (
    <ServiceLayout
      title="בניית אתר תדמית"
      subtitle="אתר לעסק, מותאם אישית ומוכן לפניות"
      intro="בניית אתר תדמית היא הקמת האתר שמציג את העסק ומביא פניות: כמה עמודים ברורים, התאמה לנייד, וטלפון או וואטסאפ בהישג יד. זה העמוד של השירות עצמו."
      serviceType="web-development"
      disableMotionHide
      heroVisual={
        <Hero3D
          theme="web-development"
          title="בניית אתר תדמית"
          subtitle="אתר לעסק, מותאם אישית ומוכן לפניות"
          priceLine="אתר תדמית החל מ-1,499 ₪ · דף נחיתה החל מ-799 ₪ · מוכן ביום אחד"
          ctas={[
            { href: '/contact', label: 'ייעוץ לבניית אתר' },
            { href: '/pricing', label: 'מחירון בניית אתרים', variant: 'secondary' },
          ]}
        />
      }
      featuresHeading="מה מקבלים באתר"
      benefitsHeading="היתרונות שלנו בבניית אתרי תדמית"
      processHeading="תהליך הפיתוח שלנו בבניית אתרים: שותפות ושקיפות מהשורה הראשונה"
      portfolioHeading="פרויקטים שבנינו"
      portfolioCtaLabel="לצפייה בפרויקט"
      serviceOffersHeading="סוגי אתרים שאנחנו בונים"
      serviceOffers={[
        {
          title: 'אתר לעורכי דין',
          description: 'עמודי תחומי עיסוק ופנייה מסודרת למשרד. פירוט בעמוד בניית אתר לעורך דין.',
          href: '/services/web-development/lawyers',
        },
        {
          title: 'אתר לקליניקות',
          description: 'עמודי טיפולים, קביעת תור וטפסים שמכבדים פרטיות.',
          href: '/services/web-development/clinics',
        },
        {
          title: 'אתר לרואי חשבון',
          description: 'עמודי שירות למשרד חשבונאות וטופס היכרות קצר.',
          href: '/services/web-development/accountants',
        },
        {
          title: 'דף נחיתה',
          description: 'עמוד אחד ממוקד לקמפיין או לשירות בודד.',
          href: '/services/landing-pages',
        },
        {
          title: 'כרטיס ביקור דיגיטלי',
          description: 'עמוד קצר עם QR, וואטסאפ וניווט — בלי אפליקציה מיותרת.',
          href: '/services/digital-business-card',
        },
        {
          title: 'חנות אונליין',
          description: 'מכירה ישירה עם סליקה ישראלית ומשלוחים.',
          href: '/services/ecommerce',
        },
        {
          title: 'אתר וורדפרס',
          description: 'אתר על וורדפרס עם מערכת ניהול נוחה.',
          href: '/services/wordpress',
        },
      ]}
      localLinksHeading="בניית אתרים באזור"
      localLinks={LOCAL_WEBSITE_PAGES.map((city) => ({
        name: `בניית אתרים ב${city.name}`,
        path: city.path,
      }))}
      description={(
        <>
          <h2><strong>בניית אתרים: האתר שלכם הוא לא כרטיס ביקור – הוא המשרד, חלון הראווה והמוכרן הראשי שלכם</strong></h2>
          <p>בעידן הדיגיטלי, אתר אינטרנט הוא הרבה יותר מכתובת שמופיעה על כרטיס ביקור. הוא המרכז העצבי של כל הפעילות השיווקית והעסקית שלכם. זה המקום הראשון שלקוחות פוטנציאליים פוגשים אתכם, המקום בו הם לומדים עליכם, בונים אמון, ובסופו של דבר, מקבלים החלטה האם לעשות אתכם עסקים. אתר אינטרנט שלא בנוי כהלכה – אתר איטי, לא מאובטח, או שלא מותאם למובייל – לא רק שלא עוזר לעסק, הוא פוגע בו באופן אקטיבי.</p>
          <p>ב-Top Webstack, אנו ניגשים לכל פרויקט של בניית אתר כאל בניית נכס דיגיטלי אסטרטגי. אנו משלבים <a href="/services/ui-design"><strong>עיצוב UI/UX</strong></a> מרהיב עם הנדסה טכנולוגית בלתי מתפשרת, כדי ליצור אתרים שהם לא רק יפים למראה, אלא מהווים מכונה עסקית משומנת היטב.</p>
          <p>
            אנחנו בונים אתרים לעסקים בכל אזור השרון והצפון, כולל{' '}
            {LOCAL_WEBSITE_PAGES.filter((city) => city.path !== HAIFA_LOCAL_PATH).map((city, index, arr) => (
              <span key={city.path}>
                {index > 0 ? (index === arr.length - 1 ? ' ו' : ', ') : null}
                <a href={city.path}>
                  {city.path === PARDES_HANA_LOCAL_PATH
                    ? 'בניית וקידום אתרים בפרדס חנה'
                    : `בניית אתרים ב${city.name}`}
                </a>
              </span>
            ))}
            . לעסקים בחיפה ובקריות יש עמוד ייעודי ל
            <a href={HAIFA_LOCAL_PATH}>בניית אתרים בחיפה</a>
            {' '}— פגישה בעיר או ליווי מרחוק מפרדס חנה.
          </p>
          <p>
            לעסקים במקצועות ספציפיים יש גם דפים על <a href="/services/web-development/lawyers">בניית אתר לעורך דין</a>, <a href="/services/web-development/clinics">בניית אתר לקליניקה</a> ו<a href="/services/web-development/accountants">בניית אתר לרואה חשבון</a>. לעסק קטן שמתחיל מהעלות, יש גם מדריך על <a href="/blog/bnyyt-atrym-laskym-ktnym">בניית אתרים לעסקים קטנים</a>. דוגמאות מהתיק: <a href="/portfolio/avora-home">AVORA</a>, <a href="/portfolio/top-aventa">Top Aventa</a> ו<a href="/portfolio/lev-bagan">לב בגן</a>.
          </p>
          <h2><strong>מהו פיתוח אתרים מקצועי, ומה ההבדל בין אתר &quot;חובבני&quot; לאתר מנצח?</strong></h2>
          <p>בניית אתר היא תהליך הנדסי של הפיכת עיצוב גרפי למערכת חיה, פונקציונלית ואינטראקטיבית. בעוד שכל אחד יכול &quot;לגרור ולשחרר&quot; אלמנטים בפלטפורמה כזו או אחרת, פיתוח מקצועי מתמקד ביסודות הבלתי נראים שקובעים את הצלחת האתר:</p>
          <ul>
            <li><strong>קוד נקי ויעיל:</strong> קוד המאורגן היטב, קל לתחזוקה ועומד בסטנדרטים העדכניים ביותר. קוד כזה מבטיח שהאתר יפעל מהר יותר ויהיה קל יותר לשדרוג בעתיד.</li>
            <li><strong>רספונסיביות (Mobile-First):</strong> כיום, רוב הגלישה מתבצעת מהנייד. אנו בונים את האתר קודם כל עבור המובייל, ומבטיחים חוויה מושלמת בכל גודל מסך – מטלפון ועד מסך קולנוע.</li>
            <li><strong>מהירות טעינה אובססיבית:</strong> אנו יודעים שכל שניית עיכוב בטעינה שווה לאובדן לקוחות. אנו מבצעים אופטימיזציה של תמונות, קוד, ומשתמשים בטכניקות מטמון (Caching) מתקדמות.</li>
            <li><strong>אבטחת מידע:</strong> אנו מקשיחים את האתר כנגד מתקפות נפוצות, דואגים לעדכוני אבטחה שוטפים ומטמיעים תעודות SSL כסטנדרט.</li>
            <li><strong>תשתית SEO מובנית:</strong> אנו בונים את האתר בצורה שגוגל אוהב, מה שמקל משמעותית על תהליך ה<a href="/services/seo"><strong>קידום האורגני</strong></a> בהמשך הדרך.</li>
          </ul>
          <h3>איזה סוג אתר מתאים למטרה העסקית</h3>
          <p>אנו מתאימים את הפתרון הטכנולוגי למטרה העסקית שלכם:</p>
          <ul>
            <li><strong>אתרי תדמית:</strong> חלון הראווה הדיגיטלי שלכם. מטרתם היא להציג את המותג, השירותים והערכים שלכם בצורה מקצועית ומרשימה, ולייצר פניות ולידים איכותיים. מחיר הפתיחה ב<a href="/pricing"><strong>מחירון בניית אתרים</strong></a>.</li>
            <li><strong>אתרי קטלוג:</strong> פתרון מושלם לעסקים עם מגוון רחב של מוצרים, המעוניינים להציג אותם בצורה מסודרת ונוחה לחיפוש, גם אם המכירה עצמה לא מתבצעת אונליין.</li>
            <li><strong>פורטלים ותוכן:</strong> אתרים מורכבים המבוססים על תוכן רב, קהילות משתמשים, אינדקסים ומערכות חיפוש מתקדמות.</li>
            <li><strong>מערכות Web ייעודיות:</strong> כאשר האתר שלכם הוא למעשה <a href="/services/software-development"><strong>תוכנה</strong></a> שלמה (SaaS, פלטפורמה ייעודית), אנו מפתחים מערכות מורכבות מאפס.</li>
            <li><strong>חנויות אונליין:</strong> עבור אתרים שמטרתם מכירה ישירה עם סליקה ישראלית ומשלוחים, אנו מציעים שירות ייעודי של הקמת <a href="/services/ecommerce"><strong>חנויות איקומרס</strong></a>.</li>
            <li><strong>דף נחיתה:</strong> עמוד אחד ממוקד לקמפיין או לשירות בודד. פירוט ב<a href="/services/landing-pages"><strong>בניית דף נחיתה</strong></a>.</li>
            <li><strong>כרטיס ביקור דיגיטלי:</strong> QR וקישור לפרטי קשר. פירוט ב<a href="/services/digital-business-card"><strong>כרטיס ביקור דיגיטלי</strong></a>.</li>
            <li><strong>אתר וורדפרס:</strong> אתר על <a href="/services/wordpress"><strong>וורדפרס</strong></a> עם מערכת ניהול נוחה.</li>
            <li><strong>אתר לעורכי דין:</strong> עמודי תחומי עיסוק ופנייה מסודרת למשרד. פירוט בעמוד <a href="/services/web-development/lawyers">בניית אתר לעורך דין</a>.</li>
            <li><strong>אתר לקליניקות:</strong> עמודי טיפולים, קביעת תור וטפסים שמכבדים פרטיות.</li>
            <li><strong>אתר לרואי חשבון:</strong> עמודי שירות למשרד חשבונאות וטופס היכרות קצר.</li>
          </ul>
          <h3>מה נכלל בפרויקט הבנייה עצמו</h3>
          <p>באתר תדמית ממוקד, כשהטקסטים והתמונות זמינים, האתר מוכן ביום אחד. בהיקף הרגיל תקבלו:</p>
          <ul>
            <li><strong>אפיון ומבנה עמודים:</strong> בית, שירותים, אודות ויצירת קשר, ולפי הצורך גם פרויקטים או שאלות נפוצות.</li>
            <li><strong>עיצוב מותאם לנייד:</strong> הטלפון והוואטסאפ נשארים בהישג יד, והעמוד נקרא בלי לגלול בלי סוף.</li>
            <li><strong>בנייה וניהול תוכן:</strong> אתר מהיר עם מערכת ניהול, כדי שתוכלו לעדכן טקסט ותמונה בלי מפתח.</li>
            <li><strong>בסיס לגוגל:</strong> כותרות, מהירות ומבנה שאפשר להמשיך מהם לקידום. זה לא תחליף לקידום חודשי.</li>
            <li><strong>הדרכה בהשקה:</strong> איך מעדכנים את האתר, ומה כדאי להשאיר לנו.</li>
          </ul>
          <p>טווחי המחיר לדף נחיתה, אתר תדמית, חנות ומערכת מפורטים ב<a href="/blog/kama-oleh-bniyat-atar-2026"><strong>מדריך כמה עולה בניית אתר ב-2026</strong></a>. אנחנו לא מוסיפים כאן מספר שלא מופיע שם.</p>
          <p>כל אתר שאנו בונים מגיע מוכן להטמעה של כלי <a href="/services/analytics"><strong>אנליטיקס</strong></a>, כדי שתוכלו למדוד את הביצועים ולקבל החלטות מבוססות נתונים מהרגע הראשון.</p>
          <p><strong>האתר שלכם הוא הנכס הדיגיטלי החשוב ביותר שלכם. אל תתפשרו על פחות מהטוב ביותר.</strong></p>
          <p><strong>בין אם אתם צריכים לרענן אתר קיים או לבנות נוכחות דיגיטלית מאפס, צוות המפתחים של Top Webstack כאן כדי לבנות לכם אתר שתהיו גאים בו, והכי חשוב – אתר שעובד בשבילכם.</strong></p>
        </>
      )}
      beforeFaq={(
        <>
        <section data-reveal className="bg-gray-50 px-4 py-16 dark:bg-gray-800">
          <div className="container mx-auto max-w-3xl text-right">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">כמה עולה בניית אתר תדמית?</h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              דף נחיתה החל מ-799 ₪ ואתר תדמית החל מ-1,499 ₪ - מוכן ביום אחד. המחיר הסופי נקבע אחרי אפיון קצר לפי היקף העמודים והתוכן.
            </p>
            <a
              href="/pricing"
              className="inline-flex items-center rounded-lg bg-blue-700 px-6 py-3 text-lg font-semibold text-white hover:bg-blue-800"
            >
              למחירון בניית אתרים
            </a>
          </div>
        </section>
        <section data-reveal className="bg-white px-4 py-16 dark:bg-gray-900">
          <div className="container mx-auto max-w-3xl text-right text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">מהו אתר תדמית, ומה הוא לא</h2>
            <p className="mb-5">
              אתר תדמית הוא חלון הראווה הדיגיטלי של העסק. גולש שנכנס אליו צריך להבין בתוך דקה אם הוא במקום הנכון. לכן האתר בנוי מעמודים קצרים וברורים, לא ממאגר מאמרים ולא מקטלוג מוצרים. עמוד הבית אומר מה אתם עושים. עמוד השירותים מפרט. עמוד האודות מסביר מי עומד מאחורי העסק. עמוד יצירת הקשר נותן טלפון, וואטסאפ וטופס קצר.
            </p>
            <p className="mb-5">
              זה לא דף נחיתה. דף נחיתה הוא עמוד אחד שמכוון לפעולה אחת, בדרך כלל לקמפיין ממומן. בניית אתר תדמית מתאימה כשיש כמה שירותים, קהל שבודק אתכם לפני שהוא מתקשר, ורצון שגוגל יוכל להציג עמוד נפרד לכל נושא. זה גם לא חנות. אין עגלה, אין מלאי ואין סליקה. אם המכירה עצמה צריכה לקרות באתר, השירות הנכון הוא{' '}
              <a href="/services/ecommerce" className="font-semibold text-blue-700 underline dark:text-blue-400">חנות אונליין</a>
              .
            </p>
            <p className="mb-5">
              וזה לא אתר שנבנה &quot;על הדרך&quot; מתוך תבנית עמוסה. תבנית מוכנה מגיעה עם עשרות בלוקים שלא תשתמשו בהם, טעינה איטית בטלפון, ועיצוב שנראה כמו אתר של מישהו אחר. בבניית אתרי תדמית אנחנו מתחילים מהמסר של העסק, לא מהתבנית.
            </p>
            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900 dark:text-white">בניית אתר תדמית מול אפשרויות אחרות</h2>
            <p className="mb-5">
              בניית אתרי תדמית היא חלק מבניית אתרים בכלל, לא תחליף לה. בעמוד הזה תמצאו גם קטלוג, פורטל ומערכת. ההחלטה הפשוטה: אם המטרה היא שיבינו את העסק ויתקשרו, אתר תדמית מספיק. אם המטרה היא למכור באתר, לעדכן מאות מוצרים, או לנהל תהליך פנימי – נגיד את זה בשיחה ולא נמתח אתר תדמית מעבר למה שהוא.
            </p>
            <p className="mb-5">
              עיצוב הממשק יושב אצלנו בתוך הפרויקט, ואפשר גם להעמיק אותו כשירות{' '}
              <a href="/services/ui-design" className="font-semibold text-blue-700 underline dark:text-blue-400">עיצוב UI/UX</a>
              {' '}כשהמותג צריך שפה משלו. מהירות ואחסון נשענים על תשתית יציבה, לא על אחסון חינם שנרדם בשעות העומס.
            </p>
            <p className="mb-5">
              אנחנו לא מבטיחים &quot;עמוד ראשון בגוגל&quot; בגלל שהאתר יפה. אתר תדמית טוב נותן לגוגל עמודים ברורים ולגולש סיבה להישאר. דירוג לוקח עבודה מתמשכת, תוכן ותחרות. מי שמבטיח מקום בגוגל לפני שראה את התחום, מוכר סיפור.
            </p>
            <h2 className="mb-4 mt-12 text-3xl font-bold text-gray-900 dark:text-white">מה כדאי להכין לפני השיחה</h2>
            <p className="mb-5">
              לא צריך מצגת. מספיק רשימת שירותים, אזור העבודה, וקישור לאתר הישן אם יש. אם יש לוגו וחמש תמונות אמיתיות מהעבודה, האפיון קצר יותר. אם אין תמונות, נגיד את זה מראש ולא נמלא את האתר בתמונות גנריות שנראות כמו כל אתר אחר.
            </p>
            <p className="mb-5">
              כדאי גם להחליט מי מאשר טקסט ועיצוב. פרויקט שעובר בין שלושה אנשים בלי בעל החלטה מתעכב, גם כשהבנייה עצמה מהירה. בשיחה נשאל מי נמצא על הוואטסאפ ומי חותם על המבנה - כך האתר באמת מוכן ביום אחד.
            </p>
          </div>
        </section>
        <section data-reveal className="bg-gray-50 px-4 py-16 dark:bg-gray-800">
          <div className="container mx-auto max-w-3xl text-right">
            <h2 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
              איך בוחרים חברה לבניית אתרים
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              כשאתם משווים הצעות, כדאי לבדוק כמה דברים בסיסיים לפני שחותמים — בין אם מדובר בחברת בניית אתרים
              {' '}גדולה או בחברה לבניית אתרים שמלווה אתכם באופן אישי.
            </p>
            <ul className="mb-6 list-disc space-y-3 pr-6 text-lg text-gray-800 dark:text-gray-200">
              <li>
                <strong>תיק עבודות אמיתי:</strong> דפים שעלו לאוויר, לא רק מוקאפים. אפשר לראות דוגמאות ב
                <a href="/portfolio" className="font-semibold text-blue-700 underline dark:text-blue-400">
                  תיק העבודות
                </a>
                .
              </li>
              <li>
                <strong>ביקורות גוגל אמיתיות:</strong> דירוג וחוות דעת של לקוחות, לא ציטוטים ללא מקור. ראו את
                {' '}
                <a href="#google-reviews" className="font-semibold text-blue-700 underline dark:text-blue-400">
                  הביקורות בעמוד הזה
                </a>
                .
              </li>
              <li>
                <strong>מהירות ו-SEO מהיום הראשון:</strong> אתר שנטען מהר בנייד, עם בסיס טכני שאפשר להמשיך ממנו לקידום.
              </li>
              <li>
                <strong>מחיר ותהליך ברורים:</strong> מה כלול, מה לוח הזמנים ומה קורה אחרי אישור ההצעה — בלי הפתעות באמצע.
              </li>
              <li>
                <strong>ליווי אחרי ההשקה:</strong> הדרכה, תיקונים קטנים מהשקה ואפשרות לתחזוקה כשצריך — האתר לא נשאר לבד.
              </li>
            </ul>
          </div>
        </section>
        {children}
        </>
      )}
      features={[
        {
          icon: FaLaptopCode,
          title: 'עיצוב מותאם',
          description: 'עיצוב מודרני ומרשים',
        },
        {
          icon: FaMobileAlt,
          title: 'רספונסיביות',
          description: 'התאמה לכל המכשירים',
        },
        {
          icon: FaTachometerAlt,
          title: 'ביצועים',
          description: 'מהירות טעינה גבוהה',
        },
      ]}
      benefits={[
        'עיצוב מותאם אישית',
        'תאימות לכל המכשירים',
        'אופטימיזציה למנועי חיפוש',
        'מהירות טעינה גבוהה',
        'אבטחה מתקדמת',
        'תמיכה טכנית',
      ]}
      process={[
        {
          title: 'אפיון ואסטרטגיה',
          description: 'הגדרת צרכים ומטרות: אנו מגדירים יחד אתכם את מטרות האתר, קהל היעד, מבנה האתר (מפת אתר) והפונקציונליות הנדרשת.',
        },
        {
          title: 'עיצוב UI/UX',
          description: 'יצירת מראה ייחודי: שלב קריטי בו אנו מעצבים את חווית המשתמש והמראה הוויזואלי של האתר. שלב זה מבטיח שהאתר יהיה לא רק יפה, אלא גם קל ונוח לשימוש.',
        },
        {
          title: 'פיתוח טכני',
          description: 'בניית האתר: צוות המפתחים שלנו לוקח את העיצוב המאושר ובונה את האתר, תוך הקפדה על כל היסודות הטכניים שצוינו לעיל.',
        },
        {
          title: 'הטמעת מערכת ניהול תוכן (CMS)',
          description: 'אנו מציידים אתכם במערכת ניהול נוחה וידידותית, שתאפשר לכם לעדכן תכנים, להוסיף עמודים ולנהל את האתר באופן עצמאי. אנו מתמחים במגוון מערכות, עם דגש על וורדפרס כפתרון גמיש ופופולרי.',
        },
        {
          title: 'בדיקות והשקה',
          description: 'העלאה לאוויר: לפני שהאתר עולה לאוויר, הוא עובר סבב בדיקות קפדני על מגוון דפדפנים ומכשירים. ההשקה עצמה מתבצעת בצורה חלקה על גבי תשתיות ענן אמינות ומהירות.',
        },
        {
          title: 'הדרכה ותמיכה',
          description: 'אנו לא נעלמים לאחר ההשקה. אנו מדריכים אתכם כיצד להשתמש במערכת הניהול ומספקים תמיכה טכנית.',
        },
      ]}
      faq={[
        {
          question: 'כמה עולה לבנות אתר תדמית לעסק?',
          answer:
            'אתר תדמית במחירון של Top Webstack מתחיל מ-1,499 ₪ ומוכן ביום אחד. המחיר הסופי נקבע לפי מספר העמודים, כתיבת או הכנת התוכן, עיצוב מותאם ופונקציות מיוחדות כמו קביעת תורים או חיבור למערכות חיצוניות.',
        },
        {
          question: 'כמה זמן לוקח לבנות אתר תדמית?',
          answer:
            'אתר תדמית ממוקד ודף נחיתה מוכנים ביום אחד מרגע קבלת החומרים והאישור באפיון. בפרויקטים מורכבים יותר או כשנדרשת כתיבת תוכן מלאה ואינטגרציות מיוחדות, לוח הזמנים מוגדר מראש באפיון.',
        },
        {
          question: 'מה ההבדל בין אתר תדמית לדף נחיתה?',
          answer:
            'אתר תדמית (החל מ-1,499 ₪, מוכן ביום אחד) כולל כמה עמודים שמציגים את המותג, השירותים והניסיון של העסק ומותאם לקידום בגוגל. דף נחיתה (/services/landing-pages) הוא עמוד אחד ממוקד להמרה בקמפיין ממומן, במחיר התחלתי החל מ-799 ₪ ומוכן ביום אחד.',
        },
        {
          question: 'האם האתר יהיה מותאם לנייד?',
          answer: 'כן, כל האתרים שלנו מפותחים בגישת Mobile First ומותאמים לכל סוגי המכשירים.',
        },
        {
          question: 'האם אתם מספקים אחסון לאתר?',
          answer: 'כן, אנחנו מציעים חבילות אחסון מאובטחות ומהירות, כולל גיבויים ותחזוקה שוטפת.',
        },
      ]}
      portfolio={projects.map((project) => ({
        image: project.image || FALLBACK_IMAGE,
        title: project.name,
        description: project.description || '',
        link: `/portfolio/${project.slug}`,
      }))}
      beforeCta={(
        <>
          <section id="google-reviews" data-reveal className="scroll-mt-24 px-4 py-16">
            <div className="container mx-auto max-w-5xl">
              <GoogleReviews heading="מה הלקוחות אומרים" reviews={WEB_DEVELOPMENT_SERVICE_PAGE_REVIEWS} />
            </div>
          </section>
          <LeadFormSection formName="web_development_page" />
        </>
      )}
    />
  );
}
