import Link from 'next/link';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../lib/seo';
import Hero3D from '../components/hero3d/Hero3D';
import LeadFormSection from '../components/LeadFormSection';
import { PackageCard } from '../components/ServicePricing';
import { t } from '../t8/cx';
import { PricingStage } from '../components/hero3d/stages';
import { Accordion, Band, BandHead, Card, Grid } from '../t8/inner';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PRICING_ADDONS,
  PRICING_PACKAGES,
  whatsappUrl,
} from '../../lib/pricing';

const FAQ = [
  {
    question: 'כמה עולה לבנות אתר לעסק קטן?',
    answer:
      'אצלנו יש שני מסלולי פתיחה שקופים שמוכנים ביום אחד: דף נחיתה החל מ-799 ₪ לעסק שצריך עמוד ממוקד לקמפיין, ואתר תדמית החל מ-1,499 ₪ לעסק שצריך נוכחות מלאה עם כמה עמודים. המחיר הסופי נקבע אחרי שיחת אפיון קצרה.',
  },
  {
    question: 'מה כלול במחיר בניית האתר?',
    answer:
      'כל חבילה כוללת עיצוב מותאם למותג, התאמה מלאה לנייד, תשתית SEO בסיסית, טופס יצירת קשר וחיבור לוואטסאפ. דומיין על שם העסק נרשם אצלכם, ותוספות כמו תוכן או תחזוקה מוגדרות בנפרד מראש.',
  },
  {
    question: 'תוך כמה זמן האתר מוכן?',
    answer:
      'דף נחיתה ואתר תדמית לעסק מוכנים ביום אחד מרגע קבלת החומרים והאפיון הקצר. חנויות אונליין ומערכות מותאמות נבנות לפי לוח זמנים שמוגדר באפיון.',
  },
];

const COMPARISON_ROWS: { feature: string; values: string[] }[] = [
  { feature: 'היקף', values: ['עמוד אחד', 'עד 6-8 עמודים', 'עד כ-50 מוצרים', 'לפי אפיון'] },
  { feature: 'זמן אספקה', values: ['מוכן ביום אחד', 'מוכן ביום אחד', 'לפי אפיון', 'לפי אפיון'] },
  { feature: 'פלטפורמה', values: ['לפי הצורך', 'Next.js או וורדפרס', 'חנות מלאה', 'פיתוח מותאם'] },
  { feature: 'עיצוב ייחודי', values: ['כן', 'כן', 'כן', 'כן'] },
  { feature: 'מובייל', values: ['כן', 'כן', 'כן', 'כן'] },
  { feature: 'טופס + וואטסאפ', values: ['כן', 'כן', 'כן', 'לפי אפיון'] },
  { feature: 'SEO טכני', values: ['בסיס', 'כן, כולל LocalBusiness ו-FAQ', 'כן, כולל SEO למוצרים', 'לפי אפיון'] },
  { feature: 'מוכנות לחיפוש AI / GEO', values: ['-', 'כן', 'כן', 'לפי אפיון'] },
  { feature: 'סליקה ישראלית ומשלוחים', values: ['-', '-', 'כן', 'לפי אפיון'] },
  { feature: 'מחיר התחלתי', values: ['החל מ-799 ₪', 'החל מ-1,499 ₪', 'החל מ-2,999 ₪', 'החל מ-4,999 ₪'] },
];

const PRICE_FACTORS = [
  {
    title: 'מספר העמודים והיקף התוכן',
    text: 'עמודים נוספים, גלריות ארוכות או תוכן שעדיין לא מוכן משנים את היקף העבודה.',
  },
  {
    title: 'פונקציות מיוחדות',
    text: 'קביעת תורים, אזור אישי, טפסי הצעת מחיר מורכבים או חיבור ל-CRM משנים את ההיקף.',
  },
  {
    title: 'עיצוב והתאמה למותג',
    text: 'עיצוב ייחודי כלול בחבילות. שפה גרפית מורכבת או עיצוב מחדש של זהות המותג מתומחרים בנפרד אם צריך.',
  },
  {
    title: 'חנות מעבר לכ-50 מוצרים',
    text: 'החנות ההתחלתית כוללת עד כ-50 מוצרים. קטלוג גדול יותר, וריאציות ומלאי מורכב מייקרים את הפרויקט.',
  },
  {
    title: 'מי כותב את הטקסטים',
    text: 'אם תעבירו תוכן מוכן, העלות נשארת בחבילה. כתיבה על ידינו היא 149-249 ₪ לעמוד.',
  },
  {
    title: 'לוח זמנים',
    text: 'דף נחיתה ואתר תדמית מוכנים ביום אחד כשהחומרים זמינים. בחנות או במערכת מורכבת לוח זמנים מואץ מתואם מראש.',
  },
];

