import type { ActivityAttempt, Item, PracticeRequest, TrapType } from '../types.ts';
import { needsReview } from './memory.ts';
import { reinforce, type Encounter, type PracticeBlock } from './practice.ts';

export interface PracticeSession {
  id: string;
  title: string;
  request: PracticeRequest;
  queue: Encounter[];
  waiting: Encounter[];
  index: number;
  mixed: boolean;
  caseId?: string;
  deferred?: boolean;
  deadline?: number;
  selected?: string;
  hint?: boolean;
  covered?: boolean;
  generated?: string;
  pending?: Partial<ActivityAttempt>;
  log: Partial<ActivityAttempt>[];
  feedback: boolean;
}

export function startPractice(
  request: PracticeRequest,
  block: PracticeBlock,
  title: string,
): PracticeSession {
  return {
    id: 'practice-' + crypto.randomUUID(),
    title,
    request,
    queue: block.queue,
    mixed: block.mixed,
    waiting: [],
    index: 0,
    log: [],
    feedback: false,
    covered: request.covered,
  };
}

const errorByTrap: Partial<Record<TrapType, string>> = {
  exception_ignored: 'E4',
  rule_exception_swap: 'E4',
  familiar_wording_trap: 'E11',
  numeric_substitution: 'E6',
  numeric_precision: 'E6',
  temporal_confusion: 'E6',
  conceptual_merger: 'E5',
  wrong_start_date: 'E16',
  wrong_competent_body: 'E17',
  wrong_legal_object: 'E15',
  overbroad_statement: 'E18',
  hyper_narrow_statement: 'E19',
  true_but_irrelevant: 'E20',
};

export function answerFor(
  session: PracticeSession,
  item: Item,
  confidence: ActivityAttempt['confidence'],
  elapsed: number,
): Partial<ActivityAttempt> {
  const entry = session.queue[session.index];
  const option = item.options?.find((o) => o.id === session.selected);
  const correct = !!option?.is_correct;
  const trap = correct ? undefined : option?.trap_type;
  return {
    id: session.id + '-' + session.index,
    session_id: session.id,
    item_id: item.id,
    context: entry.repeat
      ? 'reinforcement'
      : session.caseId
        ? 'case'
        : entry.encounter
          ? 'review'
          : 'initial',
    activity_type: item.item_type,
    user_response: option?.id ?? 'BLANK',
    selected_option: option?.id,
    correct,
    confidence,
    used_hint: !!session.hint,
    was_interleaved: session.mixed,
    generated_answer_before_options: session.generated,
    time_to_answer_ms: elapsed,
    trap_selected_by_user: trap,
    error_type_code: correct
      ? undefined
      : !option
        ? 'E9'
        : confidence === 3
          ? 'E8'
          : (trap && errorByTrap[trap]) || 'E1',
  };
}

export function afterAnswer(s: PracticeSession, a: Partial<ActivityAttempt>): PracticeSession {
  const repeat = !s.caseId && needsReview(a as ActivityAttempt);
  return {
    ...s,
    ...(repeat ? reinforce(s.queue, s.index, s.waiting) : {}),
    log: [...s.log, a],
    pending: undefined,
    feedback: !s.deferred,
    index: s.index + Number(!!s.deferred),
    selected: undefined,
    generated: undefined,
    hint: false,
  };
}

export function score(attempts: Partial<ActivityAttempt>[]) {
  const correct = attempts.filter((a) => a.correct).length;
  const blanks = attempts.filter((a) => a.user_response === 'BLANK').length;
  const wrong = attempts.length - correct - blanks;
  return { correct, blanks, wrong, net: correct - wrong * 0.25 };
}

const storageKey = 'oposilab.practice.v1';
export function pausedPractice(): PracticeSession[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved)
      ? saved.filter((s) => s?.id && Array.isArray(s.queue) && Array.isArray(s.log))
      : [];
  } catch {
    return [];
  }
}
export function savePractice(session: PracticeSession, discard = false) {
  const list = pausedPractice().filter((s) => s.id !== session.id);
  if (!discard) list.unshift(session);
  localStorage.setItem(storageKey, JSON.stringify(list));
}
