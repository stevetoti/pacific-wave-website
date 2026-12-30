import assert from 'node:assert/strict';
import test from 'node:test';
import { quotePackages, quoteTerms } from '../src/lib/quote-packages';

test('the quote page shows the three packages at the prices set on 2026-12-30', () => {
  assert.deepEqual(quotePackages.map(p => [p.name, p.price]), [['Essential', 350000], ['Professional', 500000], ['Enterprise', 700000]]);
  assert.deepEqual(quotePackages.filter(p => p.popular).map(p => p.name), ['Professional']);
  for (const p of quotePackages) assert.ok(Number.isInteger(p.price * 7 / 10) && Number.isInteger(p.price * 3 / 10));
  assert.ok(!quoteTerms.some(t => /starter/i.test(t)));
});
