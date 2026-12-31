import Link from 'next/link';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../../lib/seo';
import { getPublishedPortfolioProjects } from '../../../lib/website-projects';
import Hero3D from '../../components/hero3d/Hero3D';
import GoogleReviews from '../../components/GoogleReviews';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import FaqTopicMoreLink from '../../components/FaqTopicMoreLink';
import { SEO_SERVICE_PAGE_REVIEWS } from '../../../lib/reviews';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';

const INCLUDED = [
  {
    title: 'מחקר מילות מפתח',
    description: 'זיהוי הביטויים שהלקוחות שלכם מחפשים בגוגל, לפי כוונת חיפוש ורלוונטיות לעסק.',
  },
  {
    title: 'אופטימיזציה טכנית',
    description: 'שיפור מהירות, מבנה אתר, נתונים מובנים (Schema) והתאמה לנייד – הבסיס שגוגל אוהב.',
  },
  {
    title: 'תוכן ואופטימיזציית עמודים',
    description: 'שיפור כותרות, תיאורים ותוכן העמודים כך שיענו על השאלות של קהל היעד.',
  },
  {
    title: 'בניית סמכות (קישורים)',
    description: 'השגת קישורים רלוונטיים ואיכותיים, ללא שיטות מסוכנות שעלולות לפגוע באתר.',
  },
  {
    title: 'קידום מקומי',
    description: 'אופטימיזציה לחיפושים מקומיים ולפרופיל Google Business, לעסקים שמשרתים אזור גיאוגרפי.',
  },
  {
    title: 'מדידה ודיווח',
    description: 'מעקב אחר דירוגים, תנועה אורגנית והמרות, עם דיווח שקוף על מה שנעשה ומה הלאה.',
  },
];

const PROCESS = [
  { title: 'אבחון ומחקר', description: 'ניתוח האתר, המתחרים ומילות המפתח הרלוונטיות.' },
  { title: 'אסטרטגיה', description: 'בניית תוכנית עבודה לפי סדר עדיפויות ויעדים ברורים.' },
  { title: 'יישום', description: 'תיקונים טכניים, שיפור תוכן ובניית סמכות לאורך זמן.' },
  { title: 'מדידה ושיפור', description: 'מעקב אחר התוצאות ועדכון האסטרטגיה בהתאם לנתונים.' },
];

const PRICE_FACTORS = [
  {
    title: 'תחרותיות התחום',
    description: 'ככל שיש יותר מתחרים חזקים בגוגל, נדרשת עבודה רחבה ועקבית יותר.',
  },
  {
    title: 'מצב האתר כיום',
    description: 'אתר איטי, עם בעיות טכניות או בלי עמודי שירות ברורים, דורש עבודת תשתית לפני שמתחילים לצמוח.',
  },
  {
    title: 'היקף האתר ומספר השירותים',
    description: 'כמה עמודים צריך לשפר או לכתוב, וכמה נושאים צריך לכסות.',
  },
  {
    title: 'אזורי פעילות',
    description: 'קידום מקומי לעיר אחת שונה מקידום ארצי או מכמה אזורים.',
  },
  {
    title: 'תוכן',
    description: 'כמות התוכן ואיכותו, כולל מאמרים, מדריכים ותשובות לשאלות של לקוחות.',
  },
  {
    title: 'נראות במנועי AI',
    description:
      'האם העבודה כוללת גם התאמה להופעה בתשובות של ChatGPT, Gemini ו-Google AI Overviews.',
  },
];

const FAQ = [
  {
    question: 'איך בוחרים חברת קידום אתרים?',
    answer:
      'בדקו שקיפות בדיווחים וגישה מלאה ל-Search Console, מחקר מילות מפתח שמבוסס על כוונת רכישה, וניסיון מוכח בנישה דומה. התרחקו מהבטחות למיקום ראשון בגוגל או מהתחייבות למועד קבוע, כי אף חברה לא שולטת באלגוריתם.',
  },
  {
    question: 'תוך כמה זמן רואים תוצאות מקידום אורגני?',
    answer:
      'קידום אורגני הוא תהליך הדרגתי, לא קמפיין מיידי. הקצב מושפע ממצב האתר הטכני, איכות התוכן, סמכות הדומיין ורמת התחרות בתחום. בשיחת ייעוץ בודקים מה מצב האתר ומה סדר העדיפויות, בלי להבטיח תוצאה מראש.',
  },
  {
    question: 'מה ההבדל בין קידום אורגני לקידום ממומן?',
    answer:
      'קידום אורגני בונה נכס לטווח ארוך שמביא תנועה בלי תשלום על כל קליק. קידום ממומן (/services/ppc) מביא חשיפה ופניות מיידיות כל עוד התקציב פעיל. הרבה עסקים משלבים ביניהם: ממומן לפניות מהירות, ואורגני לבניית סמכות מצטברת.',
  },
  {
    question: 'מה כולל שירות קידום אתרים אצל חברה לקידום אורגני?',
    answer:
      'שירות קידום אתרים אצל חברה לקידום אורגני כולל מחקר ביטויים שהלקוחות באמת מקלידים, תיקונים טכניים, שיפור העמודים הקיימים ומדידה של פניות. לא מוכרים מיקום בגוגל. אחרי שיחת ייעוץ חינם אומרים מה כדאי לעשות קודם ומה אפשר לדחות.',
  },
  {
    question: 'אפשר להתחיל בקידום אורגני בלי לבנות אתר חדש?',
    answer:
      'אם יש אתר שאפשר לסרוק ולתקן, כן. אם הוא איטי או בלי עמוד שירות ברור, לפעמים עדיף קודם אתר שמסביר את העסק, ואז קידום. נגיד את זה בשיחה, לא נמכור אתר כשאין בו צורך.',
  },
];

