import Link from 'next/link';

const services = [
  {
    title: 'פיתוח אתרים',
    eyebrow: 'WEB ARCHITECTURE',
    description: 'בניית אתרים מותאמים אישית עם טכנולוגיות מתקדמות ועיצוב מודרני. אנו מתמחים בבניית אתרים רספונסיביים, מהירים ומאובטחים.',
    link: '/services/web-development'
  },
  {
    title: 'קידום אורגני',
    eyebrow: 'TECHNICAL SEO',
    description: 'שירותי SEO מקצועיים להגדלת החשיפה האורגנית שלך בגוגל. כולל מחקר מילות מפתח, אופטימיזציה טכנית ובניית קישורים.',
    link: '/services/seo'
  },
  {
    title: 'קמפיינים ממומנים',
    eyebrow: 'PAID MEDIA',
    description: 'ניהול קמפיינים ממומנים בגוגל ובפייסבוק. אנו מתמחים בבניית קמפיינים ממוקדים עם ROI גבוה.',
    link: '/services/ppc'
  },
  {
    title: 'פתרונות AI',
    eyebrow: 'AI AUTOMATION',
    description: 'שילוב טכנולוגיות AI מתקדמות בעסק שלך. צ׳אטבוטים, אוטומציה, ומערכות המלצה חכמות.',
    link: '/services/ai'
  },
  {
    title: 'עסק ב-ChatGPT',
    eyebrow: 'AEO & GEO VISIBILITY',
    description:
      'תביעת הפרופיל ב-ChatGPT Business Hub, אימות, עדכון פרטים ומעקב אחרי אזכורים וקליקים לאתר.',
    link: '/services/chatgpt-business-hub',
  },
  {
    title: 'מודעות ב-ChatGPT',
    eyebrow: 'AI ADS',
    description:
      'פרסום ממומן ב-ChatGPT: הקמת חשבון ב-Ads Manager, מודעות, רמזי הקשר ומדידה. תקציב המדיה ל-OpenAI בנפרד.',
    link: '/services/chatgpt-ads',
  },
];

export default function Services() {
  return (
    <section className="sc-srv" id="services" aria-labelledby="services-title">
      <div className="sc-w">
        <div className="sc-chd">
          <div>
            <p className="sc-kicker sc-kicker--blue"><i aria-hidden="true" />מה אנחנו עושים</p>
            <h2 id="services-title" className="sc-h2" data-split>השירותים שלנו</h2>
            <p className="sc-srv__lead">פתרונות דיגיטל מקצה לקצה לעסק שלך</p>
          </div>
          <Link href="/services" className="sc-more sc-more--blue" data-magnetic>
            לכל השירותים שלנו <span className="sc-arr" aria-hidden="true">←</span>
          </Link>
        </div>

        <ol className="sc-sl" data-srv-list>
          {services.map((service, index) => (
            <li key={service.link} data-fold="row">
              <Link href={service.link} className="sc-si" data-srv-row>
                <span className="sc-si__no sc-en" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="sc-si__h3">{service.title}</h3>
                <p className="sc-si__p">{service.description}</p>
                <span className="sc-si__a" aria-hidden="true">←</span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="sc-inline-links">
          מחפשים{' '}
          <Link href="/services/web-development">בניית אתרים</Link>
          {', '}
          <Link href="/services/web-development">אתרי תדמית לעסקים</Link>
          {' '}או{' '}
          <Link href="/services/aeo-geo">קידום במנועי AI (AEO ו-GEO)</Link>
          {' '}או{' '}
          <Link href="/services/chatgpt-business-hub">הקמת עסק ב-ChatGPT Business Hub</Link>
          ?
        </p>
      </div>
    </section>
  );
}
