import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL } from '../../lib/local-website-building';
import { LEGAL_TRADE_NAME, buildNicheJsonLd, type WebDevNicheContent } from '../../lib/web-dev-niches';
import Hero3D from './hero3d/Hero3D';
import ServiceCtaBanner from './ServiceCtaBanner';
import FaqTopicMoreLink from './FaqTopicMoreLink';
import { t } from '../t8/cx';
import { Accordion, Band, BandHead, Card, Grid } from '../t8/inner';

type Props = {
  content: WebDevNicheContent;
};

export default function WebDevNichePage({ content }: Props) {
  const schema = buildNicheJsonLd(content);
  const cityLinks = content.relatedLinks.filter((link) => link.href.startsWith('/services/bniyat-atarim-'));
  const otherLinks = content.relatedLinks.filter((link) => !link.href.startsWith('/services/bniyat-atarim-'));

  const tones = ['wt', 'mi'] as const;
  let n = 0;
  const next = () => ++n;

  return (
    <div className={t('tpl')} dir="rtl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Hero3D
        theme="web-development"
        title={content.h1}
        subtitle={content.subtitle}
        eyebrow={content.eyebrow}
        ctas={[
          { href: '/contact#contact-form', label: 'שיחת אפיון' },
          { href: `tel:${PHONE_TEL}`, label: `חייגו ${PHONE_DISPLAY}`, variant: 'secondary' },
        ]}
      />

      <main>
        <Band tone="wt" sheet labelledBy="niche-intro">
          <BandHead index={next()} id="niche-intro" title="למי מיועד העמוד" />
          <div className={t('txt8')}>
            {content.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Band>

        <Band tone="mi" labelledBy="niche-problems">
          <BandHead index={next()} id="niche-problems" title={content.problemsTitle} />
          <Grid cols={2}>
            {content.problems.map((item, i) => (
              <Card key={item.title} n={i + 1} title={item.title}>
                <p>{item.description}</p>
              </Card>
            ))}
          </Grid>
        </Band>

        <Band tone="wt" labelledBy="niche-build">
          <BandHead index={next()} id="niche-build" title={content.buildTitle} />
          <Grid cols={2}>
            {content.buildItems.map((item, i) => (
              <Card key={item.title} n={i + 1} title={item.title}>
                <p>{item.description}</p>
              </Card>
            ))}
          </Grid>
        </Band>

        {content.extraSections.map((section, index) => (
          <Band key={section.title} tone={tones[(index + 1) % 2]} labelledBy={`niche-extra-${index}`}>
            <BandHead index={next()} id={`niche-extra-${index}`} title={section.title} />
            <div className={t('txt8')}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul className={t('nqx8')}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Band>
        ))}

        <Band tone={tones[(content.extraSections.length + 1) % 2]} labelledBy="niche-process">
          <BandHead index={next()} id="niche-process" title={content.processTitle} />
          <ol className={t('g8 g8-4 nqs8')}>
            {content.process.map((step, index) => (
              <li key={step.title} className={t('c6 rz')}>
                <div className={t('n')}>{String(index + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Band>

        <Band tone={tones[content.extraSections.length % 2]} labelledBy="niche-trust">
          <BandHead index={next()} id="niche-trust" title={content.trustTitle} />
          <div className={t('txt8')}>
            {content.trustParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Band>

        <Band tone={tones[(content.extraSections.length + 1) % 2]} labelledBy="niche-local-seo">
          <BandHead index={next()} id="niche-local-seo" title={content.localSeoTitle} />
          <div className={t('txt8')}>
            {content.localSeoParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            {cityLinks.length ? (
              <p>
                אזורי שירות שכבר יש להם עמוד באתר:{' '}
                {cityLinks.map((link, index) => (
                  <span key={link.href}>
                    {index > 0 ? (index === cityLinks.length - 1 ? ' ו' : ', ') : null}
                    <Link href={link.href}>{link.label}</Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
        </Band>

        {content.pricingSection ? (
          <Band tone={tones[content.extraSections.length % 2]} labelledBy="niche-pricing">
            <BandHead index={next()} id="niche-pricing" title={content.pricingSection.title} />
            <div className={t('txt8')}>
              <ul className={t('nqx8')}>
                {content.pricingSection.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                לכל חבילות בניית האתרים, תחזוקה ואחסון: <Link href="/pricing">מחירון בניית אתרים</Link>.
              </p>
            </div>
          </Band>
        ) : null}

        <Band tone="dk" labelledBy="niche-faq">
          <BandHead index={next()} id="niche-faq" title="שאלות נפוצות" />
          <Accordion
            qAs="h3"
            items={content.faq.map((item) => ({
              q: item.question,
              a: item.answer.includes('<a ') ? (
                <p dangerouslySetInnerHTML={{ __html: item.answer }} />
              ) : (
                <p>{item.answer}</p>
              ),
            }))}
          />
          <FaqTopicMoreLink servicePath={content.path} />
        </Band>

        <nav className={t('zs wt tight nln8')} aria-label="קישורים פנימיים">
          <div className={t('w')}>
            <p>
              {otherLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? ' · ' : null}
                  <Link href={link.href}>{link.label}</Link>
                </span>
              ))}
            </p>
            <p className={t('nlt8')}>{LEGAL_TRADE_NAME}</p>
          </div>
        </nav>
      </main>

      <ServiceCtaBanner
        title={content.ctaTitle}
        text={content.ctaText}
        whatsappText={content.whatsappText}
        serviceKey="web-development"
      />
    </div>
  );
}
