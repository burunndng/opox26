import {
  isPracticeEligible,
  type ActivityAttempt,
  type ErrorLog,
  type Item,
  type PracticeRequest,
  type ReviewSchedule,
} from '../types.ts';
import { needsReview } from './memory.ts';
import { optionOrderSeed, orderOptions } from './optionOrder.ts';

export function examItem(i: Item) {
  return (
    isPracticeEligible(i) &&
    i.item_type === 'cover_and_generate_mcq' &&
    i.options?.length === 4 &&
    i.options.filter((o) => o.is_correct).length === 1
  );
}

// Changing only the distractor order can leave the key in exactly the same
// place. Select a different position from the previous encounter as well.
export function examOptions(item: Item, encounter: number) {
  const options = orderOptions(item.options!, optionOrderSeed(item.id, encounter));
  let position = optionOrderSeed(item.id, 0) % options.length;
  for (let n = 1; n <= encounter; n++) {
    const offsets = orderOptions([{ id: '1' }, { id: '2' }, { id: '3' }], optionOrderSeed(item.id, n));
    position = (position + Number(offsets[0].id)) % options.length;
  }
  const key = options.findIndex((o) => o.is_correct);
  if (key >= 0) [options[position], options[key]] = [options[key], options[position]];
  return options;
}

export type Encounter = { id: string; encounter: number; repeat?: boolean };
export interface PracticeBlock {
  queue: Encounter[];
  available: number;
  unseen: number;
  due: number;
  total: number;
  mixed: boolean;
}

export function selectPractice(
  req: PracticeRequest,
  items: Item[],
  attempts: ActivityAttempt[],
  schedules: ReviewSchedule[],
  errors: ErrorLog[],
  allowance: number,
  now = Date.now(),
): PracticeBlock {
  const byId = new Map(schedules.map((s) => [s.item_id, s]));
  const last = new Map<string, ActivityAttempt>();
  const counts = new Map<string, number>();
  for (const a of attempts) {
    counts.set(a.item_id, (counts.get(a.item_id) ?? 0) + 1);
    if ((last.get(a.item_id)?.created_at ?? '') <= a.created_at) last.set(a.item_id, a);
  }
  const unresolved = errors.filter((e) => ['open', 'repairing'].includes(e.status));
  const open = new Set(unresolved.map((e) => e.item_id));
  const critical = new Set(unresolved.filter((e) => e.confidence === 3).map((e) => e.item_id));
  const studied = new Set(items.filter((i) => last.has(i.id)).map((i) => i.topic_id));
  const scope = new Set(req.topicIds);
  const specific = new Set(req.itemIds);
  const pool = items.filter(
    (i) =>
      examItem(i) &&
      byId.get(i.id)?.state !== 'suspended' &&
      (!req.topicIds || scope.has(i.topic_id)) &&
      (!req.itemIds || specific.has(i.id)) &&
      (req.kind !== 'mixed' || req.includeUntouched || studied.has(i.topic_id)) &&
      (!i.id.startsWith('case-') ||
        !!req.itemIds ||
        (last.has(i.id) && ['daily', 'weak'].includes(req.kind))),
  );
  const ranked = pool
    .map((i) => {
      const s = byId.get(i.id);
      const a = last.get(i.id);
      const due = !!s && s.state !== 'new' && Date.parse(s.due_date) <= now;
      const weak = open.has(i.id) || s?.state === 'learning' || (!!a && needsReview(a));
      const priority = critical.has(i.id) ? 0 : weak ? 1 : due ? 2 : a ? 4 : 3;
      return { i, a, due, weak, priority, age: a ? Date.parse(a.created_at) : 0 };
    })
    .sort(
      (a, b) =>
        a.priority - b.priority || a.age - b.age || optionOrderSeed(a.i.id, 0) - optionOrderSeed(b.i.id, 0),
    );
  const unseen = ranked.filter((x) => !x.a);
  const due = ranked.filter((x) => x.due);
  const seen = ranked.filter((x) => x.a);
  // During later passes, finish the least-practised cohort before cycling.
  // This prevents a few persistent mistakes from monopolising every block.
  if (!unseen.length && req.kind === 'topic') {
    ranked.sort((a, b) => (counts.get(a.i.id) ?? 0) - (counts.get(b.i.id) ?? 0));
  }
  const remaining =
    req.kind === 'daily'
      ? [...due, ...unseen.slice(0, Math.max(0, allowance))]
      : req.kind === 'weak'
        ? ranked.filter((x) => x.weak)
        : req.kind === 'topic' && unseen.length && !req.itemIds
          ? [...unseen]
          : [...ranked];
  const available = remaining.length;
  const chosen: typeof ranked = [];
  const families = new Set<string>();
  const groups = new Map<string, number>();
  const limit = req.limit || available;
  // Include a few due weaknesses while working through new material. A whole
  // remaining-topic pass is exactly the unseen set.
  const inserts =
    req.kind === 'topic' && req.limit && unseen.length && !req.itemIds
      ? seen.filter((x) => x.weak && x.due)
      : [];
  while (remaining.length && chosen.length < limit) {
    const index = chosen.length;
    const extra = index % 5 === 4 && inserts.length && limit - index <= remaining.length;
    const candidates = extra ? inserts : remaining;
    const prev = chosen.at(-1)?.i;
    let best = 0,
      cost = Infinity;
    for (let n = 0; n < candidates.length; n++) {
      const { i, priority, a } = candidates[n];
      const cluster = i.cluster_id || i.topic_id;
      const penalty =
        (req.kind === 'topic' && !unseen.length ? (counts.get(i.id) ?? 0) * 2000 : 0) +
        (i.rule_family_id && families.has(i.rule_family_id) ? 10000 : 0) +
        (prev && (prev.cluster_id || prev.topic_id) === cluster ? 500 : 0) +
        (req.kind === 'mixed' && prev?.topic_id === i.topic_id ? 800 : 0) +
        (req.kind === 'daily' && !a ? 20000 : 0) +
        priority * 100 +
        (groups.get(cluster) ?? 0) * 2 +
        n / candidates.length;
      if (penalty < cost) {
        best = n;
        cost = penalty;
      }
    }
    const [entry] = candidates.splice(best, 1);
    chosen.push(entry);
    const cluster = entry.i.cluster_id || entry.i.topic_id;
    groups.set(cluster, (groups.get(cluster) ?? 0) + 1);
    if (entry.i.rule_family_id) families.add(entry.i.rule_family_id);
  }
  return {
    queue: chosen.map(({ i }) => ({ id: i.id, encounter: counts.get(i.id) ?? 0 })),
    available,
    unseen: unseen.length,
    total: pool.length,
    due: due.length,
    mixed: new Set(chosen.map((x) => x.i.cluster_id || x.i.topic_id)).size > 1,
  };
}

export function reinforce(queue: Encounter[], index: number, waiting: Encounter[]) {
  const current = queue[index];
  if (current.repeat) return { queue, waiting };
  const entry = { ...current, repeat: true, encounter: current.encounter + 1 };
  const at = index + 6;
  if (at > queue.length) return { queue, waiting: [...waiting, entry] };
  return { queue: [...queue.slice(0, at), entry, ...queue.slice(at)], waiting };
}
