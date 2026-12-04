import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { relatedArticleLinks } from './related-content.ts';

describe('relatedArticleLinks', () => {
  test('SEO posts point at the two underlinked guides', () => {
    const hrefs = relatedArticleLinks('kydvm-atrym-avrgny', 'קידום אתרים').map((item) => item.href);
    assert.ok(hrefs.includes('/blog/mh-zh-seo'));
    assert.ok(hrefs.includes('/blog/ayk-lbchvr-chbrt-kydvm-atrym'));
  });

  test('AI posts point at the AI guide, AEO page, and ChatGPT Business Hub', () => {
    const hrefs = relatedArticleLinks('ai-bot-for-businesses', 'AI').map((item) => item.href);
    assert.ok(hrefs.includes('/blog/ptrvnvt-bynh-mlakvtyt'));
    assert.ok(hrefs.includes('/services/aeo-geo'));
    assert.ok(hrefs.includes('/services/chatgpt-business-hub'));
    const aiGuide = relatedArticleLinks('ptrvnvt-bynh-mlakvtyt', 'בינה מלאכותית').map((item) => item.href);
    assert.ok(aiGuide.includes('/services/chatgpt-business-hub'));
  });

  test('small-business website post points at web-development and a city page', () => {
    const hrefs = relatedArticleLinks('bnyyt-atrym-laskym-ktnym', 'בניית אתרים').map((item) => item.href);
    assert.ok(hrefs.includes('/services/web-development'));
    assert.ok(hrefs.includes('/services/bniyat-atarim-haifa'));
  });
});
