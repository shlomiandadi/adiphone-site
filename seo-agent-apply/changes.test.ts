import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { hasTextSlot, recordSeoAgentChange, revertSeoAgentChange, unsupportedTextPath } from './changes.ts';
import { dropHiddenFaq, faqPageSchema, newQuestions, readableText } from './faq-schema.ts';
import { parseSeoAgentPayload, serializeSeoAgentState } from './payload.ts';
import { reduceSeoAgentState } from './reduce.ts';
import type { SeoAgentApplyPayload, SeoAgentStoreState } from './types.ts';

const PATH = '/blog/x';
const FAQ = [
  { question: 'כמה זמן לוקח לבנות אתר?', answer: 'תלוי בהיקף האתר ובתכנים.' },
  { question: 'מה צריך להכין מראש?', answer: 'טקסטים, תמונות ולוגו.' },
];
const start = (): SeoAgentStoreState => ({
  pages: { [PATH]: { title: 'כותרת שמורה', description: 'תיאור שמור' }, '/about': { title: 'אודות' } },
  redirects: [{ from: '/old', to: PATH, status: 301 }],
  llms: 'שורה קיימת',
  changes: [],
});
const apply = (state: SeoAgentStoreState, payload: SeoAgentApplyPayload) =>
  recordSeoAgentChange(state, reduceSeoAgentState(state, payload).state, payload.changeId || '');
const content = ({ pages, redirects, llms }: SeoAgentStoreState) => ({ pages, redirects, llms });
const undo = (state: SeoAgentStoreState, id: string) => {
  const result = revertSeoAgentChange(state, id);
  assert.ok(result);
  return result;
};

describe('seo-agent undo', () => {
  test('undo keeps the title and description that were stored before the change', () => {
    const before = start();
    const after = apply(before, { action: 'apply_change', changeId: 'c1', path: PATH, shortAnswer: 'תשובה', faq: FAQ, title: 'כותרת חדשה' });
    assert.equal(after.pages[PATH].shortAnswer, 'תשובה');
    assert.equal(after.pages[PATH].title, 'כותרת חדשה');
    const result = undo(after, 'c1');
    assert.deepEqual(content(result.state), content(before));
    assert.deepEqual(result.kept, []);
    assert.deepEqual(result.touched, [PATH]);
  });

  test('a page with nothing stored before goes back to having no override', () => {
    const after = apply(start(), { action: 'apply_change', changeId: 'c1', path: '/blog/new', shortAnswer: 'תשובה' });
    assert.equal('/blog/new' in undo(after, 'c1').state.pages, false);
  });

  test('llms.txt, redirects and a removed override are undone too', () => {
    const before = start();
    const after = apply(before, { action: 'apply_change', changeId: 'c1', llmsTxt: 'חדש', redirects: [{ from: '/a', to: '/b' }], overrides: { '/about': null } });
    assert.equal(after.llms, 'חדש');
    assert.equal('/about' in after.pages, false);
    assert.deepEqual(content(undo(after, 'c1').state), content(before));
  });

  test('an unknown or empty change id reverts nothing', () => {
    const after = apply(start(), { action: 'apply_change', changeId: 'c1', path: PATH, title: 'חדש' });
    assert.equal(revertSeoAgentChange(after, 'c2'), null);
    assert.equal(revertSeoAgentChange(after, ''), null);
    assert.equal(revertSeoAgentChange({ ...start(), changes: undefined }, 'c1'), null);
  });

  test('a later change is kept, and undoing both in either order returns to the start', () => {
    const before = start();
    const one = apply(before, { action: 'apply_change', changeId: 'c1', path: PATH, title: 'ראשונה', shortAnswer: 'תשובה' });
    const two = apply(one, { action: 'apply_change', changeId: 'c2', path: PATH, title: 'שנייה' });
    const first = undo(two, 'c1');
    assert.equal(first.state.pages[PATH].title, 'שנייה');
    assert.equal(first.state.pages[PATH].shortAnswer, undefined);
    // A title also sets the social title, so both now belong to the second change.
    assert.deepEqual(first.kept, [`${PATH} title`, `${PATH} ogTitle`]);
    assert.deepEqual(content(undo(first.state, 'c2').state), content(before));
    assert.deepEqual(content(undo(undo(two, 'c2').state, 'c1').state), content(before));
  });

  test('sending the same change twice, and undoing it twice, is safe', () => {
    const before = start();
    const payload = { action: 'apply_change', changeId: 'c1', path: PATH, title: 'חדש' };
    const twice = apply(apply(before, payload), payload);
    assert.equal(twice.changes?.length, 1);
    const once = undo(twice, 'c1');
    assert.deepEqual(content(once.state), content(before));
    const again = undo(once.state, 'c1');
    assert.equal(again.already, true);
    assert.deepEqual(content(again.state), content(before));
  });

  test('history survives storage, a change without an id, and stays bounded', () => {
    let state = apply(start(), { action: 'apply_change', changeId: 'c0', path: PATH, title: 'ת0' });
    state = apply(state, { action: 'apply', path: '/about', title: 'בלי מזהה' });
    const stored = parseSeoAgentPayload(serializeSeoAgentState(state));
    assert.equal(stored?.changes?.[0].changeId, 'c0');
    assert.equal(undo(stored as SeoAgentStoreState, 'c0').state.pages[PATH].title, 'כותרת שמורה');
    for (let i = 1; i <= 80; i += 1) state = apply(state, { action: 'apply_change', changeId: `c${i}`, path: PATH, title: `ת${i}` });
    assert.equal(state.changes?.length, 60);
    assert.equal(state.changes?.at(-1)?.changeId, 'c80');
  });

  test('a protected service page is never written, so it has nothing to undo', () => {
    const after = apply(start(), { action: 'apply_change', changeId: 'c1', path: '/services/seo', title: 'אסור', shortAnswer: 'אסור' });
    assert.equal('/services/seo' in after.pages, false);
    assert.deepEqual(undo(after, 'c1').restored, []);
  });
});

