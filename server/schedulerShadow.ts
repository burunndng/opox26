/**
 * Phase 0 — shadow scheduler (observational only).
 *
 * Computes what the Phase 1 candidate scheduler WOULD do, alongside the real
 * decision in `db.recordAttempt`. It never mutates a schedule and its output
 * never drives the queue. This lets us validate the candidate against real
 * logs before changing any behavior (0 graduated / 21 attempts at audit time).
 *
 * Deliberately does NOT import `scheduler.ts`: that module imports `db.ts`,
 * which imports this one. The retrievability formula is duplicated here so
 * this module stays pure and independent of the engine it observes.
 */
import type { AppSettings, ReviewSchedule } from '../src/types.ts';

export interface ShadowContext {
  correct: boolean;
  confidence: 0 | 1 | 2 | 3;
  usedHint: boolean;
  /** Formats already credited AFTER a successful attempt (mirrors db.ts:770-772). */
  formatsCompletedAfter: string[];
  hadInterleavedSuccess: boolean;
  hasOpenCriticalErrors: boolean;
  settings: AppSettings;
  now: Date;
}

export interface ShadowOutcome {
  intervalDays: number;
  state: ReviewSchedule['state'];
  /** R in 0-100. */
  retrievability: number;
  graduation: 'standard' | 'single_format' | null;
}

/**
 * Shadow logging is ON by default in normal/dev runs and OFF in tests:
 * tests/helpers/isolation.ts sets OPOSILAB_SHADOW=0. Set OPOSILAB_SHADOW=0
 * manually to disable it in a dev run.
 */
export function shadowEnabled(): boolean {
  return process.env.OPOSILAB_SHADOW !== '0';
}

/** Same curve as SchedulingEngine.calculateRetrievability (scheduler.ts:36-41). */
function retrievability(stabilityDays: number, elapsedDays: number): number {
  const s = Math.max(0.1, stabilityDays);
  const t = Math.max(0, elapsedDays);
  return Math.max(1, Math.min(100, Math.round(Math.pow(1 + 0.2335 * (t / s), -0.5) * 100)));
}

/**
 * Pure would-be decision. `scheduleBefore` is never mutated.
 */
export function computeShadowDecision(
  scheduleBefore: ReviewSchedule,
  ctx: ShadowContext,
): ShadowOutcome {
  const dueMs = new Date(scheduleBefore.due_date).getTime();
  const daysOverdue = Number.isNaN(dueMs) ? 0 : Math.max(0, (ctx.now.getTime() - dueMs) / 86_400_000);
  // Fractional elapsed days: the candidate improvement over integer intervals.
  const elapsedDays = Math.max(0.2, (scheduleBefore.interval_days || 1) + daysOverdue);
  const stabilityBefore = scheduleBefore.stability ?? 1.0;
  const r = retrievability(stabilityBefore, elapsedDays);

  if (!ctx.correct) {
    return { intervalDays: 0, state: 'learning', retrievability: r, graduation: null };
  }

  const MAX_INTERVAL_DAYS = 90;
  const consecutive = ctx.usedHint
    ? 0
    : (scheduleBefore.consecutive_correct_sessions ?? 0) + 1;
  const confidenceBonus = ctx.confidence === 3 ? 1.35 : ctx.confidence === 2 ? 1.15 : 1.0;
  const stability = Math.min(MAX_INTERVAL_DAYS, Math.max(1.0, stabilityBefore * (ctx.usedHint ? 1.05 : confidenceBonus)));

  let intervalDays: number;
  let state: ReviewSchedule['state'];
  if (ctx.usedHint) {
    intervalDays = 2;
    state = scheduleBefore.state === 'new' ? 'learning' : scheduleBefore.state;
  } else if (scheduleBefore.state === 'new' || scheduleBefore.state === 'learning') {
    intervalDays = consecutive === 1 ? 1 : 3;
    state = 'review';
  } else if (scheduleBefore.state === 'review') {
    const multiplier = ctx.confidence === 3 ? 2.2 : ctx.confidence === 2 ? 1.8 : 1.3;
    intervalDays = Math.min(MAX_INTERVAL_DAYS, Math.max(4, Math.round((scheduleBefore.interval_days || 3) * multiplier)));
    state = 'review';
  } else {
    intervalDays = Math.min(MAX_INTERVAL_DAYS, Math.max(30, Math.round((scheduleBefore.interval_days || 21) * 1.6)));
    state = scheduleBefore.state;
  }

  const meetsTwoFormats =
    !ctx.settings.require_two_formats_for_graduation || ctx.formatsCompletedAfter.length >= 2;
  const meetsInterleaved =
    !ctx.settings.require_interleaved_success_for_graduation || ctx.hadInterleavedSuccess;
  const meetsConfidence = ctx.confidence >= (ctx.settings.confidence_required_for_graduation ?? 2);

  const meetsStandardGraduation =
    !ctx.usedHint &&
    consecutive >= 3 &&
    meetsTwoFormats &&
    meetsInterleaved &&
    meetsConfidence &&
    !ctx.hasOpenCriticalErrors;

  // Candidate Phase 1 behavior (T1.0): a single-format card can graduate, but
  // only at high confidence. Logged separately for the quarterly audit.
  const meetsSingleFormatGraduation =
    !meetsStandardGraduation &&
    !ctx.usedHint &&
    ctx.formatsCompletedAfter.length === 1 &&
    consecutive >= 3 &&
    ctx.confidence >= 3 &&
    meetsInterleaved &&
    !ctx.hasOpenCriticalErrors;

  let graduation: ShadowOutcome['graduation'] = null;
  if (meetsStandardGraduation || meetsSingleFormatGraduation) {
    graduation = meetsStandardGraduation ? 'standard' : 'single_format';
    state = 'graduated';
    intervalDays = Math.max(
      graduation === 'single_format' ? 30 : ctx.settings.graduating_interval ?? 21,
      intervalDays,
    );
  }

  return { intervalDays, state, retrievability: r, graduation };
}
