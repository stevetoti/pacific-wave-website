import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RANK_AUTOMATION, rankingScheduleDue, nextWeeklyRanking, nextRankingInvocation } from '../src/lib/rank-schedule';
import { rankReceipt } from '../src/lib/rank-receipt';
import { RANK_BATCH_SIZE, RANK_REQUEST_TIMEOUT_MS } from '../src/lib/server/pwd-rankings';
import { maxDuration } from '../src/app/api/cron/weekly-rankings/route';
import { runScheduledRankings } from '../src/lib/server/scheduled-rankings';

test('weekly ranking schedule uses Monday Vanuatu, not UTC Monday', () => {
 assert.equal(rankingScheduleDue(new Date('2026-10-18T22:14:59Z')), false);
 assert.equal(rankingScheduleDue(new Date('2026-10-18T22:15:00Z')), true);
 assert.equal(rankingScheduleDue(new Date('2026-10-18T23:15:00Z')), true);
 assert.equal(rankingScheduleDue(new Date('2026-10-19T13:00:00Z')), false);
 assert.equal(nextWeeklyRanking(new Date('2026-10-18T11:00:00Z')), '2026-10-18T22:15:00.000Z');
 assert.equal(nextWeeklyRanking(new Date('2026-10-18T22:15:00Z')), '2026-10-25T22:15:00.000Z');
 assert.equal(nextWeeklyRanking(new Date('2026-12-31T22:00:00Z')), '2027-01-03T22:15:00.000Z');
 assert.equal(nextRankingInvocation(new Date('2026-10-18T22:16:00Z')), '2026-10-18T23:15:00.000Z');
 assert.equal(nextRankingInvocation(new Date('2026-10-18T23:16:00Z')), '2026-10-25T22:15:00.000Z');
});
test('weekly cron matches approved primary/recovery and preserves existing jobs', () => {
 const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
 assert.equal(config.crons.filter((c: { path: string }) => c.path === '/api/cron/weekly-rankings').length, 1);
 assert.equal(config.crons.find((c: { path: string }) => c.path === '/api/cron/weekly-rankings').schedule, RANK_AUTOMATION.cron);
 for (const path of ['training-campaigns','notifications']) assert.ok(config.crons.some((c: { path: string }) => c.path === `/api/cron/${path}`));
 // PWD articles come from the shared all-brands schedule (9 Dec 2026); the site's own weekly-blog cron stays removed.
 assert.equal(config.crons.some((c: { path: string }) => c.path === '/api/cron/weekly-blog'), false);
});
test('scheduled route rejects anonymous/wrong auth before database/provider use', async () => {
 const { GET } = await import('../src/app/api/cron/weekly-rankings/route');
 for (const authorization of ['', 'Bearer wrong-secret']) assert.equal((await GET(new Request('https://pacificwavedigital.com/api/cron/weekly-rankings', { headers: { authorization } }))).status, 401);
});
test('off-schedule production checks never read configuration or spend credit', async () => {
 const old = process.env.VERCEL_ENV; process.env.VERCEL_ENV = 'production';
 try { assert.deepEqual(await runScheduledRankings(new Date('2026-10-18T11:00:00Z')), { state: 'not_due', nextRun: '2026-10-18T22:15:00.000Z' }); }
 finally { if (old === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = old; }
});
test('a run with gaps names the unmeasured keywords instead of failing', () => {
 const receipt = rankReceipt({ state: 'partial', saved: 11, failures: [
  { keyword: 'website design Port Vila', error: 'The operation was aborted due to timeout' },
  { keyword: 'web design Vanuatu', error: 'DataForSEO task 1-2 failed with status 40101' },
 ] });
 assert.deepEqual(receipt, { last_status: 'ok', last_error: null, last_output: '11 of 13 keywords measured. Not measured: website design Port Vila (search took too long), web design Vanuatu (provider error 40101)' });
 assert.equal(rankReceipt({ state: 'ready', saved: 14, failures: [] }).last_status, 'ok');
 assert.equal(rankReceipt({ state: 'already_checked', saved: 14 }).last_status, 'skipped');
});
test('a run that measured nothing is still an error', () => {
 for (const outcome of [
  { state: 'failed' }, { state: 'partial', saved: 0, failures: [{ keyword: 'web design Vanuatu', error: 'failed with status 40101' }] },
  { state: 'retry_limit', saved: 3, failures: [{ keyword: '*', error: 'DataForSEO balance or account could not be verified' }] },
 ]) assert.equal(rankReceipt(outcome).last_status, 'error');
});
test('slow searches fit inside the route time limit', () => {
 assert.ok(Math.ceil(20 / RANK_BATCH_SIZE) * RANK_REQUEST_TIMEOUT_MS + 30000 <= maxDuration * 1000);
 assert.ok(RANK_REQUEST_TIMEOUT_MS >= 60000);
});