describe('seo-agent text placement', () => {
  test('only blog articles have a place for the text', () => {
    assert.equal(hasTextSlot('https://topwebstack.co.il/blog/x/'), true);
    for (const path of ['/blog', '/blog/tag/seo', '/blog/kama-oleh-bniyat-atar-2026', '/faq/web-development', '/services/seo', '/']) {
      assert.equal(hasTextSlot(path), false, path);
      assert.equal(unsupportedTextPath({ path, shortAnswer: 'תשובה' }), true, path);
      assert.equal(unsupportedTextPath({ changeId: 'c1', overrides: { [path]: { faq: FAQ } } }), true, path);
      assert.equal(unsupportedTextPath({ changeId: 'c1', path, title: 'רק כותרת' }), false, path);
    }
    assert.equal(unsupportedTextPath({ changeId: 'c1', path: PATH, shortAnswer: 'תשובה', faq: FAQ }), false);
  });
});

describe('seo-agent FAQ schema', () => {
  const schema = faqPageSchema(FAQ);
  const article = { '@type': 'BlogPosting', headline: 'x' };

  test('FAQPage stays only when every question can be read on the page', () => {
    const html = `<h3>כמה זמן  לוקח <b>לבנות</b> אתר?</h3><p>מה צריך להכין מראש?</p>`;
    assert.deepEqual(dropHiddenFaq(schema, readableText(html)), schema);
    assert.equal(dropHiddenFaq(schema, FAQ[0].question), null);
    assert.equal(dropHiddenFaq(schema, ''), null);
    assert.equal(dropHiddenFaq({ '@type': 'FAQPage' }, 'טקסט'), null);
  });

  test('questions inside a script are not visible', () => {
    assert.equal(dropHiddenFaq(schema, readableText(`<script>${JSON.stringify(schema)}</script>`)), null);
  });

  test('other schema is left alone, also in arrays and graphs', () => {
    assert.deepEqual(dropHiddenFaq(article, ''), article);
    assert.deepEqual(dropHiddenFaq([article, schema], ''), [article]);
    assert.deepEqual(dropHiddenFaq({ '@graph': [schema, article] }, ''), { '@graph': [article] });
    assert.equal(dropHiddenFaq({ '@graph': [schema] }, ''), null);
    assert.equal(dropHiddenFaq(null, ''), null);
  });

  test('a question the article already asks is not repeated', () => {
    assert.deepEqual(newQuestions(FAQ, readableText(`<h3>${FAQ[0].question}</h3>`)), [FAQ[1]]);
    assert.equal(faqPageSchema([]), null);
  });
});
