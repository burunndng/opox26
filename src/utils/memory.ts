import type { ActivityAttempt, AppSettings, Item, ReviewSchedule } from '../types.ts';

export function dayKey(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
}

export function needsReview(a: Pick<ActivityAttempt, 'correct' | 'confidence' | 'used_hint'>) {
  return !a.correct || a.used_hint || a.confidence < 2;
}

export function nextReview(now: Date, days: number) {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  date.setHours(0, 0, 0, 0);
  return date.toISOString();
}

// Only the first independent test of the day can demonstrate retained knowledge.
// A lapse or hint later that day can still invalidate the streak.
export function recallEvidence(history: ActivityAttempt[], threshold = 2) {
  let days = 0,
    mixed = false;
  const formats = new Set<ActivityAttempt['activity_type']>();
  let lastDay = '';
  for (const a of history) {
    const day = dayKey(new Date(a.created_at));
    if (needsReview(a) || a.confidence < threshold || a.user_response === 'REMEDIATED_MODE_A') {
      days = 0;
      mixed = false;
      formats.clear();
    } else if (day !== lastDay && a.context !== 'reinforcement') {
      days++;
      mixed ||= !!a.was_interleaved;
      formats.add(a.activity_type);
    }
    lastDay = day;
  }
  return { days, mixed, formats: [...formats] };
}

export function advanceCorrect(
  schedule: ReviewSchedule,
  history: ActivityAttempt[],
  settings: AppSettings,
  blocked: boolean,
) {
  const latest = history[history.length - 1];
  const now = new Date(latest.created_at);
  const confidence = Math.max(2, settings.confidence_required_for_graduation ?? 2);
  if (needsReview(latest) || latest.confidence < confidence || latest.user_response === 'REMEDIATED_MODE_A') {
    return {
      ...schedule,
      state: 'learning' as const,
      consecutive_correct_sessions: 0,
      interval_days: 1,
      due_date: nextReview(now, 1),
      graduated_at: undefined,
      priority_score: 65,
    };
  }
  const prev = history[history.length - 2];
  if (latest.context === 'reinforcement' || (prev && dayKey(new Date(prev.created_at)) === dayKey(now))) {
    return schedule;
  }
  const { days, mixed, formats } = recallEvidence(history, confidence);
  const graduate =
    days >= 3 &&
    !blocked &&
    (!settings.require_interleaved_success_for_graduation || mixed) &&
    (!settings.require_two_formats_for_graduation ||
      formats.length >= 2 ||
      latest.activity_type === 'cover_and_generate_mcq');
  const interval = [1, 3, 7, 14, 30, 60, 90][Math.min(6, Math.max(0, days - 1))];
  // Respect an existing custom interval. Never extend a streak awaiting mixed practice.
  const graduation = Math.min(90, Math.max(1, settings.graduating_interval || 7));
  const daysUntil = graduate
    ? days === 3
      ? graduation
      : Math.max(graduation, interval)
    : Math.min(interval, 7);
  const state: ReviewSchedule['state'] = graduate ? (days >= 5 ? 'maintenance' : 'graduated') : 'review';
  return {
    ...schedule,
    state,
    graduated_at: graduate ? (schedule.graduated_at ?? latest.created_at) : undefined,
    consecutive_correct_sessions: days,
    priority_score: Math.max(5, schedule.priority_score - 15),
    difficulty: Math.max(1, schedule.difficulty - (latest.confidence === 3 ? 0.4 : 0.15)),
    stability: Math.min(90, Math.max(daysUntil, schedule.stability)),
    due_date: nextReview(now, daysUntil),
    interval_days: daysUntil,
  };
}

export function memoryStats(items: Item[], attempts: ActivityAttempt[], schedules: ReviewSchedule[]) {
  const ids = new Set(items.map((i) => i.id));
  const last = new Map<string, number>();
  const failedDays = new Map<string, Set<string>>();
  const families = new Map(items.filter((i) => i.rule_family_id).map((i) => [i.id, i.rule_family_id!]));
  const seenFamilies = new Set<string>();
  let recentCount = 0,
    recentBlanks = 0,
    recentMs = 0,
    recentNew = 0,
    recentCorrect = 0;
  const since = new Date();
  since.setDate(since.getDate() - 13);
  since.setHours(0, 0, 0, 0);
  let tested = 0,
    retained = 0,
    variants = 0,
    transferred = 0,
    net = 0,
    count = 0,
    duration = 0;
  for (const a of attempts
    .filter((a) => ids.has(a.item_id))
    .sort((a, b) => a.created_at.localeCompare(b.created_at))) {
    const date = new Date(a.created_at);
    const previous = last.get(a.item_id);
    last.set(a.item_id, date.getTime());
    const family = families.get(a.item_id);
    if (!a.correct) {
      const days = failedDays.get(a.item_id) ?? new Set<string>();
      days.add(dayKey(date));
      failedDays.set(a.item_id, days);
    }
    if (!a.used_hint && a.context !== 'reinforcement' && a.user_response !== 'REMEDIATED_MODE_A') {
      if (previous !== undefined && date.getTime() - previous >= 7 * 86400000) {
        tested++;
        if (a.correct) retained++;
      }
      if (family && previous === undefined && seenFamilies.has(family)) {
        variants++;
        if (a.correct) transferred++;
      }
      if (date >= since) {
        recentCount++;
        recentBlanks += Number(a.user_response === 'BLANK');
        recentMs += a.time_to_answer_ms ?? 0;
        recentNew += Number(previous === undefined);
        recentCorrect += Number(a.correct);
      }
      net += a.correct ? 1 : a.user_response === 'BLANK' ? 0 : -0.25;
      count++;
      duration += a.time_to_answer_ms ?? 0;
    }
    if (family) seenFamilies.add(family);
  }
  const mastered = schedules.filter(
    (s) => ids.has(s.item_id) && ['graduated', 'maintenance'].includes(s.state),
  ).length;
  return {
    recentCount,
    recentBlanks,
    recentMs,
    recentNew,
    recentCorrect,
    total: ids.size,
    seen: last.size,
    tested,
    retained,
    variants,
    transferred,
    mastered,
    net,
    count,
    duration,
    persistent: [...failedDays.values()].filter((days) => days.size > 1).length,
  };
}
