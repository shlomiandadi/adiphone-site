import Link from 'next/link';
import type { IconType } from 'react-icons';
import { BUSINESS_ALTERNATE_NAMES, BUSINESS_EMAILS, BUSINESS_NAME, ORGANIZATION_ID } from '../../lib/local-business-schema';
import { getSiteUrl, organizationLogo } from '../../lib/seo';
import type { HeroTheme } from './hero3d/types';
import Hero3D from './hero3d/Hero3D';
import ServiceCtaBanner from './ServiceCtaBanner';
import FaqTopicMoreLink from './FaqTopicMoreLink';
import { t } from '../t8/cx';
import { Accordion, Article, Band, BandHead, Card, Checks, Grid } from '../t8/inner';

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
    <div className={t('tpl')} dir="rtl">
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

      <Article tocCta={{ text: props.whatTitle, href: '/contact', label: 'לייעוץ והצעת מחיר' }}>
        <h2>{props.introTitle}</h2>
        <div className={t('ib8')}>{props.introBody}</div>
        {props.afterIntro}
      </Article>

      <Band tone="mi">
        <BandHead index={1} title={props.whatTitle} />
        <Grid cols={3}>
          {props.whatYouGet.map((item, i) => (
            <Card key={item.title} n={i + 1} title={item.title} tone={i === 0 ? 'nv' : undefined}>
              <span className={t('ic8')} aria-hidden="true">
                <item.icon />
              </span>
              <p>{item.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="dk">
        <BandHead index={2} title={props.whoTitle} />
        <Checks items={props.whoItems} />
      </Band>

      <Band tone="wt">
        <BandHead index={3} title={props.processTitle} />
        <Grid cols={props.process.length === 3 ? 3 : 4} className={t('steps6')}>
          {props.process.map((step, index) => (
            <Card key={step.title} n={index + 1} title={step.title} big={String(index + 1)}>
              <p>{step.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="mi">
        <BandHead index={4} title={props.whyTitle} />
        <Grid cols={2}>
          {props.whyItems.map((item, i) => (
            <Card key={item.title} n={i + 1} title={item.title}>
              <span className={t('ic8')} aria-hidden="true">
                <item.icon />
              </span>
              <p>{item.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      {props.beforeFaq}

      <Band tone="wt">
        <BandHead index={5} title="שאלות נפוצות" />
        <Accordion qAs="h3" items={props.faq.map((item) => ({ q: item.question, a: <p>{item.answer}</p> }))} />
        <div className={t('fqm8')}>
          <FaqTopicMoreLink servicePath={props.path} />
        </div>
        {props.related ? <p className={t('rel8')}>{props.related}</p> : null}
      </Band>

      <ServiceCtaBanner serviceKey={props.serviceKey} />
      <p className="sr-only">
        <Link href="/contact">צור קשר</Link>
      </p>
    </div>
  );
}
