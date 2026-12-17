import { isPracticeEligible, type ActivityAttempt, type ErrorLog, type Item, type ReviewSchedule } from '../types.ts';

/**
 * Per-topic study statistics for the Temario cards.
 *
 * Extracted from `Dashboard` so the numbers can be unit-tested without a DOM:
 * the dashboard renders one card per topic, so a topic whose items are missing
 * from the input array renders `0 preguntas` — the exact phantom-zero symptom
 * reported in docs/UX-AUDIT-2026-11.md §3 (F1).
 *
 * `items` must therefore be the FULL bank, not a topic-filtered subset.
 */
export interface TopicStats {
  /** Practice-eligible items of this topic in the supplied array. */
  total: number;
  /** Open errors linked to this topic, directly or through one of its items. */
  errorsCount: number;
  /** Distinct items of this topic that have at least one attempt. */
  completed: number;
  /** Graduated/maintenance items (sourced from ReviewSchedule when provided). */
  graduated: number;
  /** 0-100 share of graduated items. */
  progressPct: number;
  /** 0-100 share of attempted items. */
  completedPct: number;
}

export function computeTopicStats(
  items: Item[],
  openErrors: ErrorLog[],
  attempts: ActivityAttempt[],
  topicId: string,
  schedules?: ReviewSchedule[],
): TopicStats {
  const tItems = items.filter((i) => i.topic_id === topicId && isPracticeEligible(i));
  const tErrors = openErrors.filter(
    (e) =>
      (e.status === 'open' || e.status === 'repairing') &&
      (e.topic_id === topicId || tItems.some((i) => i.id === e.item_id))
  );

  const tItemIds = new Set(tItems.map((i) => i.id));
  const tAttempts = attempts.filter((a) => tItemIds.has(a.item_id));
  const attemptedIds = new Set(tAttempts.map((a) => a.item_id));

  const masteredIds = new Set<string>();
  if (schedules && schedules.length > 0) {
    // Single source of truth: real SRS graduation state from review_schedules
    for (const sched of schedules) {
      if (
        tItemIds.has(sched.item_id) &&
        (sched.state === 'graduated' || sched.state === 'maintenance')
      ) {
        masteredIds.add(sched.item_id);
      }
    }
  } else {
    // Fallback when schedules are not supplied: last 2 attempts consecutive correct,
    // confidence >= 2, and no active unresolved error on the item.
    const activeErrorItemIds = new Set(tErrors.map((e) => e.item_id));
    for (const item of tItems) {
      if (activeErrorItemIds.has(item.id)) continue;
      const atts = tAttempts
        .filter((a) => a.item_id === item.id)
        .sort((a, b) => a.created_at.localeCompare(b.created_at));
      if (atts.length >= 2) {
        const lastTwo = atts.slice(-2);
        if (lastTwo.every((a) => a.correct && !a.used_hint) && lastTwo.some((a) => a.confidence >= 2)) {
          masteredIds.add(item.id);
        }
      }
    }
  }

  const completed = attemptedIds.size;
  const graduated = masteredIds.size;
  const total = tItems.length;

  return {
    total,
    errorsCount: new Set(tErrors.map(e => e.item_id)).size,
    completed,
    graduated,
    progressPct: total > 0 ? Math.round((graduated / total) * 100) : 0,
    completedPct: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}