export default async function SeoServicePage() {
  const projects = await getPublishedPortfolioProjects('seo', 1);
  const projectImage = projects.find((project) => project.image && !project.image.endsWith('.svg'))?.image;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/seo`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'קידום אתרים אורגני (SEO)',
    name: 'קידום אתרים (SEO)',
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
        theme="seo"
        title="קידום אתרים בגוגל (SEO) לעסקים"
        priceLine="קידום אורגני (SEO / GEO) החל מ-999 ₪ לחודש"
        subtitle="שירותי SEO מקצועיים שמביאים לעסק שלכם תנועה איכותית ולקוחות מגוגל - לאורך זמן."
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
            <h2 className="t8-h8">מה זה שירותי SEO?</h2>
            <p className="t8-p8">
              Top Webstack היא חברה לקידום אתרים שעובדת עם עסקים על שירותי SEO מקצועיים — מחקר,
              אופטימיזציה טכנית, תוכן ומדידה. קידום אתרים בגוגל הוא תהליך של שיפור האתר והתוכן כדי שהעסק
              יופיע גבוה יותר בתוצאות החיפוש. בניגוד לקידום ממומן, התנועה ממשיכה להגיע לאורך זמן
              גם מבלי לשלם על כל קליק. להגדרה קצרה קראו{' '}
              <Link href="/blog/mh-zh-kydvm-avrgny">
                מה זה קידום אורגני
              </Link>
              .
            </p>
          </div>
          <p className="t8-p8 t8-mt8">
            רוצים טיפים מעשיים להתחלה? קראו את המדריך שלנו:{' '}
            <Link href="/blog/seo-tips-google-ranking-guide">
              טיפים לקידום אתרים בגוגל
            </Link>
            , את{' '}
            <Link href="/blog/mh-zh-seo">
              מדריך SEO למתחילים
            </Link>
            {' '}ואת{' '}
            <Link href="/blog/ayk-lbchvr-chbrt-kydvm-atrym">
              איך לבחור חברת קידום אתרים
            </Link>
            . לחיפוש במנועי שיחה:{' '}
            <Link href="/services/aeo-geo">
              קידום במנועי AI
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך לבחור חברה לשירותי SEO</h2>
          <ul className="t8-ul8">
            <li>דיווח שקוף וקבוע — מה נעשה, מה השתנה, ומה היעדים להמשך (בלי הבטחות דירוג).</li>
            <li>גישה משולבת: SEO טכני, תוכן איכותי וחיזוק סמכות — לא קיצורי דרך חד-פעמיים.</li>
            <li>ניסיון בשוק הישראלי, בעברית ובקידום מקומי כשהעסק תלוי באזור גיאוגרפי.</li>
            <li>יעדים מדידים: תנועה אורגנית, פניות והמרות — לא רק מיקום של ביטוי בודד.</li>
            <li>התאמה לתחרות בתחום ולמשאבים של העסק, עם ציפיות ריאליות לטווח הארוך.</li>
          </ul>
          <p className="t8-p8 t8-mt8">
            להעמקה:{' '}
            <Link href="/blog/ayk-lbchvr-chbrt-kydvm-atrym">
              איך לבחור חברת קידום אתרים
            </Link>
            ,{' '}
            <Link href="/blog/mh-zh-seo">
              מדריך SEO למתחילים
            </Link>
            {' '}ו{' '}
            <Link href="/blog/seo-tips-google-ranking-guide">
              טיפים לקידום אתרים בגוגל
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">מה כולל שירות קידום אתרים</h2>
          <div className="t8-g8 t8-g8-3">
            {INCLUDED.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">למי מתאים קידום אורגני?</h2>
          <ul className="t8-ul8">
            <li>עסקים שרוצים להגיע ללקוחות שכבר מחפשים את השירות או המוצר שלהם בגוגל.</li>
            <li>עסקים מקומיים שרוצים להופיע בחיפושים באזור שלהם ובמפות גוגל.</li>
            <li>חנויות אונליין שרוצות תנועה אורגנית לעמודי קטגוריה ומוצר.</li>
            <li>עסקים שמעדיפים לבנות נכס דיגיטלי לטווח ארוך לצד פעילות שיווקית אחרת.</li>
          </ul>
        </div>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">
            קידום אתרים לעסקים בצפון, בשרון ובמרכז
          </h2>
          <p className="t8-p8 t8-ctr8">
            Top Webstack עובדת מפרדס חנה עם עסקים בחיפה והקריות, יקנעם, עפולה והעמק, זכרון יעקב
            וחדרה. קידום אתרים בצפון כולל מחקר מקומי, פרופיל Google Business Profile ומפות, ותוכן
            על אזור השירות האמיתי.
          </p>
          <p className="t8-p8 t8-ctr8">
            לכל אזור תמצאו עמוד שירות משלו, עם מידע שרלוונטי לעסקים באותו אזור.
          </p>
          <div className="t8-g8 t8-g8-2">
            <Link href="/services/bniyat-atarim-haifa"
              className="t8-c6 t8-c8"
            >
              <h3 className="t8-h38">בניית אתרים בחיפה והקריות</h3>
              <p>
                לעסקים בכרמל, בהדר, בנמל ובקריות — אתר ברור ואזור שירות מדויק, כבסיס לקידום מקומי.
              </p>
            </Link>
            <Link href="/services/bniyat-atarim-hadera"
              className="t8-c6 t8-c8"
            >
              <h3 className="t8-h38">בניית אתרים בחדרה וגבעת אולגה</h3>
              <p>
                בעלי מקצוע, קליניקות ומשרדים בחדרה ובאזור התעשייה — נוכחות מקומית שאפשר לקדם בגוגל.
              </p>
            </Link>
            <Link href="/services/bniyat-atarim-pardes-hana"
              className="t8-c6 t8-c8"
            >
              <h3 className="t8-h38">בניית אתרים בפרדס חנה-כרכור</h3>
              <p>
                הסוכנות יושבת כאן. אתר לעסק מקומי, עם פרופיל גוגל ועמודי שירות שמדברים על היישוב.
              </p>
            </Link>
            <Link href="/services/bniyat-atarim-afula"
              className="t8-c6 t8-c8"
            >
              <h3 className="t8-h38">בניית אתרים בעפולה ובעמק</h3>
              <p>
                עסקים בעפולה ובעמק יזרעאל — ליווי מרחוק מפרדס חנה, ואתר שמתאים לחיפוש באזור.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">תהליך העבודה על קידום האתר בגוגל</h2>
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
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך מודדים תוצאות?</h2>
          <p className="t8-p8">
            אנחנו עובדים בשקיפות מלאה. ההתקדמות נמדדת לפי דירוג מילות המפתח המרכזיות, כמות
            התנועה האורגנית לאתר, מדדי חוויית המשתמש (כולל Core Web Vitals), ובעיקר לפי כמות
            הפניות וההמרות שמגיעות מחיפוש אורגני. אנחנו משתמשים ב-Google Search Console
            וב-Google Analytics, ולא מבטיחים מיקומים או מועדים שאיננו שולטים בהם.
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">כמה עולה קידום אתרים</h2>
          <p className="t8-p8">
            ניהול קידום אתרים אורגני מתחיל מ-999 ₪ לחודש. ההצעה המדויקת נבנית אחרי ניתוח של האתר ושל המתחרים,
            ולכן שני עסקים באותו תחום יכולים לקבל הצעות שונות. אלה הגורמים המרכזיים שמשפיעים:
          </p>
          <div className="t8-g8 t8-g8-3">
            {PRICE_FACTORS.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <p className="t8-p8 t8-mt8">
            אחרי שיחת ייעוץ חינם תקבלו הצעה מותאמת להיקף שלכם, עם סדר עדיפויות ברור: מה עושים קודם
            ומה אפשר לדחות.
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
          <FaqTopicMoreLink servicePath="/services/seo" />
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8 t8-tight">
        <p>
          קשור:{' '}
          <Link href="/services/local-seo">קידום אתרים לוקאלי</Link> ·{' '}
          <Link href="/services/ppc">קידום ממומן (PPC)</Link> ·{' '}
          <Link href="/services/aeo-geo">קידום במנועי AI (AEO/GEO)</Link>
        </p>
      </section>

      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w">
          <GoogleReviews heading="מה הלקוחות אומרים" reviews={SEO_SERVICE_PAGE_REVIEWS} />
        </div>
      </section>

      <ServiceCtaBanner serviceKey="seo" image={projectImage} imageAlt="פרויקט קידום אתרים" />
    </div>
  );
}
