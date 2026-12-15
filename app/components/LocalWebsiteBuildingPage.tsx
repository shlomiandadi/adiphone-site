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
import { FeatureCardIcon } from './icons';
import { t } from '../t8/cx';
import { Accordion, Article, Band, BandHead, Card, Chips, Grid } from '../t8/inner';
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

function linkify(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <Link key={`${match[2]}-${index}`} href={match[2]}>
        {match[1]}
      </Link>
    );
  });
}

function ExtraSectionBlock({
  section,
  muted,
}: {
  section: NonNullable<LocalCityContent['extraSection']>;
  muted?: boolean;
}) {
  return (
    <Band tone={muted ? 'mi' : 'wt'}>
      <BandHead title={section.title} small />
      <div className={t('txt8')}>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{linkify(paragraph)}</p>
        ))}
      </div>
      {section.links.length > 0 && (
        <Chips big items={section.links.map((link) => ({ label: link.label, href: link.href }))} />
      )}
    </Band>
  );
}

function HighlightedParagraph({ text }: { text: string }) {
  const match = text.match(/^(.+?[.!?…])(\s+[\s\S]*)?$/);
  const lead = match?.[1] ?? text;
  const rest = match?.[2] ?? '';

  return (
    <p className={t('hp8')}>
      <b>{lead}</b>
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
    <div className={t('tpl')} dir="rtl" data-cta-location="service-page">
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
        priceLine="דף נחיתה החל מ-799 ₪ · אתר תדמית החל מ-1,499 ₪ · מוכן ביום אחד"
        subtitle={content.heroLead}
        cityName={content.cityName}
        align="center"
        ctas={[
          { href: `tel:${PHONE_TEL}`, label: `חייגו עכשיו: ${PHONE_DISPLAY}` },
          { href: '/contact', label: 'לקבלת הצעת מחיר', variant: 'secondary' },
          { href: '/pricing', label: 'למחירון בניית אתרים', variant: 'secondary' },
        ]}
      />

      <Article toc={false}>
        <h2>{content.introTitle}</h2>
        <Grid cols={content.introParagraphs.length > 1 ? 2 : 1}>
          {content.introParagraphs.map((paragraph) => (
            <Card key={paragraph.slice(0, 48)}>
              <HighlightedParagraph text={paragraph} />
            </Card>
          ))}
        </Grid>
        <div className={t('callout')}>
          בין אם אתם צריכים{' '}
          <Link href="/services/web-development">{tadmitLabels.primary}</Link>
          , <Link href="/services/ecommerce">חנות אונליין</Link> או{' '}
          <Link href="/services/wordpress">אתר וורדפרס</Link>
          , נבנה לכם נכס דיגיטלי שעובד בשבילכם. מחירי פתיחה שקופים ב
          <Link href="/pricing">מחירון בניית אתרים</Link>.
        </div>
      </Article>

      <Band tone="mi">
        <BandHead index={1} title={content.localContextTitle} />
        <Grid cols={content.localContextParagraphs.length > 1 ? 2 : 1}>
          {content.localContextParagraphs.map((paragraph) => (
            <Card key={paragraph.slice(0, 48)}>
              <HighlightedParagraph text={paragraph} />
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="dk">
        <BandHead index={2} title={content.typicalBusinessesTitle} />
        <Grid cols={3}>
          {content.typicalBusinesses.map((item, index) => (
            <Card key={item.title} n={index + 1} title={item.title}>
              <span className={t('ic8')} aria-hidden="true">
                <FeatureCardIcon index={index} variant="business" />
              </span>
              <p>{item.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="wt">
        <BandHead index={3} title={content.includedTitle} />
        <Grid cols={3}>
          {content.included.map((item, index) => (
            <Card key={item.title} n={index + 1} title={item.title} tone={index === 0 ? 'nv' : undefined}>
              <span className={t('ic8')} aria-hidden="true">
                <FeatureCardIcon index={index} variant="included" />
              </span>
              <p>{item.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      <ServiceCtaBanner
        serviceKey="local"
        title={content.ctaTitle || localCta.title}
        text={`${content.ctaText} שיחת ייעוץ של 15 דקות – בחינם.`}
        whatsappText={`שלום, אשמח לקבוע שיחת ייעוץ לבניית אתר ${inCity(content.cityName)}.`}
      />

      <Band tone="mi">
        <BandHead index={4} title={content.servingTitle} />
        <Grid cols={content.servingParagraphs.length > 1 ? 2 : 1}>
          {content.servingParagraphs.map((paragraph) => (
            <Card key={paragraph.slice(0, 48)}>
              <HighlightedParagraph text={paragraph} />
            </Card>
          ))}
        </Grid>
      </Band>

      <Band tone="wt">
        <BandHead index={5} title={`תהליך העבודה על בניית אתר ${inCity(content.cityName)}`} />
        <Grid cols={content.process.length === 3 ? 3 : 4} className={t('steps6')}>
          {content.process.map((step, index) => (
            <Card key={step.title} n={index + 1} title={step.title} big={String(index + 1)}>
              <p>{step.description}</p>
            </Card>
          ))}
        </Grid>
      </Band>

      {projects.length > 0 && (
        <Band tone="dk">
          <BandHead
            index={6}
            title="פרויקטים שבנינו"
            side={
              <Link href="/portfolio" prefetch={false} className={t('more')}>
                תיק עבודות
              </Link>
            }
          />
          <div className={t('pj8')}>
            {projects.slice(0, 3).map((project) => (
              <div key={project.slug}>
                <Link href={`/portfolio/${project.slug}`} prefetch={false} tabIndex={-1} aria-hidden="true">
                  <div className={t('sh71 br')}>
                    <span className={t('bb')}>
                      <i />
                      <i />
                      <i />
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image || '/images/portfolio/project1.svg'}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={400}
                    />
                  </div>
                </Link>
                <h3>
                  <Link href={`/portfolio/${project.slug}`} prefetch={false}>
                    {project.name}
                  </Link>
                </h3>
                {project.description ? <p>{project.description}</p> : null}
              </div>
            ))}
          </div>
        </Band>
      )}

      <Testimonials />

      {content.neighborhoods && (
        <Band tone="mi">
          <BandHead
            title={content.neighborhoods.title || 'שכונות ואזורים שאנו משרתים'}
            side={originFromPardesHana(content.cityName)}
            small
          />
          <Chips big items={content.neighborhoods.places.map((place) => ({ label: place }))} />
          <div className={t('txt8 mt8')}>
            {content.neighborhoods.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </Band>
      )}

      {content.localExamples && (
        <Band tone="wt">
          <BandHead title={content.localExamples.title} small />
          <div className={t('txt8')}>
            <p>{content.localExamples.paragraphs[0] || REGIONAL_PORTFOLIO_INTRO}</p>
          </div>
          <div className={t('more8')}>
            <Link href={content.localExamples.href} className={t('btn nv')}>
              {content.localExamples.label} <span className={t('ar')} aria-hidden="true">←</span>
            </Link>
          </div>
        </Band>
      )}

      <Band tone="dk">
        <BandHead title="בניית אתרים לפי אזור" side={content.areasIntro} small />
        <div className={t('chips6 big')}>
          {LOCAL_WEBSITE_PAGES.map((city) =>
            city.path === content.path ? (
              <span key={city.path} className={t('cur8')} aria-current="page">
                {city.name}
              </span>
            ) : (
              <Link key={city.path} href={city.path}>
                בניית אתרים {inCity(city.name)}
              </Link>
            )
          )}
        </div>
        {content.nearbyTowns.length > 0 && (
          <>
            <p className={t('nb8')}>יישובים נוספים באזור השירות:</p>
            <Chips items={content.nearbyTowns.map((town) => ({ label: town }))} />
          </>
        )}
      </Band>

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
        <Band tone="mi">
          <BandHead title={content.localSeoSection.title} side={content.localSeoSection.intro} small />
          <Grid cols={3}>
            {content.localSeoSection.cards.map((card, i) => (
              <Card key={card.title} n={i + 1} title={card.title}>
                <p>{card.description}</p>
              </Card>
            ))}
          </Grid>
          {content.localSeoSection.links.length > 0 && (
            <Chips big items={content.localSeoSection.links.map((link) => ({ label: link.label, href: link.href }))} />
          )}
        </Band>
      )}

      <Band tone="wt">
        <BandHead title="שאלות נפוצות" />
        <Accordion
          qAs="h3"
          items={content.faq.map((item) => ({ q: item.question, a: <p>{linkify(item.answer)}</p> }))}
        />
        <div className={t('fqm8')}>
          <FaqTopicMoreLink servicePath={content.path} />
        </div>
        <p className={t('rel8')}>
          למחירי פתיחה לדף נחיתה, אתר תדמית, חנות ומערכת:{' '}
          <Link href="/pricing">מחירון בניית אתרים</Link>
          .{' '}
          לעמוד הארצי: <Link href="/services/web-development">בניית אתרים</Link> ולעמוד{' '}
          <Link href="/services/web-development">{tadmitLabels.secondary}</Link>
          .
        </p>
      </Band>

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