export default function PricingPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/pricing`;

  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'בניית אתרים',
    serviceType: 'בניית אתרים',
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
    offers: PRICING_PACKAGES.map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      description: pkg.summary,
      url: pageUrl,
      price: String(pkg.startingPrice),
      priceCurrency: 'ILS',
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: String(pkg.startingPrice),
        priceCurrency: 'ILS',
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className={t('tpl')} dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Hero3D
        theme="pricing"
        title="מחירון בניית אתרים"
        subtitle="תשובה ישירה לשאלה כמה עולה לבנות אתר? המחירים למטה הם מחירי פתיחה, ומתאימים לעסקים קטנים ובינוניים בישראל."
        align="center"
        ctas={[
          { href: '/contact', label: 'קבלו הצעת מחיר' },
          { href: '/services/web-development', label: 'בניית אתרים', variant: 'secondary' },
        ]}
        stage={<PricingStage />}
      />

      <Band tone="wt" sheet>
        <BandHead index={1} title="כמה עולה לבנות אתר?" />
        <div className={t('txt8 pz8')}>
          <p>ב-Top Webstack בפרדס חנה, בניית אתר מתחילה במחירים האלה:</p>
          <ul className={t('pl8')}>
            <li>
              <strong>דף נחיתה</strong> - החל מ-799 ₪ (מוכן ביום אחד)
            </li>
            <li>
              <strong>אתר תדמית</strong> עד 6-8 עמודים ב-Next.js או בוורדפרס - החל מ-1,499 ₪ (מוכן ביום אחד)
            </li>
            <li>
              <strong>חנות אונליין</strong> - החל מ-2,999 ₪
            </li>
            <li>
              <strong>פיתוח מותאם / מערכת / פורטל</strong> - החל מ-4,999 ₪, לפי אפיון
            </li>
            <li>
              <strong>כרטיס ביקור דיגיטלי</strong> - החל מ-399 ₪ (מוכן ביום אחד)
            </li>
          </ul>
          <p>
            אלה לא מחירים סגורים בלי גמישות. אחרי שיחת אפיון קצרה תקבלו הצעה מדויקת להיקף שלכם.
            אפשר להתקשר ל-{PHONE_DISPLAY} או{' '}
            <Link href="/contact">להשאיר פרטים בעמוד יצירת הקשר</Link>
            .
          </p>
        </div>
      </Band>

      <Band tone="mi">
        <BandHead index={2} title="חבילות בניית אתרים" />
        <div className={t('ru7 rz')}>
          <div className={t('scale')} aria-hidden="true">
            <i />
          </div>
          <div className={t('rcs')}>
            {PRICING_PACKAGES.map((pkg, i) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                i={i}
                more={{ href: pkg.serviceHref, label: `עוד על ${pkg.serviceLabel}` }}
              />
            ))}
          </div>
        </div>
        <article className={t('ap8')}>
          <div className={t('apt8')}>
            <h3>אפליקציות לעסקים</h3>
            <p className={t('price')}>מחיר לפי פרויקט</p>
            <p>בהתאם לפיצ׳רים; ייעוץ ללא עלות.</p>
          </div>
          <ul className={t('pl8')}>
            <li>היקף לפי פלטפורמות, מסכים ופיצ׳רים</li>
            <li>הצעה אחרי שיחת אפיון, בלי מחירון קבוע</li>
          </ul>
          <div className={t('apb8')}>
            <a
              href={whatsappUrl('שלום, אשמח לשיחת ייעוץ על פיתוח אפליקציה.')}
              target="_blank"
              rel="noopener noreferrer"
              data-package-name="אפליקציות לעסקים"
              data-cta-location="pricing"
              className={t('btn nv')}
            >
              וואטסאפ: <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
            </a>
            <Link
              href="/contact"
              data-cta="true"
              data-package-name="אפליקציות לעסקים"
              data-cta-location="pricing"
              className={t('btn ol')}
            >
              השאירו פרטים
            </Link>
            <Link href="/services/mobile-apps" className={t('rcm8')}>
              עוד על פיתוח אפליקציות
            </Link>
          </div>
        </article>
        <div className={t('shp8')}>
          <h3>כמה עולה חנות אינטרנטית?</h3>
          <p>
            חנות אונליין מתחילה מ-2,999 ₪ לעד כ-50 מוצרים עם סליקה ישראלית ומשלוחים.
            המחיר המדויק תלוי במספר המוצרים, בחיבורים למלאי או למשלוחים ובעיצוב הקטלוג - אחרי אפיון קצר תקבלו הצעת מחיר מותאמת.
            לפירוט על הקמה וסליקה ראו{' '}
            <Link href="/services/ecommerce">בניית חנות אינטרנטית</Link>
            .
          </p>
        </div>
      </Band>

      <Band tone="wt">
        <BandHead index={3} title="השוואת חבילות" />
        <div className={t('tw8')} role="region" aria-label="השוואת חבילות" tabIndex={0}>
          <table className={t('tb8 cmp8')}>
            <thead>
              <tr>
                <th>מה כלול</th>
                {PRICING_PACKAGES.map((pkg) => (
                  <th key={pkg.id}>{pkg.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <th>{row.feature}</th>
                  {row.values.map((value, valueIndex) => (
                    <td key={`${row.feature}-${valueIndex}`}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band tone="mi">
        <BandHead index={4} title="מה משפיע על המחיר" />
        <Grid cols={3}>
          {PRICE_FACTORS.map((item, i) => (
            <Card key={item.title} n={i + 1} title={item.title}>
              <p>{item.text}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="wt">
        <BandHead
          index={5}
          title="עלויות שוטפות ותוספות"
          side="בניית האתר היא עלות חד-פעמית. אלה השירותים הנפרדים שאפשר להוסיף:"
        />
        <div className={t('tw8')} role="region" aria-label="עלויות שוטפות ותוספות" tabIndex={0}>
          <table className={t('tb8 add8')}>
            <thead>
              <tr>
                <th>תוספת</th>
                <th>מחיר</th>
                <th>מה זה כולל</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_ADDONS.map((addon) => (
                <tr key={addon.name}>
                  <td className={t('nm8')}>{addon.name}</td>
                  <td className={t('pr8')}>{addon.priceLabel}</td>
                  <td>{addon.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band tone="dk">
        <BandHead
          title="רוצים לראות עבודות או להעמיק בשירות?"
          side="המחירון משלים את דפי השירות. אפשר לעבור לדוגמאות או לקרוא מה כולל כל סוג אתר:"
        />
        <ul className={t('chips6 big lnk8')}>
          <li><Link href="/portfolio">תיק עבודות</Link></li>
          <li><Link href="/services/web-development">בניית אתרים</Link></li>
          <li><Link href="/services/wordpress">אתרי וורדפרס</Link></li>
          <li><Link href="/services/ecommerce">חנויות אונליין</Link></li>
          <li><Link href="/services/software-development">פיתוח מערכות</Link></li>
          <li><Link href="/services/landing-pages">בניית דף נחיתה</Link></li>
          <li><Link href="/services/crm">מערכת CRM מותאמת</Link></li>
          <li><Link href="/services/local-seo">קידום אתרים לוקאלי</Link></li>
          <li><Link href="/services/bniyat-atarim-pardes-hana">בניית אתרים בפרדס חנה</Link></li>
        </ul>
      </Band>

      <Band tone="wt">
        <BandHead title="שאלות נפוצות על מחירים" />
        <Accordion qAs="h3" items={FAQ.map((item) => ({ q: item.question, a: <p>{item.answer}</p> }))} />
      </Band>

      <LeadFormSection formName="pricing_page" />

      <section className={t('zs bl cta8')}>
        <div className={t('w')}>
          <div className={t('cta6 ctc8')}>
            <div className={t('l')}>
              <h2>רוצים הצעה מדויקת לעסק שלכם?</h2>
              <p className={t('lead')}>
                שלחו הודעה בוואטסאפ או השאירו פרטים. נחזור עם הצעת מחיר לפי האפיון – בלי התחייבות.
              </p>
              <div className={t('cta')}>
                <a
                  href={whatsappUrl('שלום, אשמח לקבל הצעת מחיר לבניית אתר.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={t('btn wh')}
                >
                  וואטסאפ: <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
                </a>
                <a href={`tel:${PHONE_TEL}`} className={t('btn o')}>
                  חייגו: <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
                </a>
                <Link href="/contact" className={t('btn o')}>
                  עמוד יצירת קשר
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
