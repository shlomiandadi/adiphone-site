import assert from 'node:assert/strict';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nextConfig = require('../next.config.js');

describe('website-tadmit consolidation redirects', () => {
  test('next.config permanent redirects to web-development', async () => {
    const rules = await nextConfig.redirects();
    const matches = rules.filter(
      (rule: { source: string; destination: string; permanent?: boolean }) =>
        rule.source === '/services/website-tadmit' || rule.source === '/services/website-tadmit/'
    );
    assert.equal(matches.length, 2);
    for (const rule of matches) {
      assert.equal(rule.destination, '/services/web-development');
      assert.equal(rule.permanent, true);
    }
  });

  test('netlify.toml mirrors the same 301 rules', () => {
    const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
    assert.match(toml, /from = "\/services\/website-tadmit"\s+to = "\/services\/web-development"/);
    assert.match(toml, /from = "\/services\/website-tadmit\/"\s+to = "\/services\/web-development"/);
    assert.match(toml, /function = "website-tadmit-redirect"/);
    assert.match(toml, /path = "\/services\/website-tadmit\/"/);
  });

  test('edge handler sends both slash variants to the exact path in one 301', async () => {
    const source = readFileSync(
      new URL('../netlify/edge-functions/website-tadmit-redirect.js', import.meta.url),
      'utf8'
    );
    assert.match(source, /\/services\/website-tadmit\//);
    const tmp = join(tmpdir(), `website-tadmit-redirect-${process.pid}.mjs`);
    writeFileSync(tmp, source);
    try {
      const mod = await import(pathToFileURL(tmp).href);
      const handler = mod.default as (request: Request) => Response;
      for (const path of ['/services/website-tadmit', '/services/website-tadmit/']) {
        const response = handler(new Request(`https://adi-phone.co.il${path}?utm=old`));
        assert.equal(response.status, 301);
        assert.equal(response.headers.get('x-tadmit-redirect'), 'edge');
        assert.equal(
          response.headers.get('location'),
          'https://adi-phone.co.il/services/web-development?utm=old'
        );
      }
    } finally {
      unlinkSync(tmp);
    }
  });
});
