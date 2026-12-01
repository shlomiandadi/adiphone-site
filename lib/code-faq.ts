export type CodeFaq = {
  question: string;
  answerHtml: string;
};

/** Extra visible FAQs for posts whose body lives in Neon. Not written back to the database. */
export const BLOG_CODE_FAQS: Record<string, CodeFaq[]> = {
  'mh-zh-kydvm-avrgny': [
    {
      question: 'מה זה קידום אורגני בקצרה?',
      answerHtml:
        'קידום אורגני הוא הופעה בתוצאות החיפוש של גוגל בלי תשלום על כל קליק. הוא נשען על תוכן שעונה על השאלה, על אתר שאפשר לסרוק, ועל אמון שנבנה לאורך זמן. זה לא קמפיין שנדלק ונכבה ביום אחד.',
    },
    {
      question: 'קידום אורגני מתאים גם לעסק מקומי?',
      answerHtml:
        'כן, כשלקוחות מחפשים את השירות באזור שלכם. מתחילים מעמוד ברור ומפרופיל גוגל מעודכן, ורק אחר כך מחליטים אם צריך ליווי חודשי. אפשר לפתוח ב<a href="/services/seo">ייעוץ חינם לקידום אתרים</a>.',
    },
  ],
  'bnyyt-atrym-laskym-ktnym': [
    {
      question: 'בניית אתרים לעסקים קטנים מתחילה בדף נחיתה או באתר מלא?',
      answerHtml:
        'עסק עם שירות אחד ומסר אחד יכול להתחיל בדף נחיתה מ-2,500 ₪. כשיש כמה שירותים וקהל שבודק אתכם לפני שיחה, אתר תדמית מ-6,500 ₪ מתאים יותר. הפירוט בעמוד <a href="/services/web-development">בניית אתר תדמית</a>.',
    },
    {
      question: 'כמה זמן לוקח לבנות אתר לעסק קטן?',
      answerHtml:
        'כשהטקסטים והתמונות מוכנים ויש מי שמאשר, אתר ממוקד מתקדם לרוב תוך 14–21 יום. בלי תוכן או בלי בעל החלטה, לוח הזמנים מתארך. בשיחה קובעים מועד אמיתי, לא הערכה כללית.',
    },
  ],
  shopify: [
    {
      question: 'מתי אתר שופיפיי מתאים יותר מחנות בוורדפרס?',
      answerHtml:
        'כשרוצים חנות עם סליקה וניהול מלאי בלי לתחזק שרת בעצמכם. כשצריך מבנה ועיצוב חופשיים לגמרי, בודקים גם וורדפרס. את ההקמה עצמה אפשר לעשות אצלנו ב<a href="/services/ecommerce">הקמת חנות אונליין</a>.',
    },
    {
      question: 'אפשר לקבל ייעוץ חינם לפני שבוחרים שופיפיי?',
      answerHtml:
        'כן. בשיחה קצרה בודקים כמה מוצרים יש, איך גובים תשלום, ומי יעדכן את החנות אחרי ההשקה. אם שופיפיי לא מתאים לעסק, אומרים את זה לפני שמתחילים.',
    },
  ],
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function plainFaqText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function detailsHtml(item: CodeFaq): string {
  return `<details class="faq-item" data-code-faq itemscope itemprop="mainEntity" itemtype="https://schema.org/Question"><summary itemprop="name">${escapeHtml(item.question)}</summary><div class="faq-answer" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">${item.answerHtml}</p></div></details>`;
}

/** Insert code FAQs into an existing faq-section, or append one. Idempotent. */
export function injectCodeFaqs(html: string, slug?: string): string {
  const items = slug ? BLOG_CODE_FAQS[slug] : undefined;
  if (!html || !items?.length || html.includes('data-code-faq')) return html;
  const block = items.map(detailsHtml).join('');
  const marker = 'class="faq-section"';
  const idx = html.indexOf(marker);
  if (idx >= 0) {
    const gt = html.indexOf('>', idx);
    if (gt >= 0) return `${html.slice(0, gt + 1)}${block}${html.slice(gt + 1)}`;
  }
  return `${html}\n<h2>שאלות נפוצות</h2><div class="faq-section" itemscope itemtype="https://schema.org/FAQPage">${block}</div>`;
}

function questionNode(item: CodeFaq) {
  return {
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: plainFaqText(item.answerHtml) },
  };
}

function appendToFaqPage(node: Record<string, unknown>, items: CodeFaq[]) {
  const main = Array.isArray(node.mainEntity) ? node.mainEntity : [];
  const names = new Set(
    main
      .map((entry) =>
        entry && typeof entry === 'object' && 'name' in entry ? String((entry as { name?: unknown }).name || '') : ''
      )
      .filter(Boolean)
  );
  for (const item of items) {
    if (!names.has(item.question)) main.push(questionNode(item));
  }
  node.mainEntity = main;
}

function walk(node: unknown, items: CodeFaq[], found: { value: boolean }): unknown {
  if (Array.isArray(node)) return node.map((entry) => walk(entry, items, found));
  if (!node || typeof node !== 'object') return node;
  const record = node as Record<string, unknown>;
  if (record['@type'] === 'FAQPage') {
    appendToFaqPage(record, items);
    found.value = true;
  }
  if (Array.isArray(record['@graph'])) {
    record['@graph'] = walk(record['@graph'], items, found);
  }
  return record;
}

/** Add the same questions to FAQPage JSON-LD. Leaves stored Neon markup otherwise intact. */
export function mergeCodeFaqsIntoSchema(slug: string, json: string): string {
  const items = BLOG_CODE_FAQS[slug];
  if (!items?.length) return json;
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(questionNode),
  };
  if (!json.trim()) return JSON.stringify(faqPage);

  try {
    const parsed = JSON.parse(json);
    const found = { value: false };
    const next = walk(parsed, items, found);
    if (!found.value) {
      if (Array.isArray(next)) return JSON.stringify([...next, faqPage]);
      return JSON.stringify([next, faqPage]);
    }
    return JSON.stringify(next);
  } catch {
    return json;
  }
}
