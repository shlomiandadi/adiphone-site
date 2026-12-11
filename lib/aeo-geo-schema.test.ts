import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';
import { AI_VISIBILITY_REPORT_CARDS, FAQ } from '../app/services/aeo-geo/content.ts';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const pageSource = readFileSync(join(repoRoot, 'app/services/aeo-geo/page.tsx'), 'utf8');
const contentSource = readFileSync(join(repoRoot, 'app/services/aeo-geo/content.ts'), 'utf8');

describe('aeo-geo service page content', () => {
  test('FAQPage JSON-LD is built from the visible FAQ array', () => {
    assert.match(pageSource, /'@type': 'FAQPage'/);
    assert.match(pageSource, /FAQ\.map\(\(item\) =>/);
    assert.ok(FAQ.length >= 5 && FAQ.length <= 10);
    for (const item of FAQ) {
      assert.ok(item.question.trim().length > 0);
      assert.ok(item.answer.trim().length > 40);
    }
  });

  test('links to SEO service and AEO blog, with no pricing copy', () => {
    assert.match(pageSource, /href="\/services\/seo"/);
    assert.match(contentSource, /AEO_BLOG_HREF = '\/blog\/aeo'/);
    assert.doesNotMatch(pageSource + contentSource, /מחיר|₪|\bpricing\b|\bprice\b/i);
    assert.doesNotMatch(contentSource, /לקוח בשם|עלייה של \d|%\s*גידול/);
  });

  test('monthly AI visibility report is server-rendered before the FAQ', () => {
    assert.match(pageSource, /id="ai-visibility-report"/);
    assert.match(pageSource, /דוח נראות חודשי בתשובות ה-AI של גוגל/);
    assert.match(pageSource, /AI_VISIBILITY_REPORT_CARDS\.map/);
    assert.equal(pageSource.includes("'use client'"), false);
    assert.equal(AI_VISIBILITY_REPORT_CARDS.length, 5);
    const reportIndex = pageSource.indexOf('id="ai-visibility-report"');
    const faqIndex = pageSource.indexOf('aeo-faq-heading');
    assert.ok(reportIndex > 0 && faqIndex > reportIndex);
    assert.doesNotMatch(contentSource, /ככל שהנתונים זמינים/);
  });
});

describe('analytics service page AI report link', () => {
  test('points to the AEO/GEO monthly visibility report', () => {
    const analyticsSource = readFileSync(
      join(repoRoot, 'app/services/analytics/page.tsx'),
      'utf8',
    );
    assert.match(
      analyticsSource,
      /href="\/services\/aeo-geo#ai-visibility-report"/,
    );
    assert.match(analyticsSource, /דוח הנראות החודשי בתשובות AI/);
  });
});
