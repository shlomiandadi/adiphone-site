import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  FOOTER_AREA_LINKS,
  FOOTER_CONTACT_LINKS,
  HARDCODED_FOOTER,
  withRequiredFaqLink,
  withRequiredCheckLink,
  withRequiredSocialLinks,
  withRequiredServiceLinks,
  withServiceAreaColumn,
} from './footerData.ts';
import {
  PUBLISHED_SOCIAL_NAV_LINKS,
  SOCIAL_INSTAGRAM,
  SOCIAL_TIKTOK,
  SOCIAL_TIKTOK_ENABLED,
  SOCIAL_X,
  SOCIAL_YOUTUBE,
} from '../social.ts';

describe('withRequiredFaqLink', () => {
  test('injects FAQ into quick links when CMS omitted it', () => {
    const merged = withRequiredFaqLink({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.map((column) =>
        column.title === 'קישורים מהירים'
          ? {
              ...column,
              links: column.links.filter((link) => link.url !== '/faq'),
            }
          : column
      ),
    });
    const column = merged.columns.find((item) => item.title === 'קישורים מהירים');
    const urls = column?.links.map((link) => link.url) || [];
    assert.ok(urls.includes('/faq'));
  });
});


describe('withRequiredCheckLink', () => {
  test('injects /check after FAQ in quick links when CMS omitted it', () => {
    const merged = withRequiredCheckLink({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.map((column) =>
        column.title === 'קישורים מהירים'
          ? {
              ...column,
              links: column.links.filter((link) => link.url !== '/check'),
            }
          : column
      ),
    });
    const column = merged.columns.find((item) => item.title === 'קישורים מהירים');
    const urls = column?.links.map((link) => link.url) || [];
    assert.ok(urls.includes('/check'));
    const faq = urls.indexOf('/faq');
    const check = urls.indexOf('/check');
    assert.ok(faq >= 0);
    assert.equal(check, faq + 1);
  });
});

describe('withRequiredServiceLinks', () => {
  test('injects ChatGPT after AEO/GEO in CMS footer services column', () => {
    const merged = withRequiredServiceLinks({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.map((column) =>
        column.kind === 'services'
          ? {
              ...column,
              links: column.links.filter((link) => link.url !== '/services/chatgpt-business-hub'),
            }
          : column
      ),
    });
    const column = merged.columns.find((item) => item.kind === 'services');
    const urls = column?.links.map((link) => link.url) || [];
    const aeo = urls.indexOf('/services/aeo-geo');
    const hub = urls.indexOf('/services/chatgpt-business-hub');
    const ads = urls.indexOf('/services/chatgpt-ads');
    assert.ok(aeo >= 0 && hub === aeo + 1 && ads === hub + 1);
  });
});

describe('withServiceAreaColumn', () => {
  test('hardcoded footer already lists every city plus aeo-geo', () => {
    const urls = FOOTER_AREA_LINKS.map((link) => link.url);
    assert.ok(urls.includes('/services/bniyat-atarim-haifa'));
    assert.ok(urls.includes('/services/aeo-geo'));
    assert.equal(urls.length, 11);
  });

  test('injects the column when a CMS footer omitted it', () => {
    const merged = withServiceAreaColumn({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.filter((column) => column.title !== 'אזורי שירות'),
    });
    const column = merged.columns.find((item) => item.title === 'אזורי שירות');
    assert.ok(column);
    assert.equal(column?.links.length, FOOTER_AREA_LINKS.length);
  });
});

describe('withRequiredSocialLinks', () => {
  test('hardcoded contact column already includes the public social nav', () => {
    const urls = FOOTER_CONTACT_LINKS.map((link) => link.url);
    for (const link of PUBLISHED_SOCIAL_NAV_LINKS) {
      assert.ok(urls.includes(link.url));
    }
    assert.ok(urls.includes(SOCIAL_INSTAGRAM));
    assert.ok(urls.includes(SOCIAL_X));
    assert.ok(urls.includes(SOCIAL_YOUTUBE));
    assert.equal(urls.includes(SOCIAL_TIKTOK), SOCIAL_TIKTOK_ENABLED);
  });

  test('injects missing Instagram, X and YouTube into a CMS contact column', () => {
    const merged = withRequiredSocialLinks({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.map((column) =>
        column.kind === 'contact'
          ? {
              ...column,
              links: column.links.filter(
                (link) =>
                  link.icon !== 'instagram' &&
                  link.icon !== 'x' &&
                  link.icon !== 'youtube' &&
                  link.icon !== 'tiktok'
              ),
            }
          : column
      ),
    });
    const column = merged.columns.find((item) => item.kind === 'contact');
    const urls = column?.links.map((link) => link.url) || [];
    assert.ok(urls.includes(SOCIAL_INSTAGRAM));
    assert.ok(urls.includes(SOCIAL_X));
    assert.ok(urls.includes(SOCIAL_YOUTUBE));
    assert.equal(urls.includes(SOCIAL_TIKTOK), SOCIAL_TIKTOK_ENABLED);
  });

  test('strips TikTok from a CMS contact column while the handle is unpublished', () => {
    const merged = withRequiredSocialLinks({
      ...HARDCODED_FOOTER,
      columns: HARDCODED_FOOTER.columns.map((column) =>
        column.kind === 'contact'
          ? {
              ...column,
              links: [
                ...column.links,
                { title: 'TikTok', url: SOCIAL_TIKTOK, icon: 'tiktok', openInNewTab: true },
              ],
            }
          : column
      ),
    });
    const column = merged.columns.find((item) => item.kind === 'contact');
    const urls = column?.links.map((link) => link.url) || [];
    assert.equal(urls.includes(SOCIAL_TIKTOK), SOCIAL_TIKTOK_ENABLED);
  });
});
