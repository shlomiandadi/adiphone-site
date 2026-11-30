import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import {
  blogTagCanonicalPath,
  blogTagSpaceRedirectPath,
  hyphenatedTagSlug,
  isBlogTagPath,
  isRetiredHomeTag,
  RETIRED_HOME_TAG_DESTINATION,
  RETIRED_HOME_TAG_PATH,
  RETIRED_HOME_TAG_PATH_ENCODED,
  RETIRED_HOME_TAG_SLUG,
  retiredHomeTagRedirectPath,
} from './blogTagUrl.ts';

const require = createRequire(import.meta.url);
const nextConfig = require('../next.config.js');

describe('blog tag URLs', () => {
  test('hyphenates spaces and %20 to a single slug', () => {
    assert.equal(
      hyphenatedTagSlug('בנייה וקידום אתרים מקצועיים'),
      'בנייה-וקידום-אתרים-מקצועיים'
    );
    assert.equal(
      hyphenatedTagSlug(encodeURIComponent('בנייה וקידום אתרים מקצועיים')),
      'בנייה-וקידום-אתרים-מקצועיים'
    );
    assert.equal(hyphenatedTagSlug('organic-seo'), 'organic-seo');
  });

  test('canonical path is the hyphen version', () => {
    assert.equal(
      blogTagCanonicalPath('בנייה וקידום אתרים מקצועיים'),
      '/blog/tag/בנייה-וקידום-אתרים-מקצועיים'
    );
  });

  test('space URL redirects once to hyphen URL; hyphen does not redirect', () => {
    const hebrew = 'בנייה וקידום אתרים מקצועיים';
    const hyphen = `/blog/tag/${hebrew.replace(/\s+/g, '-')}`;
    assert.equal(blogTagSpaceRedirectPath(`/blog/tag/${hebrew}`), hyphen);
    assert.equal(
      blogTagSpaceRedirectPath(`/blog/tag/${encodeURIComponent(hebrew)}`),
      hyphen
    );
    assert.equal(blogTagSpaceRedirectPath(`${hyphen}/`), null);
    assert.equal(blogTagSpaceRedirectPath(hyphen), null);
    assert.equal(blogTagSpaceRedirectPath('/blog/tag/organic-seo'), null);
    assert.equal(blogTagSpaceRedirectPath('/blog'), null);
  });

  test('identifies tag paths for sitemap exclusion', () => {
    assert.equal(isBlogTagPath('/blog/tag/organic-seo'), true);
    assert.equal(isBlogTagPath('/blog/tag/'), true);
    assert.equal(isBlogTagPath('/blog/organic-seo'), false);
    assert.equal(isBlogTagPath('/blog'), false);
  });

  test('retired brand tag 301s once to the homepage for hyphen, space, and encoded paths', () => {
    const hyphen = `/blog/tag/${RETIRED_HOME_TAG_SLUG}`;
    const spaced = '/blog/tag/בנייה וקידום אתרים מקצועיים';
    assert.equal(isRetiredHomeTag(RETIRED_HOME_TAG_SLUG), true);
    assert.equal(isRetiredHomeTag('organic-seo'), false);
    assert.equal(retiredHomeTagRedirectPath(hyphen), RETIRED_HOME_TAG_DESTINATION);
    assert.equal(retiredHomeTagRedirectPath(`${hyphen}/`), RETIRED_HOME_TAG_DESTINATION);
    assert.equal(retiredHomeTagRedirectPath(spaced), RETIRED_HOME_TAG_DESTINATION);
    assert.equal(
      retiredHomeTagRedirectPath(`/blog/tag/${encodeURIComponent('בנייה וקידום אתרים מקצועיים')}`),
      RETIRED_HOME_TAG_DESTINATION
    );
    assert.equal(retiredHomeTagRedirectPath(RETIRED_HOME_TAG_PATH_ENCODED), RETIRED_HOME_TAG_DESTINATION);
    assert.equal(retiredHomeTagRedirectPath('/blog/tag/organic-seo'), null);
  });

  test('next.config and netlify.toml 301 both encodings of the retired tag to /', async () => {
    const rules = await nextConfig.redirects();
    const matches = rules.filter(
      (rule: { source: string; destination: string; statusCode?: number; permanent?: boolean }) =>
        rule.source === RETIRED_HOME_TAG_PATH || rule.source === RETIRED_HOME_TAG_PATH_ENCODED
    );
    assert.equal(matches.length, 2);
    for (const rule of matches) {
      assert.equal(rule.destination, '/');
      assert.equal(rule.statusCode, 301);
    }
    const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
    assert.match(toml, /from = "\/blog\/tag\/בנייה-וקידום-אתרים-מקצועיים"\s+to = "\/"/);
    assert.equal(toml.includes(`from = "${RETIRED_HOME_TAG_PATH_ENCODED}"`), true);
    assert.equal(toml.includes('to = "/"'), true);
  });
});
