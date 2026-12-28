import { omitBreadcrumbList } from '../lib/cms/breadcrumbShared';
import { stripVatFromUnknown, stripVatWording } from '../lib/stripVatWording';
import { t } from '../app/t8/cx';
import { dropHiddenFaq, faqPageSchema, newQuestions, readableText } from './faq-schema';
import { getSeoAgentPageOverride } from './state';
import type { SeoAgentFaqItem } from './types';

function parseSchemaMarkup(value: string): unknown | null {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

const cleanFaq = (items: SeoAgentFaqItem[] | undefined) =>
  (items || []).map((item) => ({
    question: stripVatWording(item.question),
    answer: stripVatWording(item.answer),
  }));

/** Every page already emits one Hebrew BreadcrumbList from the layout. */
const storedSchema = (value: string | undefined, visibleText: string) =>
  dropHiddenFaq(stripVatFromUnknown(omitBreadcrumbList(value ? parseSchemaMarkup(value) : null)), visibleText);

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Short answer for the start of a blog article. Renders nothing without an override. */
export async function SeoAgentShortAnswer({ path }: { path: string }) {
  const answer = stripVatWording((await getSeoAgentPageOverride(path))?.shortAnswer || '');
  if (!answer) return null;
  return (
    <div data-seo-agent-answer className={t('aeb8')} style={{ marginBottom: 34 }}>
      <p style={{ marginTop: 0 }}>{answer}</p>
    </div>
  );
}

/**
 * FAQ for the end of a blog article, plus the override JSON-LD.
 * `articleHtml` is the article as rendered above it: a question it already asks is not repeated.
 * `articleHasFaqSchema`: the article's own JSON-LD has a FAQPage, and a page may carry only one.
 */
export async function SeoAgentFaq({
  path,
  articleHtml,
  articleHasFaqSchema,
}: {
  path: string;
  articleHtml: string;
  articleHasFaqSchema: boolean;
}) {
  const override = await getSeoAgentPageOverride(path);
  if (!override) return null;

  const articleText = readableText(articleHtml);
  const faq = newQuestions(cleanFaq(override.faq), articleText);
  const stored = storedSchema(override.schemaMarkup, articleHasFaqSchema || faq.length ? '' : articleText);
  const faqSchema = articleHasFaqSchema ? null : faqPageSchema(faq);

  return (
    <>
      {stored ? <JsonLd data={stored} /> : null}
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      {faq.length > 0 ? (
        <section
          data-seo-agent-faq
          className="blog-post-article prose prose-lg max-w-none"
          aria-labelledby="seo-agent-faq-title"
        >
          <h2 id="seo-agent-faq-title">
            {articleHtml.includes('faq-section') ? 'שאלות נוספות' : 'שאלות נפוצות'}
          </h2>
          <div className="faq-section">
            {faq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

/**
 * Injects override FAQ + JSON-LD for one path.
 * Renders nothing when the store has no override, so current pages stay unchanged.
 */
export async function SeoAgentPageExtras({ path }: { path: string }) {
  const override = await getSeoAgentPageOverride(path);
  if (!override) return null;

  const faq = cleanFaq(override.faq);
  const schema = storedSchema(override.schemaMarkup, faq.map((item) => item.question).join('\n'));

  if (!schema && faq.length === 0) return null;

  return (
    <>
      {schema ? <JsonLd data={schema} /> : null}
      {faq.length > 0 ? (
        <section
          data-seo-agent-faq
          className="py-16 bg-gray-50"
          aria-labelledby="seo-agent-faq-title"
        >
          <div className="container mx-auto px-4 max-w-4xl">
            <h2
              id="seo-agent-faq-title"
              className="text-3xl font-bold text-gray-900 mb-8 text-center"
            >
              שאלות נפוצות
            </h2>
            <div className="space-y-4">
              {faq.map((item) => (
                <details
                  key={item.question}
                  className="bg-white rounded-xl shadow-md border border-gray-100 px-6 py-5"
                >
                  <summary className="text-lg font-semibold text-gray-900 cursor-pointer">
                    {item.question}
                  </summary>
                  <p className="pt-4 text-gray-600 leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
