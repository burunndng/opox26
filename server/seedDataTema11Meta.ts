import type { Topic, Cluster, ConfusionPair } from '../src/types.ts';

const id = 'topic_seguridad_social_tema_11';
const date = '2026-12-17T00:00:00Z';
export const seedTopicTema11: Topic = {
  id, name: 'Tema 11 Específico — Protección por muerte y supervivencia',
  description: 'Viudedad, orfandad y familiares. Parte 1 y supuesto I del 16 de diciembre.',
  source_file: 'Diaposiivas tema 11 ss.pdf', status: 'active', created_at: date, updated_at: date,
};

const blocks = [
  ['causante','Hecho causante','Fecha, desaparición y prueba del origen profesional'],
  ['acceso','Acceso a viudedad','Alta, carencia y duración matrimonial'],
  ['ruptura','Separación, divorcio y nulidad','Compensatoria, garantía y reparto'],
  ['pareja','Pareja de hecho y prestación temporal','Convivencia, forma y duración'],
  ['cautela','Impedimento y suspensión','Indicios, sentencia y efectos sobre el pago'],
  ['hijos','Orfandad ordinaria','Edad, ingresos, estudios y filiación'],
  ['violencia','Orfandad por violencia contra la mujer','Pensión, prestación y adopción'],
  ['familia','Familiares','Dependencia, parentesco y subsidio'],
  ['base','Base reguladora','Ventana, divisor y contingencia'],
  ['tipo','Porcentajes de viudedad','Mejoras por edad y cargas'],
  ['limite','Incrementos y límites','Orfandad absoluta, prorrata y prelación'],
  ['compatibilidad','Compatibilidad','Trabajo, regímenes e incapacidad'],
];
export const seedClustersTema11: Cluster[] = blocks.map(([slug,name,description],i) => ({
  id: 'cluster_t11_'+slug, topic_id: id, name, description,
  type: [8,9,10].includes(i) ? 'numeric' : 'procedural', priority: 'critical',
}));

export const seedConfusionPairsTema11: ConfusionPair[] = [
  ['Duración matrimonial','Convivencia previa acumulada','Un año casados o más de dos al sumar la convivencia acreditada.','Art. 219.2 TRLGSS','Art. 219.2 TRLGSS'],
  ['Condena firme','Indicios judiciales','La primera impide el derecho. Los segundos suspenden el abono.','Art. 231 TRLGSS','Art. 232 TRLGSS'],
  ['Prórroga por renta','Extensión por estudios','Antes de 25 revisar salario. Al cumplirlos durante el curso, revisar calendario.','Art. 224.3 TRLGSS','Art. 224.3 TRLGSS'],
  ['Mejora por edad','Mejora por cargas','Separar los requisitos del 60 % y del 70 %.','Art. 2 RD 900/2018','Art. 31 D. 3158/1966'],
].map(([concept_a,concept_b,discriminating_cue,legal_basis_a,legal_basis_b],i)=>({
  id: 'pair_t11_'+(i+1), topic_id:id, concept_a,concept_b,discriminating_cue,legal_basis_a,legal_basis_b,
  common_trap: 'Aplicar los requisitos de «'+concept_a+'» a «'+concept_b+'».',
  severity:'critical',status:'validated',
}));
