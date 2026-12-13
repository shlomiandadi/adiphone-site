export type CodeFaq = {
  question: string;
  answerHtml: string;
};

/** Extra visible FAQs for posts whose body lives in Neon. Not written back to the database. */
export const BLOG_CODE_FAQS: Record<string, CodeFaq[]> = {
  'mh-zh-seo': [
    {
      question: 'מה זה SEO במילים פשוטות?',
      answerHtml:
        'SEO (קידום אתרים אורגני) הוא תהליך של שיפור האתר והתוכן כדי שגוגל יבין מה העסק מציע ויציג אותו בתוצאות החיפוש הטבעיות, בלי תשלום על כל קליק.',
    },
    {
      question: 'מה זה SEO טכני?',
      answerHtml:
        'SEO טכני הוא התשתית שמאפשרת למנועי חיפוש לסרוק ולהבין את האתר ביעילות: מהירות טעינה בנייד, אינדוקס תקין, מבנה כתובות URL נקי, היררכיית כותרות וסכמות נתונים מובנים (Schema).',
    },
    {
      question: 'אפשר לקדם אתר לבד?',
      answerHtml:
        'עסקים יכולים לבצע בעצמם פעולות בסיסיות כמו כתיבת תוכן ממוקד ועדכון פרופיל העסק בגוגל. כשנדרש מחקר מילות מפתח מעמיק, תיקונים טכניים או ליווי שוטף מול מתחרים, כדאי להיעזר ב<a href="/services/seo">שירות קידום אתרים מקצועי</a>.',
    },
  ],
  'mh-zh-kydvm-avrgny': [
    {
      question: 'מה זה קידום אורגני?',
      answerHtml:
        'קידום אורגני הוא הופעה בתוצאות החיפוש הטבעיות של גוגל בלי לשלם על כל קליק. הוא נשען על תוכן שעונה על השאלה, אתר תקין טכנית ואמון שנבנה לאורך זמן.',
    },
    {
      question: 'כמה זמן לוקח קידום אורגני?',
      answerHtml:
        'קידום אורגני הוא תהליך הדרגתי שמתפתח לאורך חודשים, בלי מועד מובטח מראש. הקצב מושפע ממצב האתר הנוכחי, איכות התוכן, סמכות הדומיין ורמת התחרות בנישה.',
    },
    {
      question: 'האם קידום אורגני מתאים לעסק קטן?',
      answerHtml:
        'כן, במיוחד כשלקוחות מחפשים את השירות באזור או בנישה מוגדרת. מתחילים מעמודי שירות ברורים ותיקון בסיס טכני, ומתקדמים בקצב מותאם דרך <a href="/services/seo">קידום אתרים אורגני לעסקים</a>.',
    },
  ],
  'What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change': [
    {
      question: 'מה ההבדל בין AEO, GEO ו-SEO?',
      answerHtml:
        '<strong>SEO</strong> משפר דירוג ברשימת התוצאות של גוגל. <strong>AEO</strong> ממקד את התוכן לתשובה ישירה בתיבות תשובה ועוזרים. <strong>GEO</strong> מתאים את האתר והישות לציטוט בתוך תשובות AI של ChatGPT, Gemini ו-Perplexity. לפרטים: <a href="/services/aeo-geo">שירותי AEO ו-GEO</a>.',
    },
    {
      question: 'איך גורמים ל-ChatGPT להמליץ על העסק שלי?',
      answerHtml:
        'מפרסמים תוכן שפותח בתשובה ישירה לשאלות לקוחות, מטמיעים סכמות Organization ו-FAQPage, שומרים על עקביות מלאה בשם, כתובת וטלפון בכל הרשת, ובונים אזכורים חיצוניים וביקורות אמיתיות.',
    },
  ],
  'ptrvnvt-bynh-mlakvtyt': [
    {
      question: 'איך עסק קטן יכול להשתמש בבינה מלאכותית?',
      answerHtml:
        'עסק קטן יכול להשתמש ב-AI למענה מהיר בשירות לקוחות, סינון ואיסוף לידים, ניסוח טיוטות תוכן ואוטומציה של משימות חוזרות בין טפסים לוואטסאפ ול-CRM. ראו עוד בעמוד <a href="/services/ai">פתרונות AI לעסקים</a>.',
    },
    {
      question: 'האם צ׳אטבוט AI מתאים לעסק שלי?',
      answerHtml:
        'צ׳אטבוט מתאים כשיש שאלות חוזרות מלקוחות או צורך במענה ראשוני מהיר גם מחוץ לשעות הפעילות. אם הפניות דורשות ייעוץ מורכב בלבד, מספיק טופס קצר. פירוט במדריך <a href="/blog/ai-bot-for-businesses">בוט AI לעסקים</a>.',
    },
  ],
  'nyhvl-kmpyyn-mmvmn': [
    {
      question: 'כמה תקציב צריך לקמפיין ממומן?',
      answerHtml:
        'תקציב לקמפיין ממומן נקבע לפי עלות לקליק בתחום, היקף האזור הגיאוגרפי, מספר השירותים שמקדמים ורמת התחרות במכרז המודעות. קובעים תקציב חודשי שקוף בהתאם ליכולת ולמטרות העסק.',
    },
    {
      question: 'מה עדיף לעסק קטן: גוגל או מטא?',
      answerHtml:
        'גוגל מתאים כשלקוחות כבר מחפשים שירות מיידי עם כוונת רכישה גבוהה. מטא (פייסבוק ואינסטגרם) מתאימה לבניית חשיפה ויצירת ביקוש ויזואלי. להשוואה וליווי ראו <a href="/services/ppc">ניהול קמפיינים ממומנים (PPC)</a>.',
    },
  ],
  'bnyyt-atrym-laskym-ktnym': [
    {
      question: 'בניית אתרים לעסקים קטנים מתחילה בדף נחיתה או באתר מלא?',
      answerHtml:
        'עסק עם שירות אחד ומסר אחד יכול להתחיל בדף נחיתה החל מ-799 ₪ (מוכן ביום אחד). כשיש כמה שירותים וקהל שבודק אתכם לפני שיחה, אתר תדמית החל מ-1,499 ₪ (מוכן ביום אחד) מתאים יותר. הפירוט בעמוד <a href="/services/web-development">בניית אתר תדמית</a>.',
    },
    {
      question: 'כמה זמן לוקח לבנות אתר לעסק קטן?',
      answerHtml:
        'דף נחיתה ואתר תדמית ממוקד לעסק קטן מוכנים ביום אחד מרגע שהחומרים והאישור זמינים. בחנות אונליין או במערכת מורכבת לוח הזמנים נקבע באפיון לפי היקף הקטלוג והאינטגרציות.',
    },
  ],
  shopify: [
    {
      question: 'האם שופיפיי תומך בעברית ובסליקה ישראלית?',
      answerHtml:
        'כן, שופיפיי תומך בממשק חנות בעברית עם תבניות RTL ובחיבור לספקי סליקה ישראליים מובילים. המגבלה העיקרית היא תלות בדמי מנוי חודשיים, עמלות סליקה והתאמות מתקדמות של תבניות ותוספים.',
    },
    {
      question: 'שופיפיי או ווקומרס - מה עדיף בישראל?',
      answerHtml:
        'שופיפיי עדיפה כשרוצים הקמה מהירה ותשתית ענן מנוהלת בלי תחזוקת שרת. ווקומרס עדיפה כשרוצים שליטה מלאה בקוד, בעיצוב וב-SEO בלי עלות רישוי חודשית לפלטפורמה. להרחבה ראו <a href="/services/ecommerce">בניית חנות וירטואלית</a>.',
    },
  ],
  'ptrvnvt-bann': [
    {
      question: 'מה ההבדל בין SaaS, PaaS ו-IaaS?',
      answerHtml:
        '<strong>IaaS</strong> מספק תשתית שרתים ואחסון לניהולכם. <strong>PaaS</strong> מספק סביבת הרצה ופריסה לאפליקציות בלי לנהל מערכת הפעלה. <strong>SaaS</strong> מספק תוכנה מוכנה לשימוש בדפדפן על בסיס מנוי.',
    },
    {
      question: 'איך בוחרים פתרון ענן לעסק קטן?',
      answerHtml:
        'בוחנים שלושה קריטריונים: התאמה לתקציב ולמודל חיוב צפוי, רמת האבטחה והגיבויים הנדרשת למידע העסקי, וקלות התפעול והרחבת המשאבים בעתיד. לייעוץ והקמה ראו <a href="/services/cloud">שירותי ענן לעסקים</a>.',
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
