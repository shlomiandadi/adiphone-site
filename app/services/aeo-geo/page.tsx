import Link from 'next/link';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../../lib/seo';
import { getPublishedPortfolioProjects } from '../../../lib/website-projects';
import Hero3D from '../../components/hero3d/Hero3D';
import ServiceCtaBanner from '../../components/ServiceCtaBanner';
import FaqTopicMoreLink from '../../components/FaqTopicMoreLink';
import {
  AEO_BLOG_HREF,
  AI_VISIBILITY_REPORT_CARDS,
  EXAMPLES,
  FAQ,
  PROCESS,
  WHATS_INCLUDED,
} from './content';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';

export default async function AeoGeoPage() {
  const projects = await getPublishedPortfolioProjects('seo', 1);
  const projectImage = projects.find((project) => project.image && !project.image.endsWith('.svg'))?.image;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/aeo-geo`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'קידום במנועי AI (AEO / GEO)',
    name: 'קידום AEO ו-GEO',
    url: pageUrl,
    description:
      'אופטימיזציה של תוכן ואתר כדי להופיע בתשובות של מנועי AI כמו ChatGPT, Google AI Overviews ו-Perplexity.',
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Hero3D
        theme="aeo-geo"
        title="קידום GEO ו-AEO – הופעה בתשובות AI"
        subtitle="יותר ויותר לקוחות מקבלים תשובות ישירות ממנועי AI כמו ChatGPT, Google AI Overviews ו-Perplexity. אנחנו עוזרים לעסק שלכם להופיע בתשובות האלה."
        align="center"
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לייעוץ ראשוני', variant: 'secondary' },
        ]}
      />

      {/* Direct-answer intro (GEO-friendly) */}
      <section className="t8-zs t8-wt t8-cv8 t8-sheet">
        <div className="t8-w t8-nar8">
          <div className="t8-callout8">
            <h2 className="t8-h8">מה זה AEO ו-GEO?</h2>
            <p className="t8-p8">
              <strong>AEO</strong> (Answer Engine Optimization) ו-<strong>GEO</strong>{' '}
              (Generative Engine Optimization) הם אופטימיזציה של האתר והתוכן כך שהעסק יופיע
              בתשובות שמנועי AI מספקים למשתמשים – ולא רק ברשימת הקישורים של גוגל. במקום לקוות
              שהגולש יקליק על התוצאה, המטרה היא שהעסק יוזכר כבר בתוך התשובה עצמה.
            </p>
          </div>
          <p className="t8-p8 t8-mt8">
            להסבר מעמיק יותר על המושג עצמו קראו את המדריך{' '}
            <Link href={AEO_BLOG_HREF}>
              מה זה AEO ולמה זה משנה
            </Link>
            . לחיזוק הנראות בחיפוש הקלאסי של גוגל ראו את{' '}
            <Link href="/services/seo">
              שירות הקידום האורגני (SEO)
            </Link>
            — שני המסלולים עובדים יחד.
          </p>
        </div>
      </section>

      <section className="t8-zs t8-mi t8-cv8 t8-tight">
        <div className="t8-w t8-nar8 t8-ctr8">
          <p className="t8-p8">
            רוצים גם לנהל את הפרופיל הרשמי ב-ChatGPT?{' '}
            <Link href="/services/chatgpt-business-hub">
              הקמת פרופיל עסקי ב-ChatGPT
            </Link>
            — שירות נפרד ל-Business Hub. מודעה בתשלום מתחת לתשובה היא{' '}
            <Link href="/services/chatgpt-ads">
              פרסום ממומן ב-ChatGPT
            </Link>
            , לא אותו דבר כמו AEO/GEO.
          </p>
        </div>
      </section>

      {/* Why it matters */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">למה זה חשוב לעסק שלכם?</h2>
          <p className="t8-p8">
            הרגלי החיפוש משתנים: חלק מהלקוחות כבר שואלים שאלות ישירות עוזרי AI ומקבלים תשובה
            מסוכמת. אם העסק שלכם לא מופיע בתשובות האלה, ייתכן שתפספסו לקוחות שבעבר היו מגיעים
            דרך חיפוש רגיל. AEO ו-GEO עוזרים לעסק להישאר נוכח גם בעולם החדש הזה, לצד{' '}
            <Link href="/services/seo">
              קידום אורגני (SEO)
            </Link>{' '}
            קלאסי.
          </p>
          <p className="t8-p8">
            רוצים להבין לעומק? קראו את המדריך שלנו:{' '}
            <Link href={AEO_BLOG_HREF}>
              מה זה AEO ולמה זה משנה
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">מה כולל השירות</h2>
          <div className="t8-g8 t8-g8-3">
            {WHATS_INCLUDED.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrative examples */}
      <section className="t8-zs t8-wt t8-cv8">
        <div className="t8-w t8-nar8">
          <h2 className="t8-h8">איך נראית עבודת AEO ו-GEO בפועל</h2>
          <p className="t8-p8">
            אלה תרחישים להמחשה בלבד — לא תיאורי לקוחות, לא תוצאות מדידות ולא הבטחות. המטרה היא
            להראות איך נראית העבודה: תוכן שעונה קודם, נתונים מובנים, קובץ llms.txt ועקביות של
            זהות העסק. לפירוט המושגים ראו את{' '}
            <Link href={AEO_BLOG_HREF}>
              מדריך ה-AEO
            </Link>
            .
          </p>
          <ol className="t8-stk8">
            {EXAMPLES.map((item, index) => (
              <li
                key={item.title}
                className="t8-c6 t8-c8"
              >
                <p className="t8-sm8 t8-b8">תרחיש {index + 1}</p>
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="t8-zs t8-mi t8-cv8">
        <div className="t8-w">
          <h2 className="t8-h8">תהליך העבודה על הקידום במנועי AI</h2>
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

      <section
        id="ai-visibility-report"
       
        className="t8-zs t8-wt t8-cv8"
        aria-labelledby="ai-visibility-report-heading"
      >
        <div className="t8-w">
          <h2
            id="ai-visibility-report-heading"
            className="t8-h8"
          >
            דוח נראות חודשי בתשובות ה-AI של גוגל
          </h2>
          <p className="t8-p8">
            כל חודש תקבלו דוח קצר וברור שמראה איך העסק שלכם מופיע בתשובות ה-AI של גוגל.
            הנתונים מגיעים מהדוחות הרשמיים של Google Search Console, כך שאתם רואים מדידה
            אמיתית ולא רק בדיקות ידניות.
          </p>
          <div className="t8-g8 t8-g8-3">
            {AI_VISIBILITY_REPORT_CARDS.map((item) => (
              <div key={item.title} className="t8-c6 t8-c8">
                <h3 className="t8-h38">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <p className="t8-sm8 t8-mt8">
            חלק מהנתונים נפתחים בהדרגה על ידי גוגל, והדוח מציג את מה שזמין לאתר שלכם.
          </p>
        </div>
      </section>

      {/* FAQ — always visible, matches FAQPage JSON-LD */}
      <section className="t8-zs t8-mi t8-cv8" aria-labelledby="aeo-faq-heading">
        <div className="t8-w t8-nar8">
          <h2 id="aeo-faq-heading" className="t8-h8">
            שאלות נפוצות
          </h2>
          <div className="t8-stk8">
            {FAQ.map((item) => (
              <article
                key={item.question}
                className="t8-c6 t8-c8"
              >
                <h3 className="t8-h38">{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <FaqTopicMoreLink servicePath="/services/aeo-geo" />
        </div>
      </section>

      <ServiceCtaBanner serviceKey="aeo-geo" image={projectImage} imageAlt="פרויקט קידום במנועי AI" />
    </div>
  );
}
