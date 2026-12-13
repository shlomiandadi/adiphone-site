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
    <section className="tws-section tws-capabilities" aria-labelledby="services-title">
      <div className="tws-wrap">
        <p className="tws-eyebrow">CAPABILITIES</p>
        <h2 id="services-title" className="tws-h2">השירותים שלנו</h2>
        <p className="tws-lead">פתרונות דיגיטל מקצה לקצה לעסק שלך</p>

        <ol className="tws-cap-grid">
          {services.map((service, index) => (
            <li key={service.link}>
              <Link href={service.link} className="tws-cap tws-glass tws-spot">
                <span className="tws-cap__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="tws-eyebrow tws-eyebrow--dim">{service.eyebrow}</span>
                <h3 className="tws-cap__title">{service.title}</h3>
                <p className="tws-cap__text">{service.description}</p>
                <span className="tws-cap__more">
                  קרא עוד
                  <svg className="tws-cap__arrow" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="tws-inline-links">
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
        <div className="tws-center">
          <Link href="/services" className="tws-btn tws-btn--ghost" data-magnetic>
            לכל השירותים שלנו
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
