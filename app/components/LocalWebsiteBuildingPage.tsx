import Link from 'next/link';
import { getSiteUrl, organizationLogo } from '../../lib/seo';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_NAME, ORGANIZATION_ID, buildLocalBusinessJsonLd } from '../../lib/local-business-schema';
import { getPublishedPortfolioProjects } from '../../lib/website-projects';
import { getServiceCta } from '../../lib/service-cta';
import Hero3D from './hero3d/Hero3D';
import LeadFormSection from './LeadFormSection';
import ServiceCtaBanner from './ServiceCtaBanner';
import FaqTopicMoreLink from './FaqTopicMoreLink';
import Testimonials from './Testimonials';
import PortfolioCard from './PortfolioCard';
import { FeatureCardIcon } from './icons';
import {
  LOCAL_WEBSITE_PAGES,
  PHONE_DISPLAY,
  PHONE_TEL,
  PROVIDER_EMAILS,
  PROVIDER_LOCALITY,
  PROVIDER_STREET,
  REGIONAL_PORTFOLIO_INTRO,
  inCity,
  originFromPardesHana,
  tadmitLinkLabels,
  type LocalCityContent,
} from '../../lib/local-website-building';

type Props = {
  content: LocalCityContent;
};

function ExtraSectionBlock({
  section,
  muted,
}: {
  section: NonNullable<LocalCityContent['extraSection']>;
  muted?: boolean;
}) {
  return (
    <section data-reveal className={`${muted ? 'bg-gray-50' : 'bg-blue-50'} px-4 py-16`}>
      <div className="container mx-auto max-w-3xl text-right">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">{section.title}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="mb-4 text-lg leading-relaxed text-gray-700">
            {paragraph.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
              const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
              if (!match) return part;
              return (
                <Link key={`${match[2]}-${index}`} href={match[2]} className="font-semibold text-blue-700 underline">
                  {match[1]}
                </Link>
              );
            })}
          </p>
        ))}
        {section.links.length > 0 && (
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-lg font-semibold text-blue-700 underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function HighlightedParagraph({ text, className = '' }: { text: string; className?: string }) {
  const match = text.match(/^(.+?[.!?…])(\s+[\s\S]*)?$/);
  const lead = match?.[1] ?? text;
  const rest = match?.[2] ?? '';

  return (
    <p className={`text-lg leading-relaxed text-gray-700 ${className}`}>
      <span className="font-semibold text-[#02336E]">{lead}</span>
      {rest}
    </p>
  );
}

export default async function LocalWebsiteBuildingPage({ content }: Props) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${content.path}`;
  const h1 = content.h1 || `בניית אתרים ${inCity(content.cityName)}`;
  const localCta = getServiceCta('local');
  const tadmitLabels = tadmitLinkLabels(content.path);
  const projects = await getPublishedPortfolioProjects('websites', 3);
  const projectImage = projects.find((project) => project.image && !project.image.endsWith('.svg'))?.image;
  const localBusinessSchema = buildLocalBusinessJsonLd({
    url: pageUrl,
    extraAreaServed: content.areaServed,
  });

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'בניית אתרים',
    name: content.serviceName,
    url: pageUrl,
    areaServed: content.areaServed.map((area) => ({
      '@type': 'City',
      name: area,
    })),
    provider: {
      '@type': 'ProfessionalService',
      '@id': ORGANIZATION_ID,
      name: BUSINESS_NAME,
      alternateName: [...BUSINESS_ALTERNATE_NAMES],
      telephone: '+972-50-9159951',
      email: [...PROVIDER_EMAILS],
      address: {
        '@type': 'PostalAddress',
        streetAddress: PROVIDER_STREET,
        addressLocality: PROVIDER_LOCALITY,
        addressCountry: 'IL',
      },
      url: siteUrl,
      logo: organizationLogo(siteUrl),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
      },
    })),
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl" data-cta-location="service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Hero3D
        theme="local"
        title={h1}
        priceLine={
          content.path === '/services/bniyat-atarim-pardes-hana'
            ? 'דף נחיתה מ-2,500 ₪ · אתר תדמית מ-6,500 ₪ · מענה תוך שעתיים'
            : undefined
        }
        subtitle={content.heroLead}
        cityName={content.cityName}
        align="center"
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו עכשיו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לקבלת הצעת מחיר', variant: 'secondary' },
          { href: '/pricing', label: 'למחירון בניית אתרים', variant: 'secondary' },
        ]}
      />

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-5xl text-right">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">{content.introTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {content.introParagraphs.map((paragraph) => (
              <div
                key={paragraph.slice(0, 48)}
                className="rounded-2xl border border-[#22DEFB]/40 bg-white p-6 shadow-sm"
              >
                <HighlightedParagraph text={paragraph} />
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-gray-100 bg-[#02336E]/[0.04] p-6">
            <p className="text-lg leading-relaxed text-gray-700">
              בין אם אתם צריכים{' '}
              <Link href="/services/web-development" className="text-blue-700 underline">
                {tadmitLabels.primary}
              </Link>
              ,{' '}
              <Link href="/services/ecommerce" className="text-blue-700 underline">
                חנות אונליין
              </Link>{' '}
              או{' '}
              <Link href="/services/wordpress" className="text-blue-700 underline">
                אתר וורדפרס
              </Link>
              , נבנה לכם נכס דיגיטלי שעובד בשבילכם. מחירי פתיחה שקופים ב
              <Link href="/pricing" className="text-blue-700 underline">
                מחירון בניית אתרים
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl text-right">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">{content.localContextTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {content.localContextParagraphs.map((paragraph) => (
              <div
                key={paragraph.slice(0, 48)}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <HighlightedParagraph text={paragraph} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
            {content.typicalBusinessesTitle}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.typicalBusinesses.map((item, index) => (
              <div key={item.title} className="rounded-xl border border-gray-100 p-6 shadow-sm">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#02336E] text-[#22DEFB]">
                  <FeatureCardIcon index={index} variant="business" className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
            {content.includedTitle}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.included.map((item, index) => (
              <div key={item.title} className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#22DEFB]/20 text-[#02336E]">
                  <FeatureCardIcon index={index} variant="included" className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCtaBanner
        serviceKey="local"
        title={content.ctaTitle || localCta.title}
        text={`${content.ctaText} שיחת ייעוץ של 15 דקות – בחינם.`}
        whatsappText={`שלום, אשמח לקבוע שיחת ייעוץ לבניית אתר ${inCity(content.cityName)}.`}
      />

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-5xl text-right">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">{content.servingTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {content.servingParagraphs.map((paragraph) => (
              <div
                key={paragraph.slice(0, 48)}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <HighlightedParagraph text={paragraph} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">תהליך העבודה על בניית אתר {inCity(content.cityName)}</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {content.process.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-gray-100 bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section data-reveal className="px-4 py-16">
          <div className="container mx-auto max-w-5xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">פרויקטים שבנינו</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <PortfolioCard
                  key={project.slug}
                  project={{
                    title: project.name,
                    image: project.image ? 'project' : `project${(index % 3) + 1}`,
                    imageSrc: project.image || undefined,
                    description: project.description || '',
                    category: '',
                    href: `/portfolio/${project.slug}`,
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <Testimonials />

      {content.neighborhoods && (
        <section data-reveal className="bg-gray-50 px-4 py-16">
          <div className="container mx-auto max-w-5xl text-right">
            <h2 className="mb-8 text-3xl font-bold text-gray-900">
              {content.neighborhoods.title || 'שכונות ואזורים שאנו משרתים'}
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-700">
              {originFromPardesHana(content.cityName)}
            </p>
            <div className="mb-8 flex flex-wrap gap-3">
              {content.neighborhoods.places.map((place) => (
                <span key={place} className="rounded-full bg-white px-4 py-2 text-gray-800 shadow-sm">
                  {place}
                </span>
              ))}
            </div>
            {content.neighborhoods.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mb-4 text-lg leading-relaxed text-gray-700">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      {content.localExamples && (
        <section data-reveal className="px-4 py-16">
          <div className="container mx-auto max-w-3xl text-right">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">{content.localExamples.title}</h2>
            <p className="mb-4 text-lg leading-relaxed text-gray-700">
              {content.localExamples.paragraphs[0] || REGIONAL_PORTFOLIO_INTRO}
            </p>
            <Link href={content.localExamples.href} className="text-lg font-semibold text-blue-700 underline">
              {content.localExamples.label}
            </Link>
          </div>
        </section>
      )}

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">בניית אתרים לפי אזור</h2>
          <p className="mb-6 text-lg text-gray-700">{content.areasIntro}</p>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {LOCAL_WEBSITE_PAGES.map((city) =>
              city.path === content.path ? (
                <span
                  key={city.path}
                  className="rounded-full bg-blue-700 px-4 py-2 font-semibold text-white shadow-sm"
                >
                  {city.name}
                </span>
              ) : (
                <Link
                  key={city.path}
                  href={city.path}
                  className="rounded-full bg-white px-4 py-2 text-blue-700 shadow-sm ring-1 ring-blue-100 transition-colors hover:bg-blue-50"
                >
                  בניית אתרים {inCity(city.name)}
                </Link>
              )
            )}
          </div>
          {content.nearbyTowns.length > 0 && (
            <>
              <p className="mb-4 text-base text-gray-600">יישובים נוספים באזור השירות:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {content.nearbyTowns.map((town) => (
                  <span key={town} className="rounded-full bg-gray-50 px-4 py-2 text-gray-800 shadow-sm">
                    {town}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {(content.extraSections ?? []).map((section, index) => (
        <ExtraSectionBlock key={section.title} section={section} muted={index % 2 === 1} />
      ))}
      {content.extraSection && (
        <ExtraSectionBlock
          section={content.extraSection}
          muted={(content.extraSections?.length ?? 0) % 2 === 1}
        />
      )}

      {content.localSeoSection && (
        <section data-reveal className="bg-white px-4 py-16">
          <div className="container mx-auto max-w-5xl">
            <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
              {content.localSeoSection.title}
            </h2>
            <p className="mb-10 text-center text-lg leading-relaxed text-gray-700">
              {content.localSeoSection.intro}
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {content.localSeoSection.cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-right shadow-sm"
                >
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">{card.title}</h3>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              ))}
            </div>
            {content.localSeoSection.links.length > 0 && (
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
                {content.localSeoSection.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-lg font-semibold text-blue-700 underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">שאלות נפוצות</h2>
          <div className="space-y-4">
            {content.faq.map((item) => (
              <div key={item.question} className="rounded-xl border border-gray-100 p-6 text-right shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.question}</h3>
                <p className="text-gray-700">
                  {item.answer.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
                    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                    if (!match) return part;
                    return (
                      <Link
                        key={`${match[2]}-${index}`}
                        href={match[2]}
                        className="font-semibold text-blue-700 underline"
                      >
                        {match[1]}
                      </Link>
                    );
                  })}
                </p>
              </div>
            ))}
          </div>
          <FaqTopicMoreLink servicePath={content.path} />
          <p className="mt-8 text-center text-lg text-gray-700">
            למחירי פתיחה לדף נחיתה, אתר תדמית, חנות ומערכת:{' '}
            <Link href="/pricing" className="font-semibold text-blue-700 underline">
              מחירון בניית אתרים
            </Link>
            .{' '}
            לעמוד הארצי:{' '}
            <Link href="/services/web-development" className="font-semibold text-blue-700 underline">
              בניית אתרים
            </Link>
            {' '}ולעמוד{' '}
            <Link href="/services/web-development" className="font-semibold text-blue-700 underline">
              {tadmitLabels.secondary}
            </Link>
            .
          </p>
        </div>
      </section>

      <ServiceCtaBanner
        serviceKey="local"
        title={content.ctaTitle || localCta.title}
        text={`${content.ctaText} שיחת ייעוץ של 15 דקות – בחינם.`}
        whatsappText={`שלום, אשמח לקבוע שיחת ייעוץ לבניית אתר ${inCity(content.cityName)}.`}
        image={projectImage}
        imageAlt={`פרויקט אתר לעסק באזור ${content.cityName}`}
      />
      {content.path === '/services/bniyat-atarim-pardes-hana' ? (
        <LeadFormSection formName="pardes_hana_page" />
      ) : null}
    </div>
  );
}
