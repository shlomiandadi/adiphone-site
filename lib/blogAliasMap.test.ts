import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  isRedirectedBlogSlug,
  lookupAliasDestination,
  normalizeAliasPath,
} from './blogAliasMap.ts';

describe('blog alias 301 map', () => {
  test('does not alias keepers mh-zh-seo or seo-tkny', () => {
    assert.equal(lookupAliasDestination('/blog/mh-zh-seo'), null);
    assert.equal(lookupAliasDestination('/blog/seo-tkny'), null);
    assert.equal(isRedirectedBlogSlug('mh-zh-seo'), false);
    assert.equal(isRedirectedBlogSlug('seo-tkny'), false);
  });

  test('overlap and irrelevant losers go to audit keepers', () => {
    assert.equal(lookupAliasDestination('/blog/kydvm-atrym-bmnvay-chypvsh'), '/blog/mh-zh-kydvm-avrgny');
    assert.equal(lookupAliasDestination('/blog/kydvm-atrym-avrgny'), '/blog/mh-zh-kydvm-avrgny');
    assert.equal(lookupAliasDestination('/blog/seo-tips-google-ranking-guide'), '/blog/mh-zh-kydvm-avrgny');
    assert.equal(lookupAliasDestination('/blog/pytvch-aplyktsyvt-laskym'), '/blog/pytvch-aplyktsyvt-hrbh-yvtr-mkvd');
    assert.equal(lookupAliasDestination('/blog/shyrvty-ann-laskym'), '/blog/ptrvnvt-bann');
    assert.equal(lookupAliasDestination('/blog/shyvvk-dygytly-laskym'), '/blog/shyvvk-dygytly-ai');
    assert.equal(lookupAliasDestination('/blog/aeo'), '/blog/What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change');
    assert.equal(lookupAliasDestination('/blog/tyk-abvdvt'), '/portfolio');
    assert.equal(lookupAliasDestination('/blog/ptrvnvt-cloud-abtchh-v-devops'), '/services/cloud');
    assert.equal(lookupAliasDestination('/blog/pytvch-atrym-seo-shyvvk-dygytly'), '/services');
    assert.equal(lookupAliasDestination('/blog/bnyyt-atr-ayntrnt-chyph'), null);
    assert.equal(isRedirectedBlogSlug('bnyyt-atr-ayntrnt-chyph'), false);
    assert.equal(lookupAliasDestination('/services/software'), '/services/software-development');
  });

  test('retired brand tag archive aliases to the homepage', () => {
    assert.equal(lookupAliasDestination('/blog/tag/בנייה-וקידום-אתרים-מקצועיים'), '/');
    assert.equal(
      lookupAliasDestination(
        '/blog/tag/%D7%91%D7%A0%D7%99%D7%99%D7%94-%D7%95%D7%A7%D7%99%D7%93%D7%95%D7%9D-%D7%90%D7%AA%D7%A8%D7%99%D7%9D-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%99%D7%9D'
      ),
      '/'
    );
    assert.equal(lookupAliasDestination('/blog/tag/organic-seo'), null);
  });

  test('trailing slash still matches', () => {
    assert.equal(lookupAliasDestination('/blog/aeo/'), '/blog/What-is-AEO-Answer-Engine-Optimization-and-Why-Does-It-Change');
    assert.equal(normalizeAliasPath('/blog/aeo/'), '/blog/aeo');
  });
});
