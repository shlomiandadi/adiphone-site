import Link from 'next/link';
import type { IconType } from 'react-icons';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../lib/seo';
import type { HeroTheme } from './hero3d/types';
import Hero3D from './hero3d/Hero3D';
import ServiceCtaBanner from './ServiceCtaBanner';
import FaqTopicMoreLink from './FaqTopicMoreLink';

const PHONE_DISPLAY = '050-9159951';
const PHONE_TEL = '+972509159951';

export type ServiceFaqItem = { question: string; answer: string };

export type ServiceCardItem = {
  title: string;
  description: string;
  icon: IconType;
};

export type ServiceStep = { title: string; description: string };

export type HebrewServiceLandingProps = {
  path: string;
  serviceType: string;
  serviceName: string;
  description: string;
  heroTheme: HeroTheme;
  cityName?: string;
  h1: string;
  subtitle: string;
  priceLine?: string;
  accentClass: string;
  accentBgClass: string;
  stepBgClass: string;
  iconClass: string;
  introTitle: string;
  introBody: React.ReactNode;
  afterIntro?: React.ReactNode;
  whatTitle: string;
  whatYouGet: ServiceCardItem[];
  whoTitle: string;
  whoItems: string[];
  processTitle: string;
  process: ServiceStep[];
  whyTitle: string;
  whyItems: ServiceCardItem[];
  beforeFaq?: React.ReactNode;
  faq: readonly ServiceFaqItem[];
  related?: React.ReactNode;
  serviceKey: string;
};

export default function HebrewServiceLanding(props: HebrewServiceLandingProps) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${props.path}`;
  const organizationId = ORGANIZATION_ID;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: props.serviceType,
    name: props.serviceName,
    url: pageUrl,
    description: props.description,
    provider: {
      '@type': 'ProfessionalService',
      '@id': organizationId,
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
    areaServed: 'IL',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: props.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="h3d-split-hero min-h-screen bg-white" dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Hero3D
        theme={props.heroTheme}
        title={props.h1}
        subtitle={props.subtitle}
        priceLine={props.priceLine}
        align="start"
        cityName={props.cityName}
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לייעוץ והצעת מחיר', variant: 'secondary' },
        ]}
      />

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <div className={`rounded-xl border-r-4 ${props.accentClass} ${props.accentBgClass} p-6`}>
            <h2 className="mb-3 text-2xl font-bold text-gray-900">{props.introTitle}</h2>
            <div className="space-y-4 text-lg leading-relaxed text-gray-800">{props.introBody}</div>
          </div>
          {props.afterIntro}
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">{props.whatTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {props.whatYouGet.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <item.icon className={`mb-3 h-8 w-8 ${props.iconClass}`} aria-hidden />
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-3xl text-right">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">{props.whoTitle}</h2>
          <ul className="list-disc space-y-2 pr-6 text-lg text-gray-700">
            {props.whoItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">{props.processTitle}</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {props.process.map((step, index) => (
              <div key={step.title} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div
                  className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full ${props.stepBgClass} font-bold text-white`}
                >
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-reveal className="px-4 py-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">{props.whyTitle}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {props.whyItems.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm">
                <item.icon className={`mb-3 h-8 w-8 ${props.iconClass}`} aria-hidden />
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {props.beforeFaq}

      <section data-reveal className="bg-gray-50 px-4 py-16">
        <div className="container mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">שאלות נפוצות</h2>
          <div className="space-y-4">
            {props.faq.map((item) => (
              <article key={item.question} className="rounded-xl border border-gray-100 bg-white p-6 text-right shadow-sm">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{item.question}</h3>
                <p className="leading-relaxed text-gray-700">{item.answer}</p>
              </article>
            ))}
          </div>
          <FaqTopicMoreLink servicePath={props.path} />
        </div>
      </section>

      {props.related ? (
        <section data-reveal className="px-4 pb-4 text-center">
          <p className="text-gray-600">{props.related}</p>
        </section>
      ) : null}

      <ServiceCtaBanner serviceKey={props.serviceKey} />
      <p className="sr-only">
        <Link href="/contact">צור קשר</Link>
      </p>
    </div>
  );
}
