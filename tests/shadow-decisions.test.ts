import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import type { ReviewSchedule } from '../src/types.ts';
import { db } from '../server/db.ts';
import { isolateDataDir } from './helpers/isolation.ts';
import {
  computeShadowDecision,
  shadowEnabled,
  type ShadowContext,
} from '../server/schedulerShadow.ts';
import { defaultSettings } from '../server/sqlite/defaults.ts';
import { openDatabase } from '../server/sqlite/connection.ts';
import { loadAll, persistAll } from '../server/sqlite/persist.ts';

/**
 * Phase 0 shadow mode (decision gate T1.4). The candidate scheduler computes
 * would-be decisions next to the real ones, stores them additively, and never
 * changes actual scheduling. This test verifies purity, the single-format
 * candidate flag, opt-out, and persistence.
 */

const isolatedDir = isolateDataDir();

function makeSchedule(overrides: Partial<ReviewSchedule> = {}): ReviewSchedule {
  return {
    id: 'sched-shadow-test',
    item_id: 'item-shadow-test',
    state: 'review',
    due_date: new Date(Date.now() - 86_400_000).toISOString(),
    interval_days: 10,
    ease_factor: 2.5,
    stability: 5,
    difficulty: 5,
    lapses: 0,
    consecutive_correct_sessions: 2,
    formats_completed: ['cloze'],
    priority_score: 10,
    ...overrides,
  };
}

function makeCtx(overrides: Partial<ShadowContext> = {}): ShadowContext {
  return {
    correct: true,
    confidence: 3,
    usedHint: false,
    formatsCompletedAfter: ['cloze', 'two_tier'],
    hadInterleavedSuccess: true,
    hasOpenCriticalErrors: false,
    settings: { ...defaultSettings },
    now: new Date(),
    ...overrides,
  };
}

describe('Phase 0 shadow decisions', () => {
  before(() => {
    assert.equal(
      process.env.OPOSILAB_SHADOW,
      '0',
      'isolation.ts must disable shadow logging for the test suite',
    );
    db.init();
  });

  test('shadowEnabled respects the opt-out flag', () => {
    assert.equal(shadowEnabled(), false);
    process.env.OPOSILAB_SHADOW = '1';
    try {
      assert.equal(shadowEnabled(), true);
    } finally {
      process.env.OPOSILAB_SHADOW = '0';
    }
  });

  test('computeShadowDecision is pure and returns a bounded retrievability', () => {
    const schedule = makeSchedule();
    const frozen = structuredClone(schedule);
    const out = computeShadowDecision(schedule, makeCtx());
    assert.deepEqual(schedule, frozen, 'the real schedule must not be mutated');
    assert.ok(out.retrievability > 0 && out.retrievability <= 100);
    assert.equal(out.graduation, 'standard');
  });

  test('a single-format high-confidence attempt is flagged single_format', () => {
    const out = computeShadowDecision(
      makeSchedule(),
      makeCtx({ formatsCompletedAfter: ['cloze'] }),
    );
    assert.equal(out.graduation, 'single_format');
    assert.equal(out.state, 'graduated');
    assert.ok(out.intervalDays >= 30, 'single-format graduation uses a >=30 day interval');
  });

  test('standard graduation takes precedence over single-format relaxation', () => {
    const out = computeShadowDecision(
      makeSchedule(),
      makeCtx({ formatsCompletedAfter: ['cloze', 'two_tier'] }),
    );
    assert.equal(out.graduation, 'standard');
  });

  test('a failed attempt yields learning/0 with no graduation', () => {
    const schedule = makeSchedule();
    const frozen = structuredClone(schedule);
    const out = computeShadowDecision(schedule, makeCtx({ correct: false, confidence: 1 }));
    assert.deepEqual(schedule, frozen);
    assert.equal(out.state, 'learning');
    assert.equal(out.intervalDays, 0);
    assert.equal(out.graduation, null);
  });

  test('recordAttempt logs a shadow row without changing the real decision', () => {
    const source = db.getItems().find((i) => i.item_type === 'cover_and_generate_mcq');
    assert.ok(source, 'seed bank must contain an MCQ template');
    const { id: _id, created_at: _created, updated_at: _updated, fsrs_info: _fsrs, ...data } = source;
    const item = db.createItem({
      ...data,
      topic_id: 'topic-shadow-phase0',
      stem: `${source.stem} (shadow phase 0)`,
      status: 'validated',
    });
    db.updateReviewSchedule(item.id, {
      state: 'new',
      due_date: new Date(Date.now() - 60_000).toISOString(),
    });
    const before = structuredClone(db.getReviewSchedule(item.id)!);
    const beforeCount = db.getAllData().shadowDecisions?.length ?? 0;

    process.env.OPOSILAB_SHADOW = '1';
    try {
      const real = db.recordAttempt({
        item_id: item.id,
        activity_type: 'cover_and_generate_mcq',
        correct: false,
        confidence: 3,
      });
      assert.deepEqual(
        db.getReviewSchedule(item.id),
        real.schedule,
        'the returned schedule must be the real decision, not the shadow',
      );
      assert.equal(real.schedule.lapses, before.lapses + 1, 'real E8-confident-wrong path intact');

      const rows = db.getAllData().shadowDecisions ?? [];
      assert.equal(rows.length, beforeCount + 1, 'exactly one shadow row per attempt');
      const shadow = rows[rows.length - 1];
      assert.equal(shadow.item_id, item.id);
      assert.equal(shadow.attempt_id, real.attempt.id);
      assert.equal(shadow.actual_state, real.schedule.state);
      assert.equal(shadow.would_graduation, null, 'a failed attempt cannot graduate, even in shadow');
    } finally {
      process.env.OPOSILAB_SHADOW = '0';
    }
  });

  test('no shadow row is written when the flag is off', () => {
    const source = db.getItems().find((i) => i.item_type === 'cover_and_generate_mcq');
    assert.ok(source);
    const { id: _id, created_at: _created, updated_at: _updated, fsrs_info: _fsrs, ...data } = source;
    const item = db.createItem({
      ...data,
      topic_id: 'topic-shadow-off',
      stem: `${source.stem} (shadow off)`,
      status: 'validated',
    });
    const beforeCount = db.getAllData().shadowDecisions?.length ?? 0;
    assert.equal(process.env.OPOSILAB_SHADOW, '0');
    db.recordAttempt({
      item_id: item.id,
      activity_type: 'cover_and_generate_mcq',
      correct: true,
      confidence: 2,
    });
    assert.equal((db.getAllData().shadowDecisions ?? []).length, beforeCount);
  });

  test('shadow rows survive a persist/load round-trip', () => {
    const conn = openDatabase(path.join(isolatedDir, 'oposilab.db'));
    const data = db.getAllData();
    const before = (data.shadowDecisions ?? []).length;
    assert.ok(before > 0, 'previous test must have produced a shadow row');
    persistAll(conn, data);
    const loaded = loadAll(conn);
    assert.equal(loaded!.shadowDecisions!.length, before);
  });
});
