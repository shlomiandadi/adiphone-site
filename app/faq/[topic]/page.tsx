import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SetBreadcrumbLeaf } from '../../components/BreadcrumbLeaf';
import FaqAccordion from '../../components/FaqAccordion';
import PageBreadcrumbJsonLd from '../../components/PageBreadcrumbJsonLd';
import {
  KNOWN_FAQ_SLUGS,
  faqMetaDescription,
  faqPageJsonLd,
  isFaqTopic,
  normalizeFaqTopicParam,
  requireFaqTopic,
  relatedPagesForTopic,
  siblingTopics,
} from '../../../lib/faq';
import { t } from '../../t8/cx';
import { DEFAULT_OG_IMAGE } from '../../../lib/seo';

export const dynamic = 'force-static';
// true: if the Netlify handler drops the prerender manifest, known slugs still render 200.
// false 404s every /faq/[topic] after ISR even when the page HTML was built (PR 155 regression).
export const dynamicParams = true;
export const revalidate = false;

type PageProps = {
  params: { topic: string };
};

export function generateStaticParams() {
  return KNOWN_FAQ_SLUGS.map((topic) => ({ topic }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const slug = normalizeFaqTopicParam(params.topic);
  if (!isFaqTopic(slug)) {
    return { title: 'שאלות נפוצות' };
  }
  const data = requireFaqTopic(slug);
  const path = `https://topwebstack.co.il/faq/${data.topic}`;
  const description = faqMetaDescription(data);
  return {
    title: `${data.titleHe} — שאלות נפוצות`,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${data.titleHe} — שאלות נפוצות | Top Webstack`,
      description,
      url: path,
      type: 'website',
      locale: 'he_IL',
      siteName: 'Top Webstack',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      description,
    },
  };
}

export default function FaqTopicPage({ params }: PageProps) {
  const slug = normalizeFaqTopicParam(params.topic);
  // Known slugs must not call notFound(): Netlify Durable caches that 404.
  if (!isFaqTopic(slug)) notFound();
  const data = requireFaqTopic(slug);

  const related = relatedPagesForTopic(data.topic);
  const siblings = siblingTopics(data.topic, 3);
  const pathname = `/faq/${data.topic}`;
  const schema = faqPageJsonLd(data.items);

  return (
    <div className={t('tpl')}>
      <SetBreadcrumbLeaf title={data.titleHe} />
      <PageBreadcrumbJsonLd pathname={pathname} leafTitle={data.titleHe} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className={t('ahz legal lgh8')}>
        <div className={t('w')}>
          <div className={t('tx')}>
            <p className={t('fql8')}>
              <Link href="/faq">לכל השאלות הנפוצות</Link>
            </p>
            <h1>{data.titleHe}</h1>
            <p className={t('fqd8')}>{data.descriptionHe}</p>
          </div>
        </div>
      </section>

      <section className={t('zs wt sheet')} aria-label={data.titleHe}>
        <div className={t('w')}>
          <FaqAccordion items={data.items} />
        </div>
      </section>

      <section className={t('zs mi')}>
        <div className={t('w fqr8')}>
          <div>
            <h2>עמודים קשורים</h2>
            <ul>
              {related.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a href={link.href}>{link.label}</a>
                  ) : (
                    <Link href={link.href}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>נושאים נוספים</h2>
            <ul>
              {siblings.map((topic) => (
                <li key={topic.topic}>
                  <Link href={`/faq/${topic.topic}`}>{topic.titleHe}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
