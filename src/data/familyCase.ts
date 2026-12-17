import type { CaseVignette, Item } from '../types.ts';

// Compose a dossier from validated T11 scenarios. Keep original IDs, statements,
// feedback and schedules, including any corrections made by the learner.
const steps = [9, 14, 15, 16, 17, 21, 22, 61, 62, 63, 64, 65, 39, 81, 85];

export function familyCase(bank: Map<string, Item>): CaseVignette | undefined {
  const sources = steps.map((n) => bank.get('item-t11-' + n));
  if (sources.some((q) => !q || !['active', 'validated'].includes(q.status))) return;
  return {
    id: 'expediente-t11',
    title: 'Supuesto 3 — Viudedad y orfandad',
    subtitle: 'Tema 11 Específico',
    topic_ids: [sources[0]!.topic_id],
    legal_scope: 'Muerte y supervivencia',
    time_budget_minutes: 22,
    dossier_title: 'Muerte y supervivencia · Variantes del supuesto I',
    dossier_paragraphs: [
      'Un trabajador en alta fallece en diciembre por enfermedad común. Estaba obligado a cotizar. La enfermedad es anterior al matrimonio. En el supuesto inicial no hay hijos comunes ni convivencia anterior.',
      'Para las preguntas de reparto, concurren la excónyuge y la esposa actual. Para el cálculo de la base, las cotizaciones del bloque elegido suman 42.000 €. El último bloque examina las prestaciones de los hijos.',
      'Resuelve cada variante con los datos que indica su enunciado. Los cambios se aplican solo a esa pregunta.',
    ],
    key_facts: [
      { label: 'Fallecimiento', value: 'Diciembre' },
      { label: 'Situación', value: 'En alta' },
      { label: 'Bases', value: '42.000 €' },
    ],
    questions: sources.map((q, i) => ({ ...q!, number: i + 1, options: q!.options! })),
  };
}
