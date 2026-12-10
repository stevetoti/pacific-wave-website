export interface RankOutcome { state: string; saved?: number; failures?: { keyword: string; error: string }[] }
type RankReceipt = { last_status: 'ok' | 'error' | 'running' | 'skipped'; last_output: string; last_error: string | null };

function reason(error: string) {
  if (/timeout|aborted/i.test(error)) return 'search took too long';
  const provider = /status (\d{5})/.exec(error);
  return provider ? `provider error ${provider[1]}` : 'no usable result';
}
/** What the schedule list shows: named gaps are reported plainly; only a run that measured nothing is an error. */
export function rankReceipt(outcome: RankOutcome): RankReceipt {
  const saved = outcome.saved ?? 0, failures = outcome.failures ?? [];
  if (outcome.state === 'in_progress') return { last_status: 'running', last_output: 'Check already running', last_error: null };
  if (outcome.state === 'already_checked') return { last_status: 'skipped', last_output: `All ${saved} keywords already measured today`, last_error: null };
  if (outcome.state === 'ready') return { last_status: 'ok', last_output: `All ${saved} keywords measured`, last_error: null };
  if (saved > 0 && failures.length && !failures.some(f => f.keyword === '*')) {
    const named = failures.map(f => `${f.keyword} (${reason(f.error)})`).join(', ');
    return { last_status: 'ok', last_output: `${saved} of ${saved + failures.length} keywords measured. Not measured: ${named}`, last_error: null };
  }
  return { last_status: 'error', last_output: `${outcome.state}; ${saved} measurements saved`, last_error: failures[0]?.error ?? 'Ranking check failed; inspect SEO records' };
}
