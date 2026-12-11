import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test } from 'node:test';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const schemaSource = readFileSync(join(repoRoot, 'lib/local-business-schema.ts'), 'utf8');
const homeSource = readFileSync(join(repoRoot, 'app/components/HomeSchema.tsx'), 'utf8');

describe('business JSON-LD brand names', () => {
  test('shared names keep Top Webstack as name and list spelling variants as alternateName', () => {
    assert.match(schemaSource, /export const BUSINESS_NAME = 'Top Webstack'/);
    assert.match(schemaSource, /export const ORGANIZATION_ID = 'https:\/\/topwebstack\.co\.il\/#organization'/);
    assert.match(schemaSource, /'טופ ווב סטאק'/);
    assert.match(schemaSource, /'טופ וובסטאק'/);
    assert.match(schemaSource, /'Top Webstack'/);
    assert.match(schemaSource, /'Top Webstack'/);
    assert.match(schemaSource, /'Top Webstack'/);
    assert.match(schemaSource, /'topwebstack'/);
    assert.match(schemaSource, /'עדי פון'/);
    assert.match(schemaSource, /'עדי פון תקשורת'/);
    assert.match(schemaSource, /'@id': ORGANIZATION_ID/);
  });

  test('homepage WebSite and LocalBusiness graphs use the approved brand names and ids', () => {
    assert.match(homeSource, /@id': WEBSITE_ID/);
    assert.match(homeSource, /@id': ORGANIZATION_ID/);
    assert.match(homeSource, /name: BUSINESS_NAME/);
    assert.match(homeSource, /alternateName: \[\.\.\.WEBSITE_ALTERNATE_NAMES\]/);
    assert.match(homeSource, /alternateName: \[\.\.\.BUSINESS_ALTERNATE_NAMES\]/);
    assert.match(homeSource, /url: 'https:\/\/topwebstack\.co\.il\/'/);
    assert.match(homeSource, /DigitalMarketingAgency/);
    assert.match(homeSource, /sameAs: organizationSameAs\(GOOGLE_MAPS_URL, 'https:\/\/adi-phone\.co\.il'\)/);
    assert.match(homeSource, /logo: organizationLogo\(siteUrl\)/);
    assert.match(homeSource, /email: \[\.\.\.BUSINESS_EMAILS\]/);
  });
});
