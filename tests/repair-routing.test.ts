import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  REPAIR_ROUTES,
  isBlockedFromGraduation,
  routeForError,
} from '../src/utils/repairRouting.ts';
import type { ErrorLog } from '../src/types.ts';

/** Minimal, fully-typed open ErrorLog; override only what a case needs. */
function makeError(code: string, overrides: Partial<ErrorLog> = {}): ErrorLog {
  return {
    id: `err-${code}`,
    attempt_id: `att-${code}`,
    item_id: `item-${code}`,
    topic_id: 'topic-test',
    error_type_code: code,
    confidence: 2,
    corrective_rule: 'Regla correctiva de prueba.',
    legal_basis: 'Art. 1',
    status: 'open',
    next_review_date: '2026-02-01T00:00:00.000Z',
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function returnedCodes(route: { errorTypeCode: string | string[] }): string[] {
  return Array.isArray(route.errorTypeCode) ? route.errorTypeCode : [route.errorTypeCode];
}

test('repair routing: exact E1–E20 coverage, substring regression, fallback and graduation block', () => {
  // (a) Every taxonomy code routes to its own entry — never the E1 fallback.
  for (let i = 1; i <= 20; i += 1) {
    const code = `E${i}`;
    const route = routeForError(makeError(code));
    const codes = returnedCodes(route);
    assert.deepEqual(
      codes,
      [code],
      `${code} must resolve exactly to itself, got ${JSON.stringify(route.errorTypeCode)}`,
    );
    if (code !== 'E1') {
      assert.notEqual(
        route.requiredRepairActivity,
        'review_legal_basis',
        `${code} must not use the E1 fallback activity`,
      );
    }
  }

  // (b) Substring regression: 'E10' must not be swallowed by 'E1', nor 'E20' by 'E2'.
  const e10 = routeForError(makeError('E10'));
  const e20 = routeForError(makeError('E20'));
  assert.deepEqual(returnedCodes(e10), ['E10']);
  assert.deepEqual(returnedCodes(e20), ['E20']);
  assert.notEqual(e10.requiredRepairActivity, 'review_legal_basis');
  assert.notEqual(e20.requiredRepairActivity, 'rebuild_stem');
  assert.equal(e10.requiredRepairActivity, 'pacing_sprint');
  assert.equal(e20.requiredRepairActivity, 'relevance_discrimination');

  // (c) Array-valued error_type_code resolves by exact membership.
  assert.deepEqual(returnedCodes(routeForError(makeError(['E10'] as any))), ['E10']);
  assert.deepEqual(returnedCodes(routeForError(makeError(['E17'] as any))), ['E17']);
  assert.deepEqual(returnedCodes(routeForError(makeError(['E10', 'E20'] as any))), ['E10']);

  // (d) Genuinely unknown codes still fall back to the first route (E1).
  const unknown = routeForError(makeError('E99'));
  assert.strictEqual(unknown, REPAIR_ROUTES[0]);
  assert.deepEqual(returnedCodes(unknown), ['E1']);
  assert.equal(unknown.requiredRepairActivity, 'review_legal_basis');

  // (e) Graduation block semantics are unchanged: open/repairing confident E8
  // blocks; a repaired (or non-confident) E8 does not.
  assert.equal(isBlockedFromGraduation(makeError('E8', { confidence: 3, status: 'open' })), true);
  assert.equal(isBlockedFromGraduation(makeError('E8', { confidence: 3, status: 'repairing' })), true);
  assert.equal(isBlockedFromGraduation(makeError('E8', { confidence: 3, status: 'repaired' })), false);
  assert.equal(isBlockedFromGraduation(makeError('E8', { confidence: 2, status: 'open' })), false);
});
