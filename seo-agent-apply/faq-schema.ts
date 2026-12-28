import type { SeoAgentFaqItem } from './types';

type Node = Record<string, unknown>;

/** Text a visitor can read: no scripts, styles or tags, entities decoded, one space between words. */
export function readableText(html: string): string {
  return html
    .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#0?39;|&#x27;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const typesOf = (node: Node): string[] =>
  (Array.isArray(node['@type']) ? node['@type'] : [node['@type']]).map((type) => String(type || ''));

function faqQuestions(node: Node): string[] {
  const main = Array.isArray(node.mainEntity) ? node.mainEntity : node.mainEntity ? [node.mainEntity] : [];
  return main.map((item) => (item && typeof item === 'object' ? readableText(String((item as Node).name || '')) : ''));
}

/** Google requires FAQ markup to match questions a visitor can see. Drops every FAQPage that does not. */
export function dropHiddenFaq(schema: unknown, visibleText: string): unknown {
  if (Array.isArray(schema)) {
    const rest = schema.map((item) => dropHiddenFaq(item, visibleText)).filter((item) => item != null);
    return rest.length ? rest : null;
  }
  if (!schema || typeof schema !== 'object') return schema ?? null;
  const node = schema as Node;
  if (typesOf(node).includes('FAQPage')) {
    const questions = faqQuestions(node);
    return questions.length > 0 && questions.every((question) => question && visibleText.includes(question)) ? node : null;
  }
  if (Array.isArray(node['@graph'])) {
    const graph = dropHiddenFaq(node['@graph'], visibleText);
    return graph ? { ...node, '@graph': graph } : null;
  }
  return node;
}

/** Questions the page does not already ask in its own text. */
export function newQuestions(faq: SeoAgentFaqItem[], pageText: string): SeoAgentFaqItem[] {
  return faq.filter((item) => !pageText.includes(readableText(item.question)));
}

export function faqPageSchema(faq: SeoAgentFaqItem[]): Node | null {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
