import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  ORGANIZATION_SAME_AS,
  PERSON_SAME_AS,
  PUBLISHED_SOCIAL_NAV_LINKS,
  SOCIAL_NAV_LINKS,
  SOCIAL_TIKTOK_ENABLED,
  organizationSameAs,
  SOCIAL_FACEBOOK,
  SOCIAL_GOODFIRMS,
  SOCIAL_INSTAGRAM,
  SOCIAL_LINKEDIN,
  SOCIAL_TIKTOK,
  SOCIAL_WHATSAPP_CHANNEL,
  SOCIAL_WHATSAPP_CHAT,
  SOCIAL_WIKIDATA,
  SOCIAL_X,
  SOCIAL_YOUTUBE,
} from './social.ts';

describe('verified social profiles', () => {
  test('organization sameAs includes verified brand networks and Wikidata', () => {
    assert.deepEqual(
      [...ORGANIZATION_SAME_AS],
      [
        SOCIAL_FACEBOOK,
        SOCIAL_INSTAGRAM,
        SOCIAL_YOUTUBE,
        SOCIAL_WIKIDATA,
        SOCIAL_X,
        SOCIAL_LINKEDIN,
        ...(SOCIAL_TIKTOK_ENABLED ? [SOCIAL_TIKTOK] : []),
        SOCIAL_WHATSAPP_CHANNEL,
        SOCIAL_WHATSAPP_CHAT,
        SOCIAL_GOODFIRMS,
      ]
    );
    assert.ok((ORGANIZATION_SAME_AS as readonly string[]).includes(SOCIAL_WIKIDATA));
    assert.equal((ORGANIZATION_SAME_AS as readonly string[]).includes(SOCIAL_TIKTOK), SOCIAL_TIKTOK_ENABLED);
  });

  test('person sameAs is LinkedIn and X only', () => {
    assert.deepEqual([...PERSON_SAME_AS], [SOCIAL_LINKEDIN, SOCIAL_X]);
    assert.ok(!(PERSON_SAME_AS as readonly string[]).includes(SOCIAL_FACEBOOK));
    assert.ok(!(PERSON_SAME_AS as readonly string[]).includes(SOCIAL_INSTAGRAM));
  });

  test('nav links cover every public network once', () => {
    const ids = SOCIAL_NAV_LINKS.map((link) => link.id);
    assert.deepEqual(ids, [
      'facebook',
      'instagram',
      'youtube',
      'tiktok',
      'linkedin',
      'x',
      'whatsapp',
      'whatsapp-channel',
    ]);
    assert.equal(new Set(SOCIAL_NAV_LINKS.map((link) => link.url)).size, SOCIAL_NAV_LINKS.length);
    const published = PUBLISHED_SOCIAL_NAV_LINKS.map((link) => link.id);
    assert.equal(published.includes('tiktok'), SOCIAL_TIKTOK_ENABLED);
  });

  test('organizationSameAs keeps Google Maps, dedupes, and drops adi-phone.co.il', () => {
    const maps =
      'https://www.google.com/maps/place/Top+webStak/@32.465799,34.952319,17z';
    const merged = organizationSameAs(maps, SOCIAL_FACEBOOK, 'https://adi-phone.co.il', null);
    assert.equal(merged.filter((url) => url === SOCIAL_FACEBOOK).length, 1);
    assert.ok(merged.includes(maps));
    assert.ok(!merged.includes('https://adi-phone.co.il'));
    assert.equal(merged.length, ORGANIZATION_SAME_AS.length + 1);
  });

  test('organization sameAs serializes as valid JSON', () => {
    const parsed = JSON.parse(JSON.stringify({ sameAs: [...ORGANIZATION_SAME_AS] }));
    assert.ok(Array.isArray(parsed.sameAs));
    assert.equal(parsed.sameAs.length, ORGANIZATION_SAME_AS.length);
    for (const url of ORGANIZATION_SAME_AS) {
      assert.ok(parsed.sameAs.includes(url));
    }
  });
});
