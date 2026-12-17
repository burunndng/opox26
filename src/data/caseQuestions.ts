import { SUPUESTOS_PRACTICOS } from './supuestosPracticos.ts';
import type { Item } from '../types.ts';

// A case question has its own schedule, but is offered for ordinary review only
// after the learner encounters it in its dossier. No duplicate bank seeds.
export const caseQuestions = SUPUESTOS_PRACTICOS.flatMap((c) =>
  c.questions.map((q, index): Item => {
    const section =
      c.id === 'supuesto-t9-nacimiento-familia' ? 0 : ([0, 0, 1, 1, 2, 2, 2, 3, 3, 3][index] ?? 0);
    return {
      ...q,
      id: 'case-' + q.id,
      topic_id: c.topic_ids[section],
      cluster_id: c.id,
      item_type: 'cover_and_generate_mcq',
      correct_answer: q.options.find((o) => o.is_correct)!.id,
      difficulty: 4,
      cognitive_operations: ['application'],
      status: 'validated',
      source: 'manual',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z',
    };
  }),
);
export const caseByQuestion = new Map(
  SUPUESTOS_PRACTICOS.flatMap((c) => c.questions.map((q) => ['case-' + q.id, c] as const)),
);
