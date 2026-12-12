import test from 'node:test';
import assert from 'node:assert/strict';
import { totiCorsHeaders, totiOriginAllowed, totiPreflight } from '../src/lib/server/toti-cors';

const req = (origin?: string) => new Request('https://pacificwavedigital.com/api/seo/article-publications', { method: 'OPTIONS', headers: origin ? { origin } : {} });

test('both Toti Room addresses are allowed and echoed back', () => {
  for (const origin of ['https://totiroom.pacificwavedigital.com', 'https://totiroom.vercel.app']) {
    assert.equal(totiOriginAllowed(req(origin)), true);
    assert.equal(totiCorsHeaders(req(origin))['Access-Control-Allow-Origin'], origin);
    assert.equal(totiPreflight(req(origin)).status, 204);
  }
});

test('other sites are refused', () => {
  for (const origin of ['https://evil.example', 'https://totiroom.vercel.app.evil.example', 'http://totiroom.vercel.app']) {
    assert.equal(totiOriginAllowed(req(origin)), false);
    assert.equal(totiPreflight(req(origin)).status, 403);
    assert.notEqual(totiCorsHeaders(req(origin))['Access-Control-Allow-Origin'], origin);
  }
});
