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
    question: 'מה זה קידום אתרים (SEO)?',
    answer:
      'קידום אתרים אורגני (SEO) הוא תהליך של שיפור האתר והתוכן כדי להופיע גבוה יותר בתוצאות החיפוש הטבעיות (הלא ממומנות) של גוגל, ולהביא תנועה איכותית של גולשים שמחפשים את מה שאתם מציעים.',
  },
  {
    question: 'כמה זמן לוקח לראות תוצאות?',
    answer:
      'קידום אורגני הוא תהליך ארוך טווח. בדרך כלל רואים שיפורים הדרגתיים לאורך מספר חודשים, כשהקצב תלוי בתחרותיות התחום, במצב האתר הנוכחי ובהיקף העבודה. איננו מבטיחים מיקום או מועד ספציפי – גוגל לא מאפשר זאת.',
  },
  {
    question: 'איך מודדים הצלחה בקידום אורגני?',
    answer:
      'לפי שיפור בדירוג מילות המפתח המרכזיות, גידול בתנועה האורגנית לאתר, שיפור במדדי חוויית המשתמש (כולל Core Web Vitals), ובעיקר עלייה בכמות הפניות וההמרות שמגיעות מחיפוש אורגני.',
  },
  {
    question: 'מה ההבדל בין קידום אורגני לקידום ממומן?',
    answer:
      'קידום אורגני בונה נכס לטווח ארוך ומביא תנועה מתמשכת ללא תשלום לכל קליק, אבל לוקח זמן. קידום ממומן (PPC) מביא תנועה כמעט מיידית אך נפסק כשמפסיקים לשלם. לרוב מומלץ לשלב בין השניים.',
  },
  {
    question: 'מה כולל קידום אורגני אצל Top Webstack?',
    answer:
      'מחקר ביטויים שהלקוחות באמת מקלידים, תיקונים טכניים, שיפור העמודים הקיימים ומדידה של פניות. לא מוכרים מיקום בגוגל. אחרי שיחת ייעוץ חינם אומרים מה כדאי לעשות קודם ומה אפשר לדחות.',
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
    <div className="min-h-screen bg-white" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero3D
        theme="seo"
        title="קידום אתרים מקצועי ושירותי SEO לעסקים"
        subtitle="שירותי SEO מקצועיים שמביאים לעסק שלכם תנועה איכותית ולקוחות מגוגל – לאורך זמן."
        align="center"
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לייעוץ והצעת מחיר', variant: 'secondary' },
        ]}
      />

      {/* Intro */}
      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <div className="rounded-xl border-r-4 border-green-600 bg-green-50 p-6">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">מה זה שירותי SEO?</h2>
            <p className="text-lg leading-relaxed text-gray-800">
              Top Webstack היא חברה לקידום אתרים שעובדת עם עסקים על שירותי SEO מקצועיים — מחקר,
              אופטימיזציה טכנית, תוכן ומדידה. שירותי SEO הם תהליך של שיפור האתר והתוכן כדי שהעסק
              יופיע גבוה יותר בתוצאות החיפוש. בניגוד לקידום ממומן, התנועה ממשיכה להגיע לאורך זמן
              גם מבלי לשלם על כל קליק. להגדרה קצרה קראו{' '}
              <Link href="/blog/mh-zh-kydvm-avrgny" className="text-green-700 underline">
                מה זה קידום אורגני
              </Link>
              .
            </p>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-gray-700">
            רוצים טיפים מעשיים להתחלה? קראו את המדריך שלנו:{' '}
            <Link href="/blog/seo-tips-google-ranking-guide" className="text-green-700 underline">
              טיפים לקידום אתרים בגוגל
            </Link>
            , את{' '}
            <Link href="/blog/mh-zh-seo" className="text-green-700 underline">
              מדריך SEO למתחילים
            </Link>
            {' '}ואת{' '}
            <Link href="/blog/ayk-lbchvr-chbrt-kydvm-atrym" className="text-green-700 underline">
              איך לבחור חברת קידום אתרים
            </Link>
            . לחיפוש במנועי שיחה:{' '}
            <Link href="/services/aeo-geo" className="text-green-700 underline">
              קידום במנועי AI
            </Link>
            .
          </p>
        </div>
      </section>

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">איך לבחור חברה לשירותי SEO</h2>
          <ul className="list-disc space-y-3 pr-6 text-lg text-gray-700">
            <li>דיווח שקוף וקבוע — מה נעשה, מה השתנה, ומה היעדים להמשך (בלי הבטחות דירוג).</li>
            <li>גישה משולבת: SEO טכני, תוכן איכותי וחיזוק סמכות — לא קיצורי דרך חד-פעמיים.</li>
            <li>ניסיון בשוק הישראלי, בעברית ובקידום מקומי כשהעסק תלוי באזור גיאוגרפי.</li>
            <li>יעדים מדידים: תנועה אורגנית, פניות והמרות — לא רק מיקום של ביטוי בודד.</li>
            <li>התאמה לתחרות בתחום ולמשאבים של העסק, עם ציפיות ריאליות לטווח הארוך.</li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed text-gray-700">
            להעמקה:{' '}
            <Link href="/blog/ayk-lbchvr-chbrt-kydvm-atrym" className="text-green-700 underline">
              איך לבחור חברת קידום אתרים
            </Link>
            ,{' '}
            <Link href="/blog/mh-zh-seo" className="text-green-700 underline">
              מדריך SEO למתחילים
            </Link>
            {' '}ו{' '}
            <Link href="/blog/seo-tips-google-ranking-guide" className="text-green-700 underline">
              טיפים לקידום אתרים בגוגל
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What's included */}
      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">מה כולל השירות</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">למי מתאים קידום אורגני?</h2>
          <ul className="list-disc space-y-2 pr-6 text-lg text-gray-700">
            <li>עסקים שרוצים להגיע ללקוחות שכבר מחפשים את השירות או המוצר שלהם בגוגל.</li>
            <li>עסקים מקומיים שרוצים להופיע בחיפושים באזור שלהם ובמפות גוגל.</li>
            <li>חנויות אונליין שרוצות תנועה אורגנית לעמודי קטגוריה ומוצר.</li>
            <li>עסקים שמעדיפים לבנות נכס דיגיטלי לטווח ארוך לצד פעילות שיווקית אחרת.</li>
          </ul>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
            קידום אתרים לעסקים בצפון, בשרון ובמרכז
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-center text-lg leading-relaxed text-gray-700">
            Top Webstack עובדת מפרדס חנה עם עסקים בצפון, בשרון ובמרכז: מחקר מקומי, נוכחות בגוגל
            ומפות, ותוכן שמדבר על אזור השירות האמיתי. לכל יישוב יש עמוד שירות נפרד — לא העתק של
            אותו טקסט עם שם עיר אחר.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/services/bniyat-atarim-haifa"
              className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="mb-2 text-xl font-semibold text-gray-900">בניית אתרים בחיפה והקריות</h3>
              <p className="text-gray-600">
                לעסקים בכרמל, בהדר, בנמל ובקריות — אתר ברור ואזור שירות מדויק, כבסיס לקידום מקומי.
              </p>
            </Link>
            <Link
              href="/services/bniyat-atarim-hadera"
              className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="mb-2 text-xl font-semibold text-gray-900">בניית אתרים בחדרה וגבעת אולגה</h3>
              <p className="text-gray-600">
                בעלי מקצוע, קליניקות ומשרדים בחדרה ובאזור התעשייה — נוכחות מקומית שאפשר לקדם בגוגל.
              </p>
            </Link>
            <Link
              href="/services/bniyat-atarim-pardes-hana"
              className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="mb-2 text-xl font-semibold text-gray-900">בניית אתרים בפרדס חנה-כרכור</h3>
              <p className="text-gray-600">
                הסוכנות יושבת כאן. אתר לעסק מקומי, עם פרופיל גוגל ועמודי שירות שמדברים על היישוב.
              </p>
            </Link>
            <Link
              href="/services/bniyat-atarim-afula"
              className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="mb-2 text-xl font-semibold text-gray-900">בניית אתרים בעפולה ובעמק</h3>
              <p className="text-gray-600">
                עסקים בעפולה ובעמק יזרעאל — ליווי מרחוק מפרדס חנה, ואתר שמתאים לחיפוש באזור.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">תהליך העבודה על קידום האתר בגוגל</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {PROCESS.map((step, index) => (
              <div key={step.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-green-600 font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How results are measured */}
      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">איך מודדים תוצאות?</h2>
          <p className="text-lg leading-relaxed text-gray-700">
            אנחנו עובדים בשקיפות מלאה. ההתקדמות נמדדת לפי דירוג מילות המפתח המרכזיות, כמות
            התנועה האורגנית לאתר, מדדי חוויית המשתמש (כולל Core Web Vitals), ובעיקר לפי כמות
            הפניות וההמרות שמגיעות מחיפוש אורגני. אנחנו משתמשים ב-Google Search Console
            וב-Google Analytics, ולא מבטיחים מיקומים או מועדים שאיננו שולטים בהם.
          </p>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">כמה עולה קידום אתרים</h2>
          <p className="mx-auto mb-10 max-w-3xl text-right text-lg leading-relaxed text-gray-700">
            לקידום אתרים אין מחיר קבוע שמתאים לכל עסק. ההצעה נבנית אחרי ניתוח של האתר ושל המתחרים,
            ולכן שני עסקים באותו תחום יכולים לקבל הצעות שונות. אלה הגורמים המרכזיים שמשפיעים:
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRICE_FACTORS.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-right text-lg leading-relaxed text-gray-700">
            אחרי שיחת ייעוץ חינם תקבלו הצעה מותאמת להיקף שלכם, עם סדר עדיפויות ברור: מה עושים קודם
            ומה אפשר לדחות.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">שאלות נפוצות</h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <div key={item.question} className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.question}</h3>
                <p className="text-gray-700">{item.answer}</p>
              </div>
            ))}
          </div>
          <FaqTopicMoreLink servicePath="/services/seo" />
        </div>
      </section>

      <section data-reveal className="px-4 pb-4 text-center">
        <p className="text-gray-600">
          קשור:{' '}
          <Link href="/services/local-seo" className="underline">קידום אתרים לוקאלי</Link> ·{' '}
          <Link href="/services/ppc" className="underline">קידום ממומן (PPC)</Link> ·{' '}
          <Link href="/services/aeo-geo" className="underline">קידום במנועי AI (AEO/GEO)</Link>
        </p>
      </section>

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <GoogleReviews heading="מה הלקוחות אומרים" reviews={SEO_SERVICE_PAGE_REVIEWS} />
        </div>
      </section>

      <ServiceCtaBanner serviceKey="seo" image={projectImage} imageAlt="פרויקט קידום אתרים" />
    </div>
  );
}
