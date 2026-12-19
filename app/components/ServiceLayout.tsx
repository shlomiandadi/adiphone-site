'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { IconType } from 'react-icons';
import ServicePricing from './ServicePricing';
import Hero3D from './hero3d/Hero3D';
import type { HeroCta, HeroTheme } from './hero3d/types';
import { buildServiceJsonLd, servicePathForType, type ServiceJsonLdOffer } from '../../lib/service-schema';
import { matchesPortfolioTopic, type PortfolioTopic, type PublishedProject } from '../../lib/website-projects';
import { getServiceCta } from '../../lib/service-cta';
import ServiceCtaBanner from './ServiceCtaBanner';
import FaqTopicMoreLink from './FaqTopicMoreLink';
import { t } from '../t8/cx';
import { Accordion, Article, Band, BandHead, Card, Checks, Chips, Grid } from '../t8/inner';

export type ServiceOfferLink = {
  title: string;
  description: string;
  href: string;
};

export type ServiceLocalLink = {
  name: string;
  path: string;
};

interface ServiceLayoutProps {
  title: string;
  subtitle: string;
  /** Short direct-answer paragraph shown at the top (helps AEO/GEO). */
  intro?: string;
  description: React.ReactNode;
  heroImage?: string;
  /** Custom hero (3D / HTML). When set, photo hero is skipped. */
  heroVisual?: React.ReactNode;
  heroTheme?: HeroTheme;
  heroCtas?: HeroCta[];
  heroAlign?: 'start' | 'center';
  /** Fetch real published projects instead of placeholder cards. */
  portfolioTopic?: PortfolioTopic;
  serviceType?: string; // Add service type for pricing
  /** Canonical service path for JSON-LD when it differs from serviceType. */
  servicePath?: string;
  /** Optional Service JSON-LD Offer (price + ILS). */
  schemaOffer?: ServiceJsonLdOffer;
  features: Array<{
    title: string;
    description: string;
    icon: IconType;
  }>;
  featuresHeading?: string;
  benefits: string[];
  benefitsHeading?: string;
  processHeading?: string;
  process: Array<{
    title: string;
    description: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
  portfolio?: Array<{
    image: string;
    title: string;
    description: string;
    link: string;
  }>;
  portfolioHeading?: string;
  portfolioCtaLabel?: string;
  serviceOffers?: ServiceOfferLink[];
  serviceOffersHeading?: string;
  localLinks?: ServiceLocalLink[];
  localLinksHeading?: string;
  /** Keep content visible if motion JS is late (no initial hidden). */
  disableMotionHide?: boolean;
  ctaTitle?: string;
  ctaText?: string;
  ctaWhatsappText?: string;
  /** Skip the website-packages teaser (e.g. apps page). */
  hidePricing?: boolean;
  /** Optional H2 under the hero title (existing Hero3D extraHeading slot). */
  extraHeading?: string;
  extraHeadingAs?: 'h2' | 'p';
  /** Override the shared pricing-block heading on this service page only. */
  pricingHeading?: string;
  /** Override intro copy in the shared pricing block (e.g. software pages). */
  pricingIntro?: string;
  /** Hide links to /pricing in the shared pricing block footer. */
  pricingOmitWebsitePriceList?: boolean;
  /** Optional content immediately above the shared service CTA banner. */
  beforeCta?: React.ReactNode;
  /** Optional block inserted before the FAQ section (e.g. buyer guide). */
  beforeFaq?: React.ReactNode;
  /** Replace the shared website-packages teaser with a page-specific pricing section. */
  pricingContent?: React.ReactNode;
  /** Deprecated: placeholder testimonials were removed. Kept optional for back-compat. */
  testimonials?: Array<{
    quote: string;
    author: string;
    company: string;
  }>;
}

export default function ServiceLayout({
  title,
  subtitle,
  intro,
  description,
  heroVisual,
  heroTheme,
  heroCtas,
  heroAlign = 'start',
  serviceType,
  servicePath,
  schemaOffer,
  features,
  featuresHeading = 'היתרונות שלנו',
  benefits,
  benefitsHeading = 'היתרונות שלנו',
  processHeading = 'תהליך העבודה שלנו',
  process,
  faq,
  portfolio = [],
  portfolioTopic,
  portfolioHeading = 'פרויקטים שבנינו',
  portfolioCtaLabel = 'לצפייה בפרויקט',
  serviceOffers,
  serviceOffersHeading = 'סוגי אתרים שאנחנו בונים',
  localLinks,
  localLinksHeading = 'בניית אתרים באזור',
  ctaTitle,
  ctaText,
  ctaWhatsappText,
  hidePricing = false,
  extraHeading,
  extraHeadingAs,
  pricingHeading,
  pricingIntro,
  pricingOmitWebsitePriceList,
  pricingContent,
  beforeCta,
  beforeFaq,
}: ServiceLayoutProps) {
  const [topicPortfolio, setTopicPortfolio] = useState(portfolioTopic ? [] : portfolio);

  useEffect(() => {
    if (!portfolioTopic) {
      setTopicPortfolio(portfolio);
      return;
    }
    let cancelled = false;
    fetch('/api/portfolio2')
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: PublishedProject[]) => {
        if (cancelled || !Array.isArray(rows)) return;
        setTopicPortfolio(
          rows
            .filter((row) => row.slug && row.name && row.published !== false && matchesPortfolioTopic(row, portfolioTopic))
            .slice(0, 6)
            .map((row) => ({
              image: row.image || '/images/portfolio/project1.svg',
              title: row.name as string,
              description: row.description || '',
              link: `/portfolio/${row.slug}`,
            }))
        );
      })
      .catch(() => {
        if (!cancelled) setTopicPortfolio([]);
      });
    return () => {
      cancelled = true;
    };
  }, [portfolio, portfolioTopic]);

  const visiblePortfolio = portfolioTopic ? topicPortfolio : portfolio;
  const serviceCta = getServiceCta(servicePath || serviceType);
  const ctaImage = visiblePortfolio.find((item) => item.image && !item.image.endsWith('.svg'))?.image;
  const serviceSchema = buildServiceJsonLd({
    name: title,
    description: intro || subtitle,
    path: servicePathForType(serviceType, servicePath),
    offers: schemaOffer,
  });

  const faqSchema = faq && faq.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;

  // band tones alternate after the white article sheet
  let bandNo = 0;
  const next = () => ++bandNo;

  return (
    <div className={t('tpl')} data-cta-location="service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {heroVisual ? (
        heroVisual
      ) : (
        <Hero3D
          theme={heroTheme || 'web-development'}
          title={title}
          subtitle={subtitle}
          extraHeading={extraHeading}
          extraHeadingAs={extraHeadingAs}
          align={heroAlign}
          ctas={heroCtas || [
            { href: '/contact', label: 'צרו קשר' },
            { href: '/portfolio', label: 'תיק עבודות', variant: 'secondary' },
          ]}
        />
      )}

      <Article
        lede={intro}
        tocCta={{ text: serviceCta.title, href: '/contact', label: 'צור קשר' }}
      >
        {description}
      </Article>

      <Band tone="mi">
        <BandHead index={next()} title={featuresHeading} />
        <Grid cols={features.length % 3 === 0 && features.length !== 6 ? 3 : features.length >= 4 ? 4 : 3}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} n={index + 1} title={feature.title} tone={index === 0 ? 'nv' : undefined}>
                <span className={t('ic8')} aria-hidden="true">
                  <Icon />
                </span>
                <p>{feature.description}</p>
              </Card>
            );
          })}
        </Grid>
      </Band>

      <Band tone="dk">
        <BandHead index={next()} title={benefitsHeading} />
        <Checks items={benefits} />
      </Band>

      <Band tone="wt">
        <BandHead index={next()} title={processHeading} />
        <Grid cols={process.length === 3 || process.length > 4 ? 3 : 4} className={t('steps6')}>
          {process.map((step, index) => (
            <Card key={index} n={index + 1} title={step.title} big={String(index + 1)}>
              <p>{step.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      {serviceOffers && serviceOffers.length > 0 && (
        <Band tone="mi">
          <BandHead index={next()} title={serviceOffersHeading} />
          <Grid cols={serviceOffers.length % 3 === 0 ? 3 : 4}>
            {serviceOffers.map((offer) => (
              <Card key={offer.href + offer.title} title={offer.title} href={offer.href} go="לפרטים">
                <p>{offer.description}</p>
              </Card>
            ))}
          </Grid>
          {localLinks && localLinks.length > 0 && (
            <div className={t('loc8')}>
              <h3>{localLinksHeading}</h3>
              <Chips big items={localLinks.map((city) => ({ label: city.name, href: city.path }))} />
            </div>
          )}
        </Band>
      )}

      {visiblePortfolio.length > 0 && (
        <Band tone="dk">
          <BandHead
            index={next()}
            title={portfolioHeading}
            side={
              <Link href="/portfolio" prefetch={false} className={t('more')}>
                תיק עבודות
              </Link>
            }
          />
          <div className={t('pj8')}>
            {visiblePortfolio.map((item, index) => (
              <div key={item.link + index}>
                <Link href={item.link} prefetch={false} aria-label={`${portfolioCtaLabel}: ${item.title}`} tabIndex={-1}>
                  <div className={t('sh71 br')}>
                    <span className={t('bb')} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} loading="lazy" decoding="async" width={600} height={400} />
                  </div>
                </Link>
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
                <Link href={item.link} prefetch={false} className={t('go')}>
                  {portfolioCtaLabel}
                </Link>
              </div>
            ))}
          </div>
        </Band>
      )}

      {beforeFaq}

      <Band tone="wt">
        <BandHead index={next()} title="שאלות נפוצות" />
        <Accordion qAs="h3" items={faq.map((item) => ({ q: item.question, a: <p>{item.answer}</p> }))} />
        <div className={t('fqm8')}>
          <FaqTopicMoreLink serviceType={serviceType} servicePath={servicePath} />
        </div>
      </Band>

      {pricingContent
        ? pricingContent
        : serviceType && !hidePricing && (
            <ServicePricing
              serviceType={serviceType}
              heading={pricingHeading}
              intro={pricingIntro}
              omitWebsitePriceList={pricingOmitWebsitePriceList}
            />
          )}

      {beforeCta}

      <ServiceCtaBanner
        serviceKey={servicePath || serviceType}
        title={ctaTitle || serviceCta.title}
        text={ctaText || serviceCta.text}
        whatsappText={ctaWhatsappText || serviceCta.whatsappText}
        image={ctaImage}
        imageAlt={visiblePortfolio[0]?.title || title}
      />
    </div>
  );
}
