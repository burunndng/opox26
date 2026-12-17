/**
 * Seed data for Seguridad Social Tema 4 (Bloque Especifico):
 * "La cotizacion a la Seguridad Social".
 *
 * SOURCE OF TRUTH: the class of 2026-11-16 (groups 473/475) summary produced
 * from the transcript + the professor's `TEMA 4 especi.pdf` deck and
 * `NORMATIVA.pdf`, plus BOE-verified anchors:
 *   - TRLGSS (RDLeg 8/2015): arts. 40 CE, 109, 141-150, 19 bis, 127 bis,
 *     DT 42a (solidaridad), DT 43a (MEI), arts. 144, 146, 147, 152, 153, 249 ter
 *   - Orden PJC/297/2026, de 30 de marzo (BOE-A-2026-7296): bases/topos, tipos
 *   - RD 126/2026 (BOE-A-2026-3815): SMI 2026 (1.221 EUR/mes, 14 pagas)
 *   - RDL 2/2023 (BOE-A-2023-6967): MEI 2023-2050 y solidaridad 2025-2045
 *   - RDL 3/2026 (BOE-A-2026-2548): topes 2026 y tarifa de primas CNAE-2025
 *   - RD 2064/1995: Reglamento General sobre Cotizacion
 *   - RD 84/1996 (RIA): altas/bajas (Remision del test de clase del tema 3)
 *
 * NOTE ON THE CLASS-TEST ITEMS: questions 1-10 of the 2026-11-16 class are the
 * Tema 3 test (afiliacion/altas/bajas), resolved in class. They live in this
 * batch because they were resolved in the Tema 4 session and are anchored to
 * the birth/extinction of the cotizacion obligation; items 39-48 below.
 *
 * CONTINUATION BATCH (items 49-95, 2026-12-17): authored from the 2026-12-14
 * class continuation summary (parte 2, same source folder: derivacion de
 * responsabilidad, supuestos especiales, otras deudas, supuesto practico y
 * TEST 4 resuelto), with anchors contrasted in consolidated BOE texts on
 * 2026-12-17 (TRLGSS arts. 144/146/147/148/151/152/153/153 ter/249 ter/DA 52a;
 * RGRSS RD 1415/2004 arts. 10/12-15/56; RGC RD 2064/1995 arts. 23/29-34/42/75-90;
 * Orden PJC/297/2026 arts. 4/5/7/10/11/12/28/31/32/38/46/47). TEST 4 questions
 * 1, 2, 3, 6 and 10 duplicate existing items and spawn no new item; questions
 * 5, 7, 8 and 9 spawn the variants in items 88-91.
 */

import type {
  Item, MCQOption, TrapType, CognitiveOperation, Topic, Cluster, ConfusionPair,
} from '../src/types.ts';

const TOPIC = 'topic_seguridad_social_tema_4';
const now = '2026-11-19T00:00:00Z';

export const seedTopicTema4: Topic = {
  id: TOPIC,
  name: 'Tema 4 Especifico - La cotizacion a la Seguridad Social',
  description:
    'BLOQUE ESPECIFICO (ES). Sujetos de la cotizacion, caja única, base de cotizacion, ' +
    'tipos (CC/CP, MEI, solidaridad, desempleo/FOGASA/FP), beneficios, dinamica de la ' +
    'obligacion, liquidacion de cuotas, otros supuestos y liquidacion de otras deudas.',
  source_file: 'TEMA 4 especi.pdf',
  status: 'active',
  created_at: now,
  updated_at: now,
};

export const seedClustersTema4: Cluster[] = [
  {
    id: 'cluster_cotizacion_sujetos_caja',
    topic_id: TOPIC,
    name: 'Sujetos de la cotizacion, acreedor y caja unica',
    type: 'institutional',
    priority: 'high',
    description:
      'Empresario como sujeto responsable del pago, TGSS como sujeto acreedor, art. 40 CE ' +
      'y recursos del art. 109 TRLGSS (caja unica).',
  },
  {
    id: 'cluster_base_cotizacion_conceptos',
    topic_id: TOPIC,
    name: 'Base de cotizacion: inclusion, retribuciones en especie y exclusiones',
    type: 'conceptual',
    priority: 'critical',
    description:
      'Remuneracion total (dinero/especie, descanso y vacaciones), coste medio, coste marginal, ' +
      'préstamos a tipo inferior al legal, vivienda/vehiculovaloracion tributaria, locomocion y manutencion.',
  },
  {
    id: 'cluster_tipos_cotizacion',
    topic_id: TOPIC,
    name: 'Tipos de cotizacion: contingencias comunes, profesionales, MEI y solidaridad',
    type: 'numeric',
    priority: 'critical',
    description:
      '28,30% CC; tarifa de primas CNAE-2025; desempleo 7,05/8,30, FOGASA 0,20, FP 0,70; ' +
      'MEI 0,90 (2023-2050) y cotizacion adicional de solidaridad (2025-2045).',
  },
  {
    id: 'cluster_dinamica_obligacion',
    topic_id: TOPIC,
    name: 'Dinamica de la obligacion de cotizar: nacimiento, duracion, extincion y suspension',
    type: 'procedural',
    priority: 'critical',
    description:
      'Inicio de la prestacion (incluido periodo de prueba), situaciones que subsisten, ' +
      'extincion por cese comunicado, actuacion de oficio y suspension por huelga/cierre patronal.',
  },
  {
    id: 'cluster_liquidacion_sistemas',
    topic_id: TOPIC,
    name: 'Liquidacion de cuotas: autoliquidacion, SLD y simplificada',
    type: 'procedural',
    priority: 'critical',
    description:
      'Quien calcula, solicitud de datos, dia natural frente a dia habil y pago; ' +
      'complementarias por prorrateo retroactivo.',
  },
  {
    id: 'cluster_cotizacion_supuestos',
    topic_id: TOPIC,
    name: 'Otros supuestos: pluriempleo, formativos, practicas, jubilacion y coeficientes',
    type: 'exception',
    priority: 'high',
    description:
      'Art. 10 pluriempleo, art. 38 tiempo parcial, art. 46 formativos, art. 47 practicas, ' +
      'art. 28 contratos <30 dias, arts. 152/153 jubilacion, art. 146 coeficientes.',
  },
  {
    id: 'cluster_beneficios_cotizacion',
    topic_id: TOPIC,
    name: 'Beneficios en la cotizacion: reducciones, exenciones y bonificaciones',
    type: 'classification',
    priority: 'high',
    description:
      'Art. 20 TRLGSS; fondos de la SS frente al SEPE; requisitos indispensables.',
  },
  {
    id: 'cluster_otras_deudas_competencias',
    topic_id: TOPIC,
    name: 'Liquidacion de otras deudas y reparto de competencias',
    type: 'institutional',
    priority: 'high',
    description:
      'Capital coste (TGSS), sanciones (ITSS), recargo de prestaciones (INSS) y ' +
      'ayudas a jubilaciones anticipadas (Ministerio/CCAA).',
  },
  {
    id: 'cluster_efectos_altas_bajas',
    topic_id: TOPIC,
    name: 'Efectos de altas y bajas (test de clase del tema 3)',
    type: 'numeric',
    priority: 'critical',
    description:
      'Arts. 32, 35 y 36 RIA: alta previa y 60 dias naturales, alta en plazo/fuera de plazo/de oficio, ' +
      'baja comunicada en plazo y prueba del cese real.',
  },
];

export const seedConfusionPairsTema4: ConfusionPair[] = [
  {
    id: 'pair_cc_vs_cp',
    topic_id: TOPIC,
    concept_a: 'Base de cotizacion por contingencias comunes (BCxCC)',
    concept_b: 'Base de cotizacion por contingencias profesionales (BCxCP)',
    discriminating_cue:
      'BCxCP = BCxCC + horas extraordinarias; la primera excluye las horas extra, la segunda las incluye.',
    common_trap: 'Sumar las horas extra a la BCxCC o afirmar que ambas bases coinciden siempre.',
    legal_basis_a: 'Art. 147 TRLGSS',
    legal_basis_b: 'Art. 148 TRLGSS',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_base_minima_vs_tope',
    topic_id: TOPIC,
    concept_a: 'Base minima / base maxima (contingencias comunes)',
    concept_b: 'Tope minimo / tope maximo (contingencias profesionales)',
    discriminating_cue:
      'Las bases son limites relativos por grupo de cotizacion; los topes son absolutos para todo el sistema.',
    common_trap: 'Aplicar un limite relativo a las contingencias profesionales o viceversa.',
    legal_basis_a: 'Arts. 2 y 3 Orden PJC/297/2026',
    legal_basis_b: 'Art. 148 TRLGSS; arts. 2 y 3 Orden PJC/297/2026',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_retribucion_vs_compensacion_gastos',
    topic_id: TOPIC,
    concept_a: 'Retribucion en especie computable',
    concept_b: 'Asignacion por gastos (locomocion, manutencion y estancia)',
    discriminating_cue:
      'La retribucion se disfruta para fines particulares; la asignacion compensa un gasto adelantado por el trabajador.',
    common_trap: 'Sumar a la base el vehiculo del repartidor o la factura de hotel justificada.',
    legal_basis_a: 'Art. 147 TRLGSS',
    legal_basis_b: 'Art. 147 TRLGSS; art. 28.3 TRLGSS',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_efectos_comunicacion_vs_inicio',
    topic_id: TOPIC,
    concept_a: 'Fecha de efectos del alta en plazo = inicio de la relacion laboral',
    concept_b: 'Fecha de efectos del alta fuera de plazo = fecha de la solicitud',
    discriminating_cue:
      'Solo el alta presentada en tiempo y forma retrotrae efectos al inicio de la prestacion.',
    common_trap: 'Dar efectos desde el inicio de la relacion a un alta presentada fuera de plazo.',
    legal_basis_a: 'Art. 35.1.1 RIA',
    legal_basis_b: 'Art. 35.1.1 RIA (fuera de plazo)',
    severity: 'critical',
    status: 'validated',
  },
];

interface McqSpec {
  id: string;
  cluster_id: string;
  confusion_pair_id?: string;
  stem: string;
  prompt_before_options?: string;
  correct: { text: string; explanation: string };
  distractors: Array<{ text: string; trap_type: TrapType; explanation: string; condition_if_correct: string }>;
  legal_basis: string;
  rule_statement: string;
  corrective_rule: string;
  difficulty: number;
  cognitive_operations: CognitiveOperation[];
  figure_status?: 'BOE_VERIFIED' | 'ESTIMATED_LPGE';
}

function buildMcq(spec: McqSpec): Item {
  const letters = ['A', 'B', 'C', 'D'];
  const options: MCQOption[] = [
    {
      id: letters[0], text: spec.correct.text, is_correct: true,
      trap_type: 'partial_rule_accuracy', explanation: spec.correct.explanation,
      condition_if_correct: 'Correcto con arreglo a la norma vigente.',
    },
    ...spec.distractors.map((d, i) => ({
      id: letters[i + 1], text: d.text, is_correct: false, trap_type: d.trap_type,
      explanation: d.explanation, condition_if_correct: d.condition_if_correct,
    })),
  ];
  return {
    id: spec.id,
    topic_id: TOPIC,
    cluster_id: spec.cluster_id,
    ...(spec.confusion_pair_id ? { confusion_pair_id: spec.confusion_pair_id } : {}),
    item_type: 'cover_and_generate_mcq',
    stem: spec.stem,
    ...(spec.prompt_before_options ? { prompt_before_options: spec.prompt_before_options } : {}),
    options,
    correct_answer: letters[0],
    legal_basis: spec.legal_basis,
    rule_statement: spec.rule_statement,
    why_correct: spec.correct.explanation,
    distractor_analysis: Object.fromEntries(spec.distractors.map((d, i) => [letters[i + 1], d.explanation])),
    trap_types: spec.distractors.map((d) => d.trap_type),
    corrective_rule: spec.corrective_rule,
    difficulty: spec.difficulty,
    cognitive_operations: spec.cognitive_operations,
    status: 'validated',
    source: 'manual',
    ...(spec.figure_status ? { figure_status: spec.figure_status } : {}),
    created_at: now,
    updated_at: now,
  };
}

/** Gap list -> item ids (see docs/CONTENT-COVERAGE.md): see the batch summary. */
export const seedItemsTema4: Item[] = [
  // ---------------------------------------------------------------------
  // 1-3. Sujetos, acreedor y caja unica (pool A)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-1',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'En una deuda de Seguridad Social, tanto en la via voluntaria como en la ejecutiva, el sujeto acreedor es:',
    prompt_before_options: 'Separe siempre al titular del credito del responsable del ingreso.',
    correct: {
      text: 'La Tesoreria General de la Seguridad Social.',
      explanation: 'La TGSS es el sujeto acreedor con independencia de la via de recaudacion; el sujeto deudor varia segun el ambito de la deuda.',
    },
    distractors: [
      { text: 'El empleador responsable del pago.', trap_type: 'conceptual_merger', explanation: 'El empleador es el sujeto responsable del pago, no el acreedor.', condition_if_correct: 'Si se preguntara por el responsable del ingreso.' },
      { text: 'El Instituto Nacional de la Seguridad Social.', trap_type: 'true_but_irrelevant', explanation: 'El INSS es entidad gestora de prestaciones; no es el acreedor de la cuota.', condition_if_correct: 'Si se preguntara por la gestion de prestaciones economicas.' },
      { text: 'La Inspeccion de Trabajo y Seguridad Social.', trap_type: 'wrong_competent_body', explanation: 'La ITSS vigilancia y sanciona; no es titular del credito.', condition_if_correct: 'Si se preguntara por el organo de control.' },
    ],
    legal_basis: 'Arts. 141 y 142 TRLGSS',
    rule_statement: 'La TGSS es el sujeto acreedor en toda deuda de Seguridad Social, en via voluntaria y en via ejecutiva.',
    corrective_rule: 'Acreedor = TGSS; responsable del pago = empresario (en el Regimen General).',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'institutional_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-2',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'Dentro de los recursos de la caja unica del sistema, NO se incluye:',
    prompt_before_options: 'Contraste los cuatro conceptos del articulo 109 TRLGSS.',
    correct: {
      text: 'Las multas por infracciones de trafico.',
      explanation: 'El art. 109 TRLGSS enumera aportaciones del Estado, cuotas, recargos/sanciones de naturaleza social y productos patrimoniales; las multas de trafico son ajenas al sistema.',
    },
    distractors: [
      { text: 'Las aportaciones progresivas del Estado.', trap_type: 'true_but_irrelevant', explanation: 'Son recurso del sistema conforme al art. 109 TRLGSS.', condition_if_correct: 'Si se preguntara por un recurso incluido.' },
      { text: 'Los recargos y sanciones recaudados por la TGSS.', trap_type: 'conceptual_merger', explanation: 'Los recargos y sanciones de naturaleza social si van a la caja unica, aunque los imponga la ITSS.', condition_if_correct: 'Si se preguntara por sanciones de orden social.' },
      { text: 'Los frutos, rentas o intereses de bienes patrimoniales.', trap_type: 'factual_misapplication', explanation: 'Estan expresamente incluidos en el art. 109 TRLGSS.', condition_if_correct: 'Si se preguntara por un recurso incluido.' },
    ],
    legal_basis: 'Art. 109 TRLGSS',
    rule_statement: 'La caja unica se nutre de aportaciones del Estado, cuotas, recargos/sanciones anologas y productos del patrimonio; no de sanciones ajenas al orden social.',
    corrective_rule: 'Mnemotecnia A-C-R-P: Aportaciones, Cuotas, Recargos, Productos patrimoniales.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-3',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'Un empresario que NO entrega el EPI al trabajador soporta la prestacion por su mal hacer y ademas una sancion. Ambas cantidades:',
    prompt_before_options: 'Piense en el destino de lo recaudado, no en quien impone la sancion.',
    correct: {
      text: 'Son recursos del sistema y se recaudan por la TGSS.',
      explanation: 'Tanto el recargo/prestacion por el mal hacer como la sancion por falta de prevencion son recurso del sistema; la TGSS recauda las sanciones impuestas por la ITSS.',
    },
    distractors: [
      { text: 'Van a la caja general de impuestos.', trap_type: 'factual_misapplication', explanation: 'Pertenece al ambito social, no a la caja general de impuestos.', condition_if_correct: 'Si se tratara de un tributo no social.' },
      { text: 'Las recauda exclusivamente la Inspeccion de Trabajo.', trap_type: 'wrong_competent_body', explanation: 'La ITSS impone la sancion, pero en la practica la recauda la TGSS.', condition_if_correct: 'Si se preguntara por quien impone la sancion.' },
      { text: 'Solo la sancion es recurso del sistema.', trap_type: 'partial_rule_accuracy', explanation: 'Tambien lo es la prestacion económica financiada por el empresario.', condition_if_correct: 'Si solo hubiera sancion y no prestacion.' },
    ],
    legal_basis: 'Art. 109 TRLGSS; LISOS',
    rule_statement: 'Recargos, sanciones y cantidades análogas del orden social son recursos de la caja unica recaudados por la TGSS.',
    corrective_rule: 'Impone la ITSS, recauda la TGSS, destino caja unica.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'application'],
  }),
  // ---------------------------------------------------------------------
  // 4-6. Formula de la cuota y bases normalizadas (pool A)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-4',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'La cuota de Seguridad Social se calcula aplicando la siguiente operacion:',
    prompt_before_options: 'Recuerde que los beneficios solo se descuentan si proceden.',
    correct: {
      text: 'Base por tipos menos bonificaciones (si aplica).',
      explanation: 'La cuota es base de cotizacion por tipos de cotizacion, menos las bonificaciones o deducciones que procedan.',
    },
    distractors: [
      { text: 'Base x tipos + recargos por mora.', trap_type: 'conceptual_merger', explanation: 'Los recargos no forman parte de la formula de la cuota ordinaria.', condition_if_correct: 'Si se liquidara una deuda en via ejecutiva.' },
      { text: 'Salario bruto x tipos, sin deducciones.', trap_type: 'partial_rule_accuracy', explanation: 'Se parte de la base de cotizacion, no necesariamente del salario bruto, y se restan los beneficios.', condition_if_correct: 'Si la base coincidiera con el bruto y no hubiera beneficios.' },
      { text: 'Base minima x tipos, con independencia de la retribucion.', trap_type: 'factual_misapplication', explanation: 'Se aplica la base efectiva dentro de los limites, no siempre la minima.', condition_if_correct: 'Si la retribucion no alcanzara la base minima.' },
    ],
    legal_basis: 'Arts. 141 y 147 TRLGSS; arts. 18 y 19 TRLGSS',
    rule_statement: 'Cuota SS = base de cotizacion x tipos - bonificaciones/deducciones procedentes.',
    corrective_rule: 'Base por tipo; restar solo si hay beneficio aplicable.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval'],
  }),
  buildMcq({
    id: 'item-t4-5',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'En el ejemplo del pescador de faen en Malaga con palangre de superficie y grupo 1, la base de cotizacion aplicable:',
    prompt_before_options: 'Distinga entre una base fijada por el legislador y una base calculada.',
    correct: {
      text: 'La fija la orden de cotizacion; no memorizar.',
      explanation: 'Es una base normalizada: la fija previamente el legislador atendiendo a ambito geografico, funciones y grupo de cotizacion, y cambia anualmente.',
    },
    distractors: [
      { text: 'Se calcula sumando todos los complementos del mes.', trap_type: 'conceptual_merger', explanation: 'Eso corresponde a la remuneración variable, no a la base normalizada.', condition_if_correct: 'Si se tratara del Regimen General.' },
      { text: 'Es la base minima del grupo 7 en todo caso.', trap_type: 'true_but_irrelevant', explanation: 'El grupo indicado en el ejemplo es el 1 y la cuantía la da la orden.', condition_if_correct: 'Si el trabajador estuviera en el grupo 7.' },
      { text: 'Se obtiene del valor catastral de la vivienda.', trap_type: 'factual_misapplication', explanation: 'El valor catastral sirve para valorar retribuciones en especie, no la base del mar.', condition_if_correct: 'Si se valorara la vivienda.' },
    ],
    legal_basis: 'Art. 147 TRLGSS; Orden PJC/297/2026',
    rule_statement: 'Las bases normalizadas son fijadas previamente por el legislador para colectivos concretos y se actualizan anualmente.',
    corrective_rule: 'Normalizada = la dice la orden; variable = se calcula concepto por concepto.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval'],
  }),
  buildMcq({
    id: 'item-t4-6',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'La regla general de inclusion en la base de cotizacion comprende la remuneracion total percibida por el desempeno por cuenta ajena. Se incluyen expresamente:',
    prompt_before_options: 'No olvide los periodos de descanso y vacaciones.',
    correct: {
      text: 'Los tiempos de descanso y vacaciones.',
      explanation: 'El art. 147 TRLGSS incluye los tiempos de descanso y vacaciones en la remuneracion computable.',
    },
    distractors: [
      { text: 'Solo las percepciones en dinero, con exclusion de la especie.', trap_type: 'overbroad_statement', explanation: 'Se incluyen percepciones en dinero y en especie.', condition_if_correct: 'Si se tratara exclusivamente del SMI.' },
      { text: 'Unicamente el salario base del contrato.', trap_type: 'hyper_narrow_statement', explanation: 'Se computan todos los conceptos retributivos, no solo el salario base.', condition_if_correct: 'Si no existieran complementos.' },
      { text: 'Las vacaciones solo si se disfrutan dentro del año.', trap_type: 'temporal_confusion', explanation: 'El devengo del derecho a vacaciones genera cotizacion aunque el disfrute se produce despues.', condition_if_correct: 'Si se preguntara por el disfrute material.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'La base comprende la remuneracion total, en dinero o en especie, incluidos descanso y vacaciones.',
    corrective_rule: 'Todo lo que tenga naturaleza retributiva se suma a la base.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval', 'exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 7-13. Reglas temporales y conceptos computables (pool B)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-7',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una paga extra de 1.200 EUR se abona en diciembre. Como regla general, su imputacion a la base de cotizacion:',
    prompt_before_options: 'Piense en el devengo, no en el momento del cobro.',
    correct: {
      text: 'Se prorratea en los doce meses.',
      explanation: 'Las percepciones de vencimiento superior al mensual se prorratean a lo largo de los doce meses del año.',
    },
    distractors: [
      { text: 'Se imputa integramente al mes de diciembre.', trap_type: 'wrong_start_date', explanation: 'Eso duplicaria artificialmente la base del mes de pago.', condition_if_correct: 'Si se Permitiera la imputacion al pago.' },
      { text: 'Se imputa al mes siguiente al del pago.', trap_type: 'temporal_confusion', explanation: 'El mes siguiente se usa para las liquidaciones complementarias de cantidades retroactivas.', condition_if_correct: 'Si la cuantía no se conociera de antemano.' },
      { text: 'No computa hasta que se disfruta.', trap_type: 'factual_misapplication', explanation: 'La paga extra es retribucion devengada y computable.', condition_if_correct: 'Si se tratara de vacaciones no disfrutadas.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las percepciones de vencimiento superior al mensual se prorratean en los doce meses del año.',
    corrective_rule: 'Paga extra = prorrateo anual.',
    difficulty: 2,
    cognitive_operations: ['application', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-8',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un complemento de productividad se paga en mayo, pero se genero durante los seis meses anteriores. La actuacion correcta es:',
    prompt_before_options: 'Distinga entre el pago material y el periodo de generacion.',
    correct: {
      text: 'Liquidacion complementaria separada en cada uno de esos meses.',
      explanation: 'El abono retroactivo se imputa a los meses en que se genero, mediante liquidacion complementaria separada, sin intereses ni recargos.',
    },
    distractors: [
      { text: 'Incluir el importe integro en la base de mayo.', trap_type: 'temporal_confusion', explanation: 'La base de mayo no varia: se imputa al periodo de generacion.', condition_if_correct: 'Si el plus se pagara en el mes devengado.' },
      { text: 'Liquidacion complementaria de los doce meses del ejercicio.', trap_type: 'numeric_substitution', explanation: 'Solo se liquidan los meses en que se genero el plus, en el ejemplo seis.', condition_if_correct: 'Si se generara durante todo el año.' },
      { text: 'Liquidacion complementaria con intereses de demora.', trap_type: 'factual_misapplication', explanation: 'No hay intereses ni recargos: no se hace nada fuera de la legalidad.', condition_if_correct: 'Si se presentara fuera de plazo reglamentario.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Los salarios de abono retroactivo se liquidan separadamente en cada mes al que correspondan, sin intereses ni recargos.',
    corrective_rule: 'Retroactivo = una complementaria por mes generado; la base del mes de pago no cambia.',
    difficulty: 4,
    cognitive_operations: ['application', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-9',
    cluster_id: 'cluster_dinamica_obligacion',
    stem: 'Al extinguirse un contrato, el trabajador tiene 20 dias de vacaciones devengadas y solo disfruto 15. Los cinco dias pendientes:',
    prompt_before_options: 'Separe el devengo del derecho de su disfrute material.',
    correct: {
      text: 'Cotizan con liquidacion complementaria del mes de extincion.',
      explanation: 'Las vacaciones anuales devengadas y no disfrutadas retribuidas a la finalizacion del contrato son objeto de liquidacion y cotizacion complementaria al mes de la extincion.',
    },
    distractors: [
      { text: 'No cotizan porque no hubo prestacion de servicios.', trap_type: 'exception_ignored', explanation: 'Si cotizan: el devengo del derecho genera la obligacion.', condition_if_correct: 'Si no se retribuyeran en el finiquito.' },
      { text: 'Cotizan en el mes en que se hubieran disfrutado.', trap_type: 'temporal_confusion', explanation: 'Se liquidan en el mes de extincion, no en el hypothetical disfrute.', condition_if_correct: 'Si se disfrutaran antes del cese.' },
      { text: 'Se suman a la base ordinaria de noviembre sin complementaria.', trap_type: 'partial_rule_accuracy', explanation: 'Requieren liquidacion y cotizacion complementaria.', condition_if_correct: 'Si ya estuvieran incluidos en la nómina ordinaria.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las vacaciones devengadas y no disfrutadas retribuidas al cese se liquidan y cotizan complementariamente en el mes de extincion.',
    corrective_rule: 'Devengo si, disfrute no: 5 dias cotizan en el mes de extincion.',
    difficulty: 3,
    cognitive_operations: ['application', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-10',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Entre los conceptos que se computan en su totalidad en la base se encuentra:',
    prompt_before_options: 'Una mejora voluntaria de prestaciones es computable, salvo una excepcion.',
    correct: {
      text: 'La aportacion de la empresa a planes de pensiones.',
      explanation: 'Las aportaciones empresariales a planes de pensiones se integran integramente en la base de cotizacion.',
    },
    distractors: [
      { text: 'El copago que el trabajador abona al especialista.', trap_type: 'conceptual_merger', explanation: 'El copago lo paga el trabajador; no hay retribución de la empresa.', condition_if_correct: 'Si la empresa abonara el copago.' },
      { text: 'La póliza contratada directamente por el trabajador.', trap_type: 'factual_misapplication', explanation: 'No hay intervencion de la empresa: no es retribución.', condition_if_correct: 'Si la empresa concertara y financiara la póliza.' },
      { text: 'La mejora voluntaria de incapacidad temporal pagada por la empresa.', trap_type: 'exception_ignored', explanation: 'Es la excepcion: la mejora de IT no computa.', condition_if_correct: 'Si se mejorara otra prestación distinta de la IT.' },
    ],
    legal_basis: 'Arts. 147 TRLGSS; art. 43 TRLGSS',
    rule_statement: 'Se computan integramente las aportaciones empresariales a planes de pensiones; no el copago ni la mejora voluntaria de IT.',
    corrective_rule: 'Paga la empresa = computa (salvo mejora de IT).',
    difficulty: 3,
    cognitive_operations: ['exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-11',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un trabajador recibe 10 participaciones valoradas en 200 EUR en noviembre, cuando se le conceden, y en 250 EUR en diciembre, cuando se liquida la cuota. El valor computable es:',
    prompt_before_options: 'El mercado puede cambiar; la norma fija un momento concreto.',
    correct: {
      text: '200 EUR, los del momento de la concesion.',
      explanation: 'Las acciones, participaciones y planes de pensiones se valoran por el valor que tienen en el momento de su concesion.',
    },
    distractors: [
      { text: '250 EUR, los del momento de la liquidacion.', trap_type: 'temporal_confusion', explanation: 'El valor posterior es irrelevante para la cotizacion.', condition_if_correct: 'Si la norma valorara al momento del pago.' },
      { text: 'La media entre 200 EUR y 250 EUR.', trap_type: 'numeric_substitution', explanation: 'No se promedian valores de dos momentos distintos.', condition_if_correct: 'Si se aplicara un criterio de promedio.' },
      { text: 'Ninguno: hasta que se vendan no hay retribución.', trap_type: 'factual_misapplication', explanation: 'La concesion ya genera retribución computable.', condition_if_correct: 'Si se exigiera la enajenación.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las acciones, participaciones y mejoras se valoran conforme al valor que tienen en el momento de su concesion.',
    corrective_rule: 'Concesion, no liquidacion.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-12',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una empresa paga 50 EUR por una poliza de asistencia sanitaria concertada para sus trabajadores. El trabajador paga ademas 15 EUR de copago. Que cantidad se suma a la base?',
    prompt_before_options: 'Quien paga cada cantidad es determinante.',
    correct: {
      text: '50 EUR; el copago no computa.',
      explanation: 'Se suma la cuantía abonada por la empresa; el copago satisfecho por el trabajador no tiene concepto de retribución.',
    },
    distractors: [
      { text: '65 EUR, la suma de ambas cantidades.', trap_type: 'conceptual_merger', explanation: 'El copago lo paga el trabajador, no la empresa.', condition_if_correct: 'Si la empresa abonara tambien el copago.' },
      { text: '15 EUR, solo el copago.', trap_type: 'factual_misapplication', explanation: 'Es al reves: computable es lo que paga la empresa.', condition_if_correct: 'Si solo se valorara el desembolso del trabajador.' },
      { text: 'Ninguna: las polizas sanitarias quedan fuera de la base.', trap_type: 'overbroad_statement', explanation: 'Las concertadas o financiadas por la empresa si computan.', condition_if_correct: 'Si la póliza fuera privada del trabajador.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las polizas de aseguramiento privado concertadas o financiadas por la empresa computan por su importe; el copago del trabajador no.',
    corrective_rule: 'Paga empresa = suma; paga trabajador = no suma.',
    difficulty: 2,
    cognitive_operations: ['micro_discrimination', 'application'],
  }),
  buildMcq({
    id: 'item-t4-13',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'La mejora voluntaria de la prestacion por incapacidad comun que pagan algunos convenios durante los tres primeros dias de baja:',
    prompt_before_options: 'Es la excepcion dentro de las mejoras de prestaciones.',
    correct: {
      text: 'No computa en la base de cotizacion.',
      explanation: 'Las mejoras de prestaciones de la Seguridad Social computan en su totalidad, salvo la mejora voluntaria de incapacidad temporal.',
    },
    distractors: [
      { text: 'Computa integramente como las demas mejoras.', trap_type: 'rule_exception_swap', explanation: 'La mejora de IT es precisamente la excepcion a la regla general.', condition_if_correct: 'Si la mejora afectara a jubilacion o viudedad.' },
      { text: 'Computa solo los dias 4 a 15.', trap_type: 'numeric_substitution', explanation: 'Los dias 4 a 15 responden al abono empresarial ordinario en IT comun.', condition_if_correct: 'Si se preguntara por el abono de salario en IT.' },
      { text: 'Computa solo si lo aprueba el INSS.', trap_type: 'wrong_competent_body', explanation: 'No depende de aprobacion del INSS.', condition_if_correct: 'Si se tratara de una prestación publica.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las mejoras de prestaciones son computables, con la excepcion de la mejora voluntaria de incapacidad temporal.',
    corrective_rule: 'Mejora de IT = excepcion excluida.',
    difficulty: 3,
    cognitive_operations: ['exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 14-17. Valoracion de retribuciones en especie (pool C)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-14',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una empresa con 10 trabajadores gasta 1.000 EUR en entradas de concierto para todos ellos. La valoracion por trabajador es:',
    prompt_before_options: 'Aplique la regla del coste medio.',
    correct: {
      text: '100 EUR por trabajador.',
      explanation: 'Coste total 1.000 EUR dividido entre 10 perceptores = 100 EUR de retribución en especie por trabajador.',
    },
    distractors: [
      { text: '1.000 EUR para cada trabajador.', trap_type: 'numeric_precision', explanation: 'No se imputa el coste total a cada perceptor.', condition_if_correct: 'Si solo hubiera un perceptor.' },
      { text: '10 EUR, el resultado de dividir 100 entre 10.', trap_type: 'numeric_substitution', explanation: 'Invierte los términos de la division.', condition_if_correct: 'Si el coste total fuera 100 EUR.' },
      { text: 'Cero, porque NO supone un gasto real para la empresa.', trap_type: 'factual_misapplication', explanation: 'Si hay gasto; la regla de coste cero es la excepcion del servicio de educacion.', condition_if_correct: 'Si se tratara de la guarderia del ejemplo.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'Las retribuciones en especie se cuantifican por el coste medio: coste total dividido por el numero de trabajadores perceptores.',
    corrective_rule: 'Coste medio = total / perceptores.',
    difficulty: 2,
    cognitive_operations: ['numeric_precision', 'application'],
  }),
  buildMcq({
    id: 'item-t4-15',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una guarderia ofrece plaza a los hijos de sus 10 empleados. Pasar de 20 a 21 alumnos NO incrementa el coste. La retribucion en especie resultante:',
    prompt_before_options: 'Recuerde la excepcion al coste medio.',
    correct: {
      text: 'Es cero y no es susceptible de cotizacion.',
      explanation: 'En el servicio de educacion se atiende al coste marginal; si el incremento de coste es cero, la percepcion no cotiza.',
    },
    distractors: [
      { text: 'Es el coste medio del servicio entre los 10 empleados.', trap_type: 'rule_exception_swap', explanation: 'En educacion se aplica el coste marginal, no el coste medio.', condition_if_correct: 'Si se tratara de entradas de concierto.' },
      { text: 'Es el precio de mercado de la plaza.', trap_type: 'true_but_irrelevant', explanation: 'Se atiende al coste marginal para la empresa, no al precio de mercado.', condition_if_correct: 'Si la norma aplicara valoracion de mercado.' },
      { text: 'Es el 20 % anual del coste de adquisicion.', trap_type: 'factual_misapplication', explanation: 'Esa regla corresponde al uso de vehiculo propiedad del pagador.', condition_if_correct: 'Si se valorara un vehiculo.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'En la prestacion del servicio de educacion la valoracion atiende al coste marginal; si es cero, no hay base de cotizacion.',
    corrective_rule: 'Guarderia = coste marginal; si da cero, no cotiza.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'application'],
  }),
  buildMcq({
    id: 'item-t4-16',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    confusion_pair_id: 'pair_retribucion_vs_compensacion_gastos',
    stem: 'La empresa presta un vehiculo a un repartidor que lo usa exclusivamente dentro de la jornada para repartir paquetes, sin uso particular. Su valoracion como retribucion en especie:',
    prompt_before_options: 'Haga la pregunta filtro: ¿disfrute para fines particulares?',
    correct: {
      text: 'Cero: es herramienta de trabajo, no retribucion.',
      explanation: 'El vehiculo usado solo en horario laboral y para las funciones no es retribucion en especie; no se suma a la base.',
    },
    distractors: [
      { text: 'El 20 % anual del coste de adquisicion.', trap_type: 'conceptual_merger', explanation: 'Esa regla exige uso particular de un vehiculo propiedad del pagador.', condition_if_correct: 'Si el trabajador usara el coche los fines de semana.' },
      { text: 'El 20 % del valor de mercado del vehiculo nuevo.', trap_type: 'true_but_irrelevant', explanation: 'Corresponde al uso de vehiculo ajeno con disfrute particular.', condition_if_correct: 'Si hubiera uso particular de un coche de renting.' },
      { text: 'El coste de adquisicion íntegro, incluidos tributos.', trap_type: 'factual_misapplication', explanation: 'Es la regla de la entrega (titularidad y uso) con disfrute particular.', condition_if_correct: 'Si se entregara la propiedad del vehiculo.' },
    ],
    legal_basis: 'Art. 147 TRLGSS',
    rule_statement: 'El bien utilizado exclusivamente en la jornada y para las funciones laborales no constituye retribucion en especie.',
    corrective_rule: 'Pregunte si el sabado es de barbacoa o de playa: si no, no computa.',
    difficulty: 4,
    cognitive_operations: ['exception_detection', 'application'],
  }),
  buildMcq({
    id: 'item-t4-17',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un prestamo de 10.000 EUR concedido por la empresa devenga un 2 % de interes, cuando el legal vigente es 3,25 % y el de mercado 7 %. El porcentaje computable como retribucion en especie es:',
    prompt_before_options: 'El tipo de mercado es un señuelo: piense en la norma.',
    correct: {
      text: '1,25 %: legal menos pagado.',
      explanation: 'Se valora la diferencia entre el interes pagado (2 %) y el legal vigente en el ejercicio (3,25 %): 1,25 %. El tipo de mercado es irrelevante.',
    },
    distractors: [
      { text: '5 %, diferencia con el tipo de mercado.', trap_type: 'numeric_substitution', explanation: 'El tipo de mercado no es la referencia legal.', condition_if_correct: 'Si la norma tomara el tipo de mercado.' },
      { text: '3,25 %, el tipo legal del dinero.', trap_type: 'partial_rule_accuracy', explanation: 'No se computa el tipo legal íntegro, sino la diferencia.', condition_if_correct: 'Si el prestamo fuera gratuito.' },
      { text: '2 %, el interes pagado por el trabajador.', trap_type: 'factual_misapplication', explanation: 'Es el interes satisfecho, no la retribución en especie.', condition_if_correct: 'Si se valorara el desembolso del trabajador.' },
    ],
    legal_basis: 'Art. 147 TRLGSS; Ley 31/2022 (interes legal del dinero)',
    rule_statement: 'Los prestamos a tipo inferior al legal del dinero se valoran por la diferencia entre el interes pagado y el legal vigente en el ejercicio.',
    corrective_rule: 'Legal menos pagado; nunca mercado menos pagado.',
    difficulty: 4,
    cognitive_operations: ['numeric_precision', 'application'],
    figure_status: 'BOE_VERIFIED',
  }),
  // ---------------------------------------------------------------------
  // 18-20. Vivienda y vehiculo (pool C)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-18',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'La empresa abona 900 EUR de alquiler de la vivienda de un trabajador y 50 EUR mensuales de IBI prorrateado, que corresponden al pagador. La retribucion en especie es:',
    prompt_before_options: 'Incluya los tributos que soporta el pagador.',
    correct: {
      text: '950 EUR.',
      explanation: 'Si la vivienda no es propiedad del pagador, se valora al coste para el empleador, incluidos los tributos: 900 + 50 = 950 EUR.',
    },
    distractors: [
      { text: '900 EUR, sin el IBI.', trap_type: 'partial_rule_accuracy', explanation: 'Los tributos a cargo del pagador se incluyen.', condition_if_correct: 'Si el IBI lo pagara el trabajador.' },
      { text: '50 EUR, solo los tributos.', trap_type: 'factual_misapplication', explanation: 'Se incluye tambien la renta abonada por la empresa.', condition_if_correct: 'Si la empresa solo pagara tributos.' },
      { text: '95 EUR, el 10 % de la renta.', trap_type: 'numeric_substitution', explanation: 'El 10 % del valor catastral se aplica a viviendas propiedad del pagador.', condition_if_correct: 'Si la vivienda fuera de la empresa.' },
    ],
    legal_basis: 'Art. 43 Ley 35/2006; art. 147 TRLGSS',
    rule_statement: 'A la vivienda no propiedad del pagador se le aplica el coste para el pagador, incluidos tributos.',
    corrective_rule: 'Alquiler = renta + tributos del pagador.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
  }),
  buildMcq({
    id: 'item-t4-19',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un trabajador con 2.000 EUR de otros conceptos retributivos disfruta de una vivienda propiedad de la empresa. Cual es la valoracion maxima computable por la vivienda?',
    prompt_before_options: 'Existe un limite absoluto comun a alquiler y propiedad.',
    correct: {
      text: '200 EUR, el 10 % del resto de conceptos.',
      explanation: 'La valoracion de la vivienda no puede exceder del 10 % del resto de conceptos retributivos: 10 % de 2.000 = 200 EUR.',
    },
    distractors: [
      { text: '1.424,40 EUR, el tope mínimo de cotizacion.', trap_type: 'conceptual_merger', explanation: 'El tope mínimo no es el limite de valoracion de la vivienda.', condition_if_correct: 'Si se preguntara por el tope de contingencias profesionales.' },
      { text: '100 EUR, el 5 % del resto de conceptos.', trap_type: 'numeric_precision', explanation: 'El 5 % se aplica al valor catastral revisado, no al resto retributivo.', condition_if_correct: 'Si el VC se hubiera revisado en 10 años.' },
      { text: '2.000 EUR, el total de los demas conceptos.', trap_type: 'numeric_substitution', explanation: 'El limite es el 10 %, no el 100 %.', condition_if_correct: 'Si no existiera limite.' },
    ],
    legal_basis: 'Art. 43 Ley 35/2006',
    rule_statement: 'La valoracion de la vivienda no excedera del 10 % del resto de los conceptos retributivos, tanto en alquiler como en propiedad.',
    corrective_rule: 'Tope vivienda = 10 % del resto de la nómina.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-20',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un trabajador usa para fines particulares un vehiculo propiedad de la empresa, adquirido por 5.000 EUR. La retribucion en especie anual es:',
    prompt_before_options: 'No confunda el uso con la entrega de la titularidad.',
    correct: {
      text: 'El 20 % anual del coste de adquisicion: 1.000 EUR.',
      explanation: 'El uso de vehiculo propiedad del pagador se valora al 20 % anual del coste de adquisicion; 20 % de 5.000 = 1.000 EUR.',
    },
    distractors: [
      { text: '5.000 EUR, el coste de adquisicion íntegro.', trap_type: 'rule_exception_swap', explanation: 'Es la regla de la entrega (titularidad y uso), no del mero uso.', condition_if_correct: 'Si se entregara el coche en propiedad.' },
      { text: 'El 20 % del valor de mercado del vehiculo nuevo.', trap_type: 'conceptual_merger', explanation: 'Esa regla se aplica cuando el vehiculo no es propiedad del pagador.', condition_if_correct: 'Si el coche fuera de renting.' },
      { text: 'Cero, porque es un bien de la empresa.', trap_type: 'factual_misapplication', explanation: 'El uso particular genera retribucion en especie.', condition_if_correct: 'Si el uso fuera exclusivamente laboral.' },
    ],
    legal_basis: 'Art. 43 Ley 35/2006; art. 147 TRLGSS',
    rule_statement: 'El uso de vehiculo propiedad del pagador con fines particulares se valora al 20 % anual del coste de adquisicion.',
    corrective_rule: 'Uyo propio = 20 % coste; uso ajeno = 20 % mercado; entrega = coste total.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
  }),
  // ---------------------------------------------------------------------
  // 21-23. Conceptos no computables: locomocion y manutencion (pool C)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-21',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un trabajador se desplaza 10 km en vehiculo particular desde su centro de trabajo a Campillos por una gestion extraordinaria. Que parte del importe abonado por la empresa NO cotiza?',
    prompt_before_options: 'La cuantía actual sustituyo a la antigua de 0,19 EUR/km.',
    correct: {
      text: 'Hasta 0,26 EUR por kilometro: 2,60 EUR.',
      explanation: 'No cotiza lo abonado hasta 0,26 EUR/km; 10 x 0,26 = 2,60 EUR. El exceso se incluiria en la base.',
    },
    distractors: [
      { text: 'Hasta 0,19 EUR por kilometro: 1,90 EUR.', trap_type: 'numeric_substitution', explanation: 'Es la cuantía anterior, actualizada por la orden de 2023.', condition_if_correct: 'Si se aplicara la normativa anterior.' },
      { text: 'La totalidad del importe abonado, sea cual sea.', trap_type: 'overbroad_statement', explanation: 'El exceso sobre 0,26 EUR/km se incluye en la base.', condition_if_correct: 'Si no existiera limite.' },
      { text: 'Solo si se justifica con billete de transporte publico.', trap_type: 'factual_misapplication', explanation: 'El kilometraje se aplica al vehiculo particular; el transporte publico se justifica con ticket.', condition_if_correct: 'Si el desplazamiento fuera en autobus.' },
    ],
    legal_basis: 'Art. 147 TRLGSS; Orden PJC/297/2026',
    rule_statement: 'En vehiculo particular no cotiza lo abonado hasta 0,26 EUR por kilometro; el exceso se incluye en la base.',
    corrective_rule: 'Km x 0,26; el exceso si computa.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-22',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Un trabajador con domicilio en Malaga y centro de trabajo en Antequera es enviado a Madrid. Presenta una factura de hotel de 60 EUR. Esa cantidad:',
    prompt_before_options: 'Distinga estancia de manutencion.',
    correct: {
      text: 'No computa: estancia justificada.',
      explanation: 'La estancia no computa en todo lo que se justifique, siempre que el municipio sea distinto del centro de trabajo y del domicilio habitual.',
    },
    distractors: [
      { text: 'Computa integramente por ser un gasto de la empresa.', trap_type: 'conceptual_merger', explanation: 'Es una compensacion de gasto, no retribución.', condition_if_correct: 'Si se tratara de un parametro salarial.' },
      { text: 'Solo computa el exceso sobre 53,34 EUR.', trap_type: 'partial_rule_accuracy', explanation: 'El limite de 53,34 EUR es de manutencion, no de estancia.', condition_if_correct: 'Si se preguntara por manutencion con pernocta.' },
      { text: 'Computa porque el centro de trabajo es Antequera.', trap_type: 'factual_misapplication', explanation: 'Madrid es municipio distinto de Antequera y de Malaga: procede la exclusion.', condition_if_correct: 'Si el hotel estuviera en Antequera.' },
    ],
    legal_basis: 'Art. 147 TRLGSS; art. 28.3 TRLGSS',
    rule_statement: 'Los gastos de estancia justificados en municipio distinto del centro de trabajo y del domicilio no se incluyen en la base.',
    corrective_rule: 'Estancia justificada = excluida; manutencion = limites sin justificante.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'application'],
  }),
  buildMcq({
    id: 'item-t4-23',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'En un viaje con pernocta por Espana, la empresa abona 55 EUR de manutencion. La cantidad que se incluye en la base de cotizacion es:',
    prompt_before_options: 'La manutencion no exige justificante, pero tiene limite.',
    correct: {
      text: '1,66 EUR, el exceso sobre 53,34 EUR.',
      explanation: 'El limite con pernocta en Espana es 53,34 EUR/dia; el exceso de 1,66 EUR se incluye en la base.',
    },
    distractors: [
      { text: '55 EUR, la totalidad abonada.', trap_type: 'factual_misapplication', explanation: 'Hasta el limite no computa.', condition_if_correct: 'Si no existiera limite.' },
      { text: '26,67 EUR, el limite sin pernocta.', trap_type: 'numeric_substitution', explanation: 'Hay pernocta, por lo que se aplica el limite superior.', condition_if_correct: 'Si el viaje fuera exprés sin noche.' },
      { text: 'Cero, porque no se exige justificante.', trap_type: 'partial_rule_accuracy', explanation: 'No exige justificante, pero el exceso sobre el limite si computa.', condition_if_correct: 'Si el abono no superara el limite.' },
    ],
    legal_basis: 'Art. 147 TRLGSS; art. 28.3 TRLGSS',
    rule_statement: 'Sin necesidad de justificante, la manutencion excluye hasta el limite diario; el exceso se incluye en la base.',
    corrective_rule: 'Con pernocta Espana: 53,34; exceso a la base.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'application'],
    figure_status: 'BOE_VERIFIED',
  }),
  // ---------------------------------------------------------------------
  // 24-27. BCxCC vs BCxCP y limites (pool B, pair)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-24',
    cluster_id: 'cluster_tipos_cotizacion',
    confusion_pair_id: 'pair_cc_vs_cp',
    stem: 'Una trabajadora percibe 2.000 EUR de retribuciones ordinarias y 80 EUR de horas extraordinarias en noviembre. Las bases de cotizacion de ese mes son:',
    prompt_before_options: 'Las horas extra separan ambas bases.',
    correct: {
      text: 'BCxCC 2.000 EUR y BCxCP 2.080 EUR.',
      explanation: 'Las horas extraordinarias quedan excluidas de la base por contingencias comunes y se suman a la de contingencias profesionales.',
    },
    distractors: [
      { text: 'BCxCC 2.080 EUR y BCxCP 2.000 EUR.', trap_type: 'rule_exception_swap', explanation: 'Invierte la regla: las horas extra se suman a la CP, no a la CC.', condition_if_correct: 'Si la norma excluyera las horas extra de la CP.' },
      { text: 'Ambas bases de 2.000 EUR.', trap_type: 'conceptual_merger', explanation: 'Solo coinciden cuando no hay horas extraordinarias.', condition_if_correct: 'Si no se realizaran horas extra.' },
      { text: 'Ambas bases de 2.080 EUR.', trap_type: 'overbroad_statement', explanation: 'La base CC no incluye las horas extra.', condition_if_correct: 'Si las horas extra computaran en ambas.' },
    ],
    legal_basis: 'Arts. 147 y 148 TRLGSS',
    rule_statement: 'BCxCP = BCxCC + horas extraordinarias, sin perjuicio de la cotizacion adicional de estas.',
    corrective_rule: '80 EUR de horas extra: CC 2.000, CP 2.080.',
    difficulty: 3,
    cognitive_operations: ['application', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-25',
    cluster_id: 'cluster_tipos_cotizacion',
    confusion_pair_id: 'pair_base_minima_vs_tope',
    stem: 'En el régimen general de 2026, los limites de la base por contingencias comunes se denominan y operan asi:',
    prompt_before_options: 'Una cosa son las bases y otra los topes.',
    correct: {
      text: 'Base minima y base maxima, limites relativos por grupo de cotizacion.',
      explanation: 'Las bases minima y maxima de CC se fijan para cada grupo de categorias profesionales; el tope minimo y maximo son absolutos y propios de contingencias profesionales.',
    },
    distractors: [
      { text: 'Tope minimo y tope maximo, limites relativos por grupo.', trap_type: 'wrong_legal_object', explanation: 'Los topes son absolutos y no dependen del grupo.', condition_if_correct: 'Si se preguntara por contingencias profesionales.' },
      { text: 'Base minima y base maxima, limites absolutos para todo el sistema.', trap_type: 'absolute_relative_confusion', explanation: 'Las bases de CC son relativas al grupo de cotizacion.', condition_if_correct: 'Si se preguntara por contingencias profesionales.' },
      { text: 'Tope minimo y tope maximo, fijados por el SMI y el IPREM.', trap_type: 'conceptual_merger', explanation: 'El SMI fija el tope minimo de CP; el IPREM opera en prestaciones, no en cotizacion.', condition_if_correct: 'Si se preguntara por limites de prestaciones.' },
    ],
    legal_basis: 'Arts. 2 y 3 Orden PJC/297/2026; art. 148 TRLGSS',
    rule_statement: 'Las bases minima/maxima son limites relativos de contingencias comunes por grupo; los topes minimo/maximo son absolutos de contingencias profesionales.',
    corrective_rule: 'Bases = CC y relativas; topes = CP y absolutos.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-26',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'El tope minimo de cotizacion por contingencias profesionales en 2026 se determina:',
    prompt_before_options: 'El SMI es la referencia, no el IPREM.',
    correct: {
      text: 'SMI mas una sexta parte de paga extra.',
      explanation: 'El tope minimo de CP equivale al SMI vigente incrementado en un sexto, sin ser inferior a 1.424,40 EUR en 2026.',
    },
    distractors: [
      { text: 'IPREM vigente mas una sexta parte.', trap_type: 'wrong_legal_object', explanation: 'El IPREM se usa en limites de prestaciones, no en cotizacion.', condition_if_correct: 'Si se preguntara por prestaciones economicas.' },
      { text: 'La base minima del grupo de cotizacion del trabajador.', trap_type: 'absolute_relative_confusion', explanation: 'Esa es la base minima de contingencias comunes, relativa al grupo.', condition_if_correct: 'Si se preguntara por contingencias comunes.' },
      { text: 'El 28,30 % aplicado al salario minimo.', trap_type: 'factual_misapplication', explanation: 'El 28,30 % es el tipo de contingencias comunes, no un tope.', condition_if_correct: 'Si se calculara la cuota por CC.' },
    ],
    legal_basis: 'Art. 2.2 Orden PJC/297/2026; art. 148 TRLGSS',
    rule_statement: 'El tope minimo de cotizacion por contingencias profesionales es el SMI vigente incrementado en un sexto.',
    corrective_rule: 'SMI + 1/6 = tope minimo CP; IPREM queda fuera de la cotizacion.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-27',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'El tipo de cotizacion por contingencias comunes en 2026 es:',
    prompt_before_options: 'Desglose empresa y trabajador.',
    correct: {
      text: '28,30 %: 23,60 % empresa y 4,70 % trabajador.',
      explanation: 'El art. 4.a de la Orden PJC/297/2026 fija el 28,30 % para contingencias comunes, con 23,60 % a cargo de la empresa y 4,70 % del trabajador.',
    },
    distractors: [
      { text: '25,90 %: 21,20 % empresa y 4,70 % trabajador.', trap_type: 'numeric_precision', explanation: 'Es el tipo efectivo de algunos grupos del régimen de autónomos.', condition_if_correct: 'Si se tratara del RETA.' },
      { text: '30,30 %: 25,60 % empresa y 4,70 % trabajador.', trap_type: 'numeric_substitution', explanation: 'Cuantía inexistente; la empresa aporta 23,60 %.', condition_if_correct: 'Si el desglose empresarial fuera otro.' },
      { text: '28,30 %: 4,70 % empresa y 23,60 % trabajador.', trap_type: 'conceptual_merger', explanation: 'Invierte el desglose: la mayor parte corresponde a la empresa.', condition_if_correct: 'Si se invirtiera la carga.' },
    ],
    legal_basis: 'Art. 4.a Orden PJC/297/2026',
    rule_statement: 'En 2026 el tipo por contingencias comunes es 28,30 %, del que 23,60 % es empresarial y 4,70 % del trabajador.',
    corrective_rule: '28,30 = 23,60 E + 4,70 T.',
    difficulty: 2,
    cognitive_operations: ['numeric_precision'],
    figure_status: 'BOE_VERIFIED',
  }),
  // ---------------------------------------------------------------------
  // 28-32. MEI, solidaridad y recaudacion conjunta (pool A/C)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-28',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'Sobre el Mecanismo de Equidad Intergeneracional (MEI) en 2026, es correcto afirmar:',
    prompt_before_options: 'Es una cotizacion finalista: no genera derechos de prestacion.',
    correct: {
      text: '0,90 % sobre BCxCC: 0,75 E y 0,15 T.',
      explanation: 'El MEI se aplica del 1 de enero de 2023 al 31 de diciembre de 2050; en 2026 es 0,90 % (0,75 empresa y 0,15 trabajador) sobre BCxCC y no es computable a efectos de prestaciones.',
    },
    distractors: [
      { text: '0,90 % sobre la base de contingencias profesionales.', trap_type: 'wrong_legal_object', explanation: 'Se aplica sobre la base de contingencias comunes.', condition_if_correct: 'Si se aplicara sobre la BCxCP.' },
      { text: '1,15 % sobre el exceso de base maxima.', trap_type: 'numeric_substitution', explanation: 'Es el primer tramo de la cotizacion adicional de solidaridad en 2026.', condition_if_correct: 'Si se preguntara por solidaridad.' },
      { text: '0,90 %, computable para la futura pension.', trap_type: 'factual_misapplication', explanation: 'Es finalista: no computa a efectos de prestaciones.', condition_if_correct: 'Si se tratara de cotizacion ordinaria.' },
    ],
    legal_basis: 'Art. 127 bis TRLGSS; DT 43a TRLGSS; art. 3.2 RDL 3/2026',
    rule_statement: 'El MEI (2023-2050) es una cotizacion finalista sobre BCxCC, de 0,90 % en 2026, no computable a efectos de prestaciones.',
    corrective_rule: 'MEI = caja única, no pension futura.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval', 'numeric_precision'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-29',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'La cotizacion adicional de solidaridad en 2026 grava el exceso sobre la base maxima. Su tipo para retribuciones que superan el 50 % de dicha base es:',
    prompt_before_options: 'Tres tramos progresivos: hasta 10 %, de 10 % a 50 % y mas de 50 %.',
    correct: {
      text: '1,46 %, con 1,22 % empresa y 0,24 % trabajador.',
      explanation: 'El art. 3.3.c del RDL 3/2026 fija el 1,46 % para el tramo superior al 50 % de increase sobre la base maxima, con desglose 1,22/0,24.',
    },
    distractors: [
      { text: '1,15 %, con 0,96 % empresa y 0,19 % trabajador.', trap_type: 'numeric_precision', explanation: 'Es el tipo del primer tramo (hasta 10 % de increase).', condition_if_correct: 'Si se preguntara por el primer tramo.' },
      { text: '1,25 %, con 1,04 % empresa y 0,21 % trabajador.', trap_type: 'numeric_substitution', explanation: 'Es el tipo del tramo intermedio (10 % a 50 %).', condition_if_correct: 'Si se preguntara por el tramo intermedio.' },
      { text: '0,90 %, con 0,75 % empresa y 0,15 % trabajador.', trap_type: 'conceptual_merger', explanation: 'Es el tipo del MEI, no de solidaridad.', condition_if_correct: 'Si se preguntara por el MEI.' },
    ],
    legal_basis: 'Art. 19 bis TRLGSS; DT 42a TRLGSS; art. 3.3 RDL 3/2026',
    rule_statement: 'En 2026 los tramos de solidaridad son 1,15 %, 1,25 % y 1,46 % segun el exceso sobre la base maxima.',
    corrective_rule: 'Tercer tramo = 1,46 % (1,22 E + 0,24 T).',
    difficulty: 4,
    cognitive_operations: ['numeric_precision'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-30',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'La cotizacion adicional de solidaridad se aplica:',
    prompt_before_options: 'No confunda el colectivo afectado con el MEI.',
    correct: {
      text: 'Solo cuenta ajena; autonomos excluidos.',
      explanation: 'Grava el exceso de retribuciones de los trabajadores por cuenta ajena sobre la base maxima; no se aplica a los autonomos.',
    },
    distractors: [
      { text: 'A todos los cotizantes, incluidos los autonomos.', trap_type: 'overbroad_statement', explanation: 'El art. 19 bis TRLGSS se refiere a retribuciones de trabajadores por cuenta ajena.', condition_if_correct: 'Si se tratara del MEI, comun a todos los regimenes.' },
      { text: 'Solo a los trabajadores autonomos.', trap_type: 'rule_exception_swap', explanation: 'Es al reves: los autonomos estan excluidos.', condition_if_correct: 'Si se invirtiera el colectivo.' },
      { text: 'Solo en los contratos de duracion determinada.', trap_type: 'hyper_narrow_statement', explanation: 'La indole del contrato no es el criterio; lo es el exceso de retribuciones.', condition_if_correct: 'Si se limitara por tipo de contrato.' },
    ],
    legal_basis: 'Art. 19 bis TRLGSS',
    rule_statement: 'La cotizacion adicional de solidaridad afecta solo a trabajadores por cuenta ajena y no computa a efectos de prestaciones.',
    corrective_rule: 'Solidaridad = cuenta ajena; autonomos excluidos.',
    difficulty: 3,
    cognitive_operations: ['exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-31',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'En la tarifa de primas para contingencias profesionales aplicable desde 2026, el personal que trabaja exclusivamente en oficina:',
    prompt_before_options: 'Existen dos cuadros: actividades y ocupaciones.',
    correct: {
      text: 'Se le aplica el cuadro 2, aunque la empresa sea ganadera.',
      explanation: 'El cuadro 2 de la tarifa de primas (ocupaciones) prevalece sobre el cuadro 1 de actividades: al personal exclusivo de oficina se le aplica aquel.',
    },
    distractors: [
      { text: 'Se le aplica el cuadro 1 de la actividad de la empresa.', trap_type: 'rule_exception_swap', explanation: 'Predomina el cuadro 2 para el personal exclusivo de oficina.', condition_if_correct: 'Si no existiera ocupacion singular.' },
      { text: 'No cotiza por contingencias profesionales.', trap_type: 'factual_misapplication', explanation: 'Sí cotiza, con el tipo del cuadro 2.', condition_if_correct: 'Si estuviera excluido.' },
      { text: 'Cotiza al tipo mas alto de toda la tarifa.', trap_type: 'overbroad_statement', explanation: 'El tipo mas alto se aplica a quienes no comunican el codigo CNAE-2025.', condition_if_correct: 'Si la empresa no hubiera comunicado el codigo.' },
    ],
    legal_basis: 'DA 61a TRLGSS (RDL 3/2026); tarifa de primas CNAE-2025',
    rule_statement: 'En la tarifa de primas, el cuadro 2 de ocupaciones predomina sobre el cuadro 1 de actividades para el personal exclusivo de oficina.',
    corrective_rule: 'Oficina = cuadro 2 aunque la empresa sea ganadera.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-32',
    cluster_id: 'cluster_tipos_cotizacion',
    stem: 'La cuota por desempleo de un contrato de duracion determinada en 2026, desglosada entre empresa y trabajador, es:',
    prompt_before_options: 'Compare con la contratacion indefinida (7,05 %).',
    correct: {
      text: '8,30 %: 6,70 % empresa y 1,60 % trabajador.',
      explanation: 'El tipo de desempleo para contratacion de duracion determinada es 8,30 %, con 6,70 % a cargo de la empresa y 1,60 % del trabajador.',
    },
    distractors: [
      { text: '7,05 %: 5,50 % empresa y 1,55 % trabajador.', trap_type: 'temporal_confusion', explanation: 'Es el tipo de la contratacion indefinida.', condition_if_correct: 'Si el contrato fuera indefinido.' },
      { text: '8,30 %: 5,50 % empresa y 2,80 % trabajador.', trap_type: 'numeric_substitution', explanation: 'El desglose correcto es 6,70/1,60.', condition_if_correct: 'Si se repartiera de otra forma.' },
      { text: '0,20 %: 0,20 % empresa.', trap_type: 'factual_misapplication', explanation: 'Es el tipo del FOGASA, no del desempleo.', condition_if_correct: 'Si se preguntara por FOGASA.' },
    ],
    legal_basis: 'Art. 33 Orden PJC/297/2026',
    rule_statement: 'En 2026, desempleo: 7,05 % en contratacion indefinida y 8,30 % en duracion determinada.',
    corrective_rule: 'Indefinido 5,50/1,55; temporal 6,70/1,60.',
    difficulty: 2,
    cognitive_operations: ['numeric_precision'],
    figure_status: 'BOE_VERIFIED',
  }),
  // ---------------------------------------------------------------------
  // 33-34. Beneficios en la cotizacion (pool B)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-33',
    cluster_id: 'cluster_beneficios_cotizacion',
    stem: 'De los tres beneficios en la cotizacion, los que salen de las partidas presupuestarias del SEPE son:',
    prompt_before_options: 'Unos salen de la casa y otros del saco del SEPE.',
    correct: {
      text: 'Las bonificaciones.',
      explanation: 'Reducciones y exenciones salen del patrimonio de la Seguridad Social; las bonificaciones se financian con cargo al presupuesto del SEPE.',
    },
    distractors: [
      { text: 'Las reducciones.', trap_type: 'conceptual_merger', explanation: 'Las reducciones salen del patrimonio de la Seguridad Social.', condition_if_correct: 'Si se financiaran por el SEPE.' },
      { text: 'Las exenciones de cuotas.', trap_type: 'wrong_competent_body', explanation: 'Las exenciones salen del patrimonio de la Seguridad Social.', condition_if_correct: 'Si se financiaran por el SEPE.' },
      { text: 'Todos los beneficios por igual.', trap_type: 'overbroad_statement', explanation: 'Hay dos fuentes de financiacion distintas.', condition_if_correct: 'Si existiera una sola bolsa.' },
    ],
    legal_basis: 'Art. 20 TRLGSS',
    rule_statement: 'Reducciones y exenciones se financian con cargo a la Seguridad Social; las bonificaciones, con cargo al SEPE.',
    corrective_rule: 'Dos primeros en casa; bonificaciones del SEPE.',
    difficulty: 2,
    cognitive_operations: ['institutional_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-34',
    cluster_id: 'cluster_beneficios_cotizacion',
    stem: 'Para ser beneficiario de una reduccion, exencion o bonificacion en la cotizacion NO es requisito indispensable:',
    prompt_before_options: 'Distinguir los requisitos de los colectivos.',
    correct: {
      text: 'Estar percibiendo prestacion por desempleo.',
      explanation: 'Los requisitos indispensables son mantenimiento del empleo, estar al corriente, cumplir en tiempo y forma las obligaciones de liquidacion, ingresar en plazo reglamentario y no estar inhabilitado para ayudas publicas.',
    },
    distractors: [
      { text: 'Mantener las obligaciones de empleo.', trap_type: 'true_but_irrelevant', explanation: 'Es requisito indispensable segun el art. 20 TRLGSS.', condition_if_correct: 'Si se preguntara por un requisito.' },
      { text: 'Estar al corriente con la Seguridad Social.', trap_type: 'partial_rule_accuracy', explanation: 'Es requisito indispensable.', condition_if_correct: 'Si se preguntara por un requisito.' },
      { text: 'No estar inhabilitado para subvenciones publicas.', trap_type: 'exception_ignored', explanation: 'Es requisito indispensable.', condition_if_correct: 'Si se preguntara por un requisito.' },
    ],
    legal_basis: 'Art. 20 TRLGSS',
    rule_statement: 'Los requisitos indispensables de los beneficios son mantenimiento del empleo, estar al corriente, cumplimiento en tiempo y forma, ingreso en plazo y no inhabilitacion para ayudas publicas.',
    corrective_rule: 'Empleo + corriente + plazo + liquidacion + no inhabilitado.',
    difficulty: 3,
    cognitive_operations: ['exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 35-38. Dinamica, liquidacion y supuestos (pool D/E)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-35',
    cluster_id: 'cluster_dinamica_obligacion',
    stem: 'La obligacion de cotizar se extingue, con carácter general:',
    prompt_before_options: 'El origen de la obligacion es el trabajo, no la comunicacion.',
    correct: {
      text: 'Con el cese comunicado en tiempo y forma.',
      explanation: 'La extincion se vincula al cese de la prestacion de trabajo o a la terminacion de la situacion determinante, comunicada en tiempo y forma, salvo prueba admitida en derecho.',
    },
    distractors: [
      { text: 'Con la mera solicitud de baja, aunque se siga trabajando.', trap_type: 'factual_misapplication', explanation: 'La mera solicitud no extingue la obligacion si continua la prestacion.', condition_if_correct: 'Si el cese fuera real.' },
      { text: 'Con el ultimo dia del mes natural del cese.', trap_type: 'temporal_confusion', explanation: 'El cierre del periodo de liquidacion no determina la extincion de la obligacion.', condition_if_correct: 'Si se tratara del periodo de liquidacion.' },
      { text: 'Solo con resolucion expresa de la Inspeccion de Trabajo.', trap_type: 'hyper_narrow_statement', explanation: 'La TGSS tambien puede conocer el cese por datos obrantes o por la comunicacion del interesado.', condition_if_correct: 'Si solo actuara la ITSS.' },
    ],
    legal_basis: 'Art. 144 TRLGSS; arts. 35 y 36 RIA',
    rule_statement: 'La obligacion de cotizar se extingue con el cese real comunicado en plazo; la mera comunicacion sin cese no produce el efecto.',
    corrective_rule: 'Manda el trabajo, no el papel.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-36',
    cluster_id: 'cluster_dinamica_obligacion',
    stem: 'Un trabajador que secunda una huelga se encuentra en alta especial. Respecto de su obligacion de cotizar:',
    prompt_before_options: 'Se suspende el contrato y, con el, la obligacion.',
    correct: {
      text: 'Queda suspendida la situacion de cotizacion.',
      explanation: 'En huelga y cierre patronal hay alta especial: al suspenderse el contrato y no percibirse salario, se suspende la obligacion de cotizar.',
    },
    distractors: [
      { text: 'Subsiste la obligacion de cotizar con cargo a la empresa.', trap_type: 'conceptual_merger', explanation: 'En alta especial no hay obligacion de cotizar durante la suspension.', condition_if_correct: 'Si estuviera en IT o de permiso.' },
      { text: 'Se extingue definitivamente la obligacion.', trap_type: 'rule_exception_swap', explanation: 'Es una suspension, no una extincion.', condition_if_correct: 'Si se produjera el cese del contrato.' },
      { text: 'Solo cotiza por contingencias profesionales.', trap_type: 'partial_rule_accuracy', explanation: 'No cotiza por ninguna contingencia en la suspension.', condition_if_correct: 'Si se tratara de jubilacion activa.' },
    ],
    legal_basis: 'Art. 6 y art. 144 TRLGSS; RDL 17/1977',
    rule_statement: 'En alta especial por huelga o cierre patronal se suspende la situacion de cotizacion.',
    corrective_rule: 'Quien secunda la huelga no cotiza; quien no la secunda, si.',
    difficulty: 3,
    cognitive_operations: ['exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-37',
    cluster_id: 'cluster_liquidacion_sistemas',
    stem: 'En el sistema de liquidacion directa (SLD), la presentacion de datos y el pago material tienen estos plazos:',
    prompt_before_options: 'No confunda cumplimiento de obligaciones con pago.',
    correct: {
      text: 'Penultimo natural: datos; ultimo: pago.',
      explanation: 'En el SLD el sujeto responsable facilita los datos hasta el penultimo dia natural del plazo reglamentario, y el pago se realiza hasta el ultimo dia natural.',
    },
    distractors: [
      { text: 'Ultimo dia natural para presentar y pagar.', trap_type: 'absolute_relative_confusion', explanation: 'Es la regla de la autoliquidacion, no del SLD.', condition_if_correct: 'Si se tratara de autoliquidacion.' },
      { text: 'Penultimo dia habil para presentar y ultimo dia habil para pagar.', trap_type: 'true_but_irrelevant', explanation: 'En el SLD se computan dias naturales, no habiles.', condition_if_correct: 'Si se tratara de la simplificada.' },
      { text: 'Ultimo dia habil del mismo mes para pagar.', trap_type: 'temporal_confusion', explanation: 'Es la regla del sistema de liquidacion simplificada.', condition_if_correct: 'Si se tratara de la simplificada.' },
    ],
    legal_basis: 'Art. 22 TRLGSS; Orden PJC/297/2026',
    rule_statement: 'En el SLD: datos hasta el penultimo dia natural y pago hasta el ultimo dia natural del plazo reglamentario.',
    corrective_rule: 'SLD: 29 presentar / 30 pagar en noviembre.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-38',
    cluster_id: 'cluster_liquidacion_sistemas',
    stem: 'En el sistema de liquidacion simplificada, si el trabajador NO comunica ninguna variacion de datos, la cuota a pagar:',
    prompt_before_options: 'El profesor lo compara con una tarifa plana de Internet.',
    correct: {
      text: 'Se repite la del mes anterior, salvo comunicacion de variaciones.',
      explanation: 'La TGSS determinara la liquidacion sin exigir solicitud ni aportacion de datos; si no se comunica nada, se parte de los datos del mes anterior.',
    },
    distractors: [
      { text: 'Se calcula con los datos que facilite la empresa cada mes.', trap_type: 'conceptual_merger', explanation: 'Eso es propio del SLD, no de la simplificada.', condition_if_correct: 'Si se tratara del SLD.' },
      { text: 'Se fija en cero hasta que se comunique una variacion.', trap_type: 'factual_misapplication', explanation: 'Se mantiene la cuota anterior, no se elimina.', condition_if_correct: 'Si no existiera obligacion de pago.' },
      { text: 'Se paga hasta el ultimo dia natural del plazo reglamentario.', trap_type: 'temporal_confusion', explanation: 'En la simplificada el plazo es el ultimo dia habil del mismo mes.', condition_if_correct: 'Si se aplicara el SLD.' },
    ],
    legal_basis: 'Art. 22 TRLGSS',
    rule_statement: 'En la liquidacion simplificada no se exige solicitud de datos; sin variaciones, se repite la cuota del mes anterior y se paga hasta el ultimo dia habil.',
    corrective_rule: 'Tarifa plana: igual cuota si no hay cambios.',
    difficulty: 3,
    cognitive_operations: ['application'],
  }),
  // ---------------------------------------------------------------------
  // 39-48. Test de clase del tema 3, resuelto en la sesion (pool B1/B3)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-39',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'Sobre la situacion de alta, la afirmacion mas correcta es:',
    prompt_before_options: 'Busque la consecuencia jurídica del incumplimiento.',
    correct: {
      text: 'Su incumplimiento constituye una infraccion administrativa.',
      explanation: 'La no solicitud del alta en plazo constituye infraccion administrativa, sin perjuicio de que la obligacion de cotizar nazca con la prestacion de servicios.',
    },
    distractors: [
      { text: 'Solo puede realizarse a instancia de parte.', trap_type: 'overbroad_statement', explanation: 'Tambien cabe actuacion de oficio de la ITSS y la TGSS.', condition_if_correct: 'Si no existiera la via de oficio.' },
      { text: 'La no solicitud impide el nacimiento de la cotizacion.', trap_type: 'exception_ignored', explanation: 'Existe el alta de pleno derecho o presunta, que genera derechos económicos.', condition_if_correct: 'Si no existiera la presuncion de alta.' },
      { text: 'Se solicita en la provincia del domicilio habitual del trabajador por cuenta ajena.', trap_type: 'factual_misapplication', explanation: 'El domicilio habitual opera para el trabajador por cuenta propia y en defecto del establecimiento.', condition_if_correct: 'Si se tratara de un autonomo.' },
    ],
    legal_basis: 'Arts. 22 y 23 LISOS; art. 32 RIA; art. 166 TRLGSS',
    rule_statement: 'El incumplimiento de la obligacion de solicitar el alta constituye infraccion administrativa; la obligacion de cotizar nace con el trabajo.',
    corrective_rule: 'Infraccion si, pero la cotizacion nace igual.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-40',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'En cuanto al lugar y plazo de solicitud del alta, la opcion correcta es:',
    prompt_before_options: 'El alta se solicita siempre con caracter previo.',
    correct: {
      text: 'Cuenta propia: establecimiento o domicilio, con caracter previo.',
      explanation: 'Los trabajadores por cuenta propia solicitan el alta en la provincia del establecimiento y, en su defecto, la del domicilio, con caracter previo al inicio de la actividad.',
    },
    distractors: [
      { text: 'Asimilados a cuenta ajena: provincia de su residencia, con caracter posterior.', trap_type: 'temporal_confusion', explanation: 'El alta es previa, nunca posterior a la prestacion.', condition_if_correct: 'Si se admitiera la alta posterior.' },
      { text: 'Cuenta ajena: provincia del domicilio social, con simultaneidad al inicio.', trap_type: 'factual_misapplication', explanation: 'La solicitud debe ser previa; ademas el criterio es el centro de trabajo/domicilio de la empresa, no el domicilio social.', condition_if_correct: 'Si la alta pudiera presentarse el mismo dia.' },
      { text: 'Todas las respuestas son correctas.', trap_type: 'overbroad_statement', explanation: 'A y B son incorrectas, luego D no puede serlo.', condition_if_correct: 'Si A y B fueran correctas.' },
    ],
    legal_basis: 'Art. 32.2 RIA',
    rule_statement: 'El alta se solicita con caracter previo; para cuenta propia rige la provincia del establecimiento y, en su defecto, la del domicilio.',
    corrective_rule: 'Excepcion: agrarios por cuenta ajena, alta hasta las 12 horas del dia de inicio.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-41',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'Las solicitudes de alta de los sujetos obligados deben presentarse:',
    prompt_before_options: 'La cifra necesita el apellido completo: naturales o habiles.',
    correct: {
      text: 'Previo, con tope de 60 dias naturales de antelacion.',
      explanation: 'El art. 32.3.1 RIA exige alta previa, sin que pueda presentarse antes de los 60 dias naturales anteriores al inicio previsto.',
    },
    distractors: [
      { text: 'Con caracter previo, con tope de 60 dias habiles anteriores.', trap_type: 'temporal_confusion', explanation: 'Se computan dias naturales, no habiles.', condition_if_correct: 'Si el plazo fuera en dias habiles.' },
      { text: 'Con caracter previo, con tope de 45 dias naturales anteriores.', trap_type: 'numeric_precision', explanation: 'La cifra correcta es 60 dias naturales.', condition_if_correct: 'Si la ventana fuera de 45 dias.' },
      { text: 'Con caracter previo, con tope de tres meses anteriores.', trap_type: 'numeric_substitution', explanation: 'Tres meses no es el plazo del reglamento.', condition_if_correct: 'Si se ampliara la antelacion.' },
    ],
    legal_basis: 'Art. 32.3.1 RIA',
    rule_statement: 'El alta se presenta con caracter previo al inicio, con un tope de 60 dias naturales de antelacion.',
    corrective_rule: '60 dias naturales, apellido completo.',
    difficulty: 2,
    cognitive_operations: ['numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-42',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'El plazo para comunicar la baja a la administracion competente es:',
    prompt_before_options: 'Recuerde la modificacion normativa del ultimo verano.',
    correct: {
      text: 'Seis dias naturales desde el cese, en la TGSS del alta.',
      explanation: 'Tras el RD 643/2026, el art. 32.3.2 RIA fija seis dias naturales siguientes al cese para bajas y variaciones de datos de los trabajadores.',
    },
    distractors: [
      { text: 'Cinco dias primeros del mes siguiente, en modelos oficiales al INSS.', trap_type: 'wrong_competent_body', explanation: 'El INSS no es la administracion competente para la baja; ademas el plazo no es ese.', condition_if_correct: 'Si se comunicara al INSS.' },
      { text: 'Tres dias naturales siguientes, a cualquier administracion de la TGSS.', trap_type: 'temporal_confusion', explanation: 'Es el plazo anterior a la reforma; ademas debe dirigirse a la administracion donde se dio de alta.', condition_if_correct: 'Si se aplicara la normativa anterior.' },
      { text: 'Tres dias siguientes, a la administracion de la Seguridad Social competente.', trap_type: 'numeric_substitution', explanation: 'La cifra actual es seis dias naturales.', condition_if_correct: 'Si el plazo no se hubiera ampliado.' },
    ],
    legal_basis: 'Art. 32.3.2 RIA, modificado por RD 643/2026',
    rule_statement: 'Bajas y variaciones de datos de trabajadores: seis dias naturales siguientes al cese, ante la TGSS donde se dio de alta.',
    corrective_rule: 'De 3 a 6 dias naturales desde el 1 de agosto de 2026.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'institutional_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-43',
    cluster_id: 'cluster_efectos_altas_bajas',
    confusion_pair_id: 'pair_efectos_comunicacion_vs_inicio',
    stem: 'Federica inicia su relacion laboral el 5 de junio y su solicitud de alta se formaliza el 5 de mayo. Los efectos del alta son:',
    prompt_before_options: 'No confunda la fecha de la comunicacion con la de efectos.',
    correct: {
      text: 'Efectos desde el inicio de la relacion laboral.',
      explanation: 'Al presentarse en tiempo y forma, el alta surte efectos desde el dia en que se inicia la actividad, no desde la fecha de la solicitud.',
    },
    distractors: [
      { text: 'El 5 de mayo, fecha de la solicitud.', trap_type: 'factual_misapplication', explanation: 'Es la fecha de comunicacion; los efectos se retrotraen al inicio.', condition_if_correct: 'Si el alta se presentara fuera de plazo.' },
      { text: 'El 1 de junio, primer dia del mes de inicio.', trap_type: 'numeric_substitution', explanation: 'No existe esa regla general para el alta en plazo.', condition_if_correct: 'Si se aplicara la regla de funcionarios.' },
      { text: 'El 5 de julio, un mes despues de la solicitud.', trap_type: 'temporal_confusion', explanation: 'No hay plazo de espera de un mes.', condition_if_correct: 'Si la norma lo estableciera.' },
    ],
    legal_basis: 'Art. 35.1.1 RIA',
    rule_statement: 'Las altas solicitadas con caracter previo surten efectos desde el dia en que se inicia la actividad.',
    corrective_rule: 'En plazo = efectos desde el inicio del trabajo.',
    difficulty: 3,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-44',
    cluster_id: 'cluster_efectos_altas_bajas',
    confusion_pair_id: 'pair_efectos_comunicacion_vs_inicio',
    stem: 'Eufrasio inicia su relacion laboral el 10 de noviembre y solicita el alta el 11 de diciembre. En principio, los efectos del alta son:',
    prompt_before_options: 'Distinga este caso del de Federica: aqui hay alta fuera de plazo.',
    correct: {
      text: 'Efectos desde la fecha de la solicitud.',
      explanation: 'Las altas presentadas fuera de plazo surten efectos desde el dia de la solicitud, sin perjuicio de la actuacion inspectora y de la sancion que corresponda.',
    },
    distractors: [
      { text: 'El 10 de noviembre, inicio de la relacion laboral.', trap_type: 'rule_exception_swap', explanation: 'Aplica la regla del alta en plazo a un alta tardia.', condition_if_correct: 'Si la solicitud se hubiera presentado en tiempo.' },
      { text: 'El 1 de noviembre, primer dia del mes de inicio.', trap_type: 'numeric_substitution', explanation: 'No existe regla general de efectos al primer dia del mes para el alta fuera de plazo.', condition_if_correct: 'Si se aplicara la regla de funcionarios.' },
      { text: 'El 1 de diciembre, primer dia del mes de la solicitud.', trap_type: 'temporal_confusion', explanation: 'Los efectos se fijan en el dia de la solicitud.', condition_if_correct: 'Si se aplicara la regla de funcionarios.' },
    ],
    legal_basis: 'Art. 35.1.1 RIA',
    rule_statement: 'Las altas fuera de plazo surten efectos desde el dia en que se formula la solicitud, salvo ingreso en plazo de cuotas en autoliquidacion.',
    corrective_rule: 'Fuera de plazo = efectos desde la instancia.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-45',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'Una actuacion inspectora de 9 de diciembre se promueve por una denuncia con entrada el 20 de noviembre. Los efectos del alta de oficio se fijan, en principio:',
    prompt_before_options: 'Vaya al origen de la actuacion inspectora.',
    correct: {
      text: 'Efectos desde la fecha de entrada de la denuncia.',
      explanation: 'En las altas de oficio promovidas por denuncia, queja o peticion expresa, los efectos se retrotraen a la fecha en que tuvieron entrada.',
    },
    distractors: [
      { text: 'El 9 de diciembre, fecha de la personacion inspectora.', trap_type: 'factual_misapplication', explanation: 'Es la regla general, pero se desplaza por la denuncia previa.', condition_if_correct: 'Si no existiera denuncia, queja o peticion previa.' },
      { text: 'El 10 de noviembre, inicio de la relacion.', trap_type: 'temporal_confusion', explanation: 'No es la fecha de la actuacion ni de su origen.', condition_if_correct: 'Si se tratara de un alta en plazo.' },
      { text: 'El 1 de diciembre, primer dia del mes de la actuacion.', trap_type: 'numeric_substitution', explanation: 'No hay regla de primer dia del mes en el alta de oficio.', condition_if_correct: 'Si se aplicara la regla de funcionarios.' },
    ],
    legal_basis: 'Art. 35.1.2 RIA',
    rule_statement: 'En el alta de oficio por denuncia, queja o peticion expresa, los efectos se retrotraen a la fecha de entrada de estas.',
    corrective_rule: 'Siempre con el conocimiento de origen.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-46',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'Carmen cesa el 5 de septiembre y formaliza su baja el 7 del mismo mes. La fecha de efectos de la baja es:',
    prompt_before_options: 'Compruebe primero si la comunicacion se presento en plazo.',
    correct: {
      text: 'Efectos desde el cese en la prestacion de trabajo.',
      explanation: 'La baja comunicada dentro de plazo (hasta el 11 de septiembre) surte efectos desde el cese en la prestacion de trabajo.',
    },
    distractors: [
      { text: 'El 7 de septiembre, fecha de la comunicacion.', trap_type: 'factual_misapplication', explanation: 'Es la fecha de formalizacion; en plazo, los efectos son los del cese.', condition_if_correct: 'Si la baja se presentara fuera de plazo.' },
      { text: 'El 8 de septiembre, dia siguiente a la comunicacion.', trap_type: 'numeric_substitution', explanation: 'No responde a ninguna regla de efectos.', condition_if_correct: 'Si la norma aplicara el dia siguiente.' },
      { text: 'El 30 de septiembre, ultimo dia del mes.', trap_type: 'temporal_confusion', explanation: 'Confunde los efectos de la baja con el cierre del periodo de liquidacion.', condition_if_correct: 'Si se tratara del periodo de liquidacion.' },
    ],
    legal_basis: 'Art. 35.2.1 RIA; art. 36 RIA',
    rule_statement: 'La baja comunicada en tiempo y forma extingue la obligacion de cotizar desde la fecha del cese en el trabajo.',
    corrective_rule: 'En plazo = efectos desde el cese.',
    difficulty: 3,
    cognitive_operations: ['application', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-47',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'El empleador comunica la baja de Benito el 8 de marzo, aunque este sigue trabajando hasta el 28. La inspeccion se persona el 4 de abril y el trabajador prueba que el cese real fue el 28 de marzo. Los efectos son:',
    prompt_before_options: 'La prueba admitida en derecho prevalece.',
    correct: {
      text: 'Efectos del cese real acreditado.',
      explanation: 'Los interesados pueden probar por cualquier medio admitido en derecho que el cese se produjo en otra fecha; esa fecha prevalece sobre la comunicacion y la actuacion inspectora.',
    },
    distractors: [
      { text: 'El 8 de marzo, fecha de la comunicacion.', trap_type: 'factual_misapplication', explanation: 'La baja se comunico mientras se seguia trabajando: no hay cese real.', condition_if_correct: 'Si el cese real coincidiera con la comunicacion.' },
      { text: 'El 4 de abril, fecha de la personacion inspectora.', trap_type: 'rule_exception_swap', explanation: 'La fecha de la actuacion inspectora cede ante la prueba del cese real.', condition_if_correct: 'Si no hubiera prueba en contrario.' },
      { text: 'El 21 de marzo, fecha intermedia sin apoyo en el enunciado.', trap_type: 'numeric_substitution', explanation: 'No responde a ninguna fecha juridicamente relevante del supuesto.', condition_if_correct: 'Si se acreditara esa fecha.' },
    ],
    legal_basis: 'Arts. 35.2.4 y 36 RIA',
    rule_statement: 'La prueba admitida en derecho del cese real prevalece sobre la fecha de comunicacion de la baja y sobre la actuacion inspectora.',
    corrective_rule: 'Manda la prueba del cese real.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-48',
    cluster_id: 'cluster_efectos_altas_bajas',
    stem: 'Los requisitos formales para formalizar el alta comprenden, entre otros:',
    prompt_before_options: 'El articulo 30 del reglamento de afiliacion enumera requisitos acumulativos.',
    correct: {
      text: 'Firma de ambos, codigo de convenio y rendimientos del autonomo.',
      explanation: 'El art. 30 RIA exige la firma de ambos en el alta por cuenta ajena, el codigo de convenio coincidente con el de la cuenta de cotizacion y, para el autonomo, la declaracion de rendimientos netos previstos.',
    },
    distractors: [
      { text: 'Solo la firma del empresario, sin intervencion del trabajador.', trap_type: 'hyper_narrow_statement', explanation: 'El alta por cuenta ajena debe ir firmada en todo caso por el trabajador.', condition_if_correct: 'Si se tratara del alta de autonomos.' },
      { text: 'El codigo de convenio, sin relacion con la cuenta de cotizacion.', trap_type: 'partial_rule_accuracy', explanation: 'Debe coincidir con el correspondiente al codigo de cuenta de cotizacion.', condition_if_correct: 'Si no existiera obligacion de coincidencia.' },
      { text: 'La declaracion de rendimientos solo para los trabajadores por cuenta ajena.', trap_type: 'rule_exception_swap', explanation: 'La declaracion de rendimientos netos previstos corresponde al alta del trabajador autonomo.', condition_if_correct: 'Si se tratara de cuenta ajena.' },
    ],
    legal_basis: 'Art. 30 RIA (RD 84/1996)',
    rule_statement: 'El art. 30 RIA exige cumulativamente firma empresarial y del trabajador, codigo de convenio acorde con la cuenta de cotizacion y declaracion de rendimientos previstos del autonomo.',
    corrective_rule: 'Todas las respuestas son correctas en el test del profesor.',
    difficulty: 4,
    cognitive_operations: ['generative_retrieval', 'exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 49-52. Derivacion de responsabilidad (clase 2026-12-14, anticipa Tema 5)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-49',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'En via de apremio, una deuda de cotizacion no ingresada en plazo se exige ya incrementada. Que componentes integran esa deuda total?',
    prompt_before_options: 'La deuda lleva aparejados cuatro conceptos en la via ejecutiva.',
    correct: {
      text: 'Principal, recargo, intereses y costas de la ejecucion.',
      explanation: 'El principal es la cuota debida; se suman el recargo por el impago, los intereses devengados y las costas generadas en la ejecucion, cargadas al deudor apremiado.',
    },
    distractors: [
      { text: 'Solo el principal y los intereses de demora devengados.', trap_type: 'hyper_narrow_statement', explanation: 'Omite el recargo por ingresar fuera de plazo y las costas de la via ejecutiva.', condition_if_correct: 'Si la deuda no llevara recargo ni ejecucion.' },
      { text: 'Principal y un recargo fijo del 35 % en todo caso.', trap_type: 'absolute_relative_confusion', explanation: 'El porcentaje del recargo varia segun el cumplimiento de las obligaciones de liquidacion y el momento del abono; ademas faltan intereses y costas.', condition_if_correct: 'Si el recargo fuera unico y siempre del 35 %.' },
      { text: 'Principal, recargo e intereses, pero nunca costas.', trap_type: 'exception_ignored', explanation: 'Las costas producidas para el cobro se repercuten al apremiado; no las soporta la entidad recaudadora.', condition_if_correct: 'Si el cobro no generara gastos de ejecucion.' },
    ],
    legal_basis: 'Arts. 10, 13.3 y 15.3 RGRSS (RD 1415/2004)',
    rule_statement: 'La deuda en via ejecutiva integra principal, recargos (10/20 % si se cumplieron las obligaciones de liquidacion en plazo; 20/35 % si no, art. 10 RGRSS), intereses y costas; en la subsidiaria solo se exige el principal (art. 14.2 RGRSS).',
    corrective_rule: 'Deuda total = principal + recargo + intereses + costas.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval', 'institutional_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-50',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'Cafe SL debe 100.000 EUR y la deuda se deriva solidariamente a sus dos administradores, Paco y Antonia. Si Paco paga 80.000 EUR, que puede seguir exigiendo la TGSS a Antonia?',
    prompt_before_options: 'Una sola bolsa de deuda para todos los responsables solidarios.',
    correct: {
      text: '20.000 EUR: lo pagado descuenta la bolsa unica.',
      explanation: 'La reclamacion puede dirigirse contra cualquiera de los responsables solidarios, pero lo recaudado de uno descuenta el mismo credito: no se cobra dos veces la misma deuda.',
    },
    distractors: [
      { text: '100.000 EUR integros, la totalidad a cada responsable.', trap_type: 'conceptual_merger', explanation: 'Seria doble cobro del mismo pendiente: el procedimiento contra un solidario no impide seguir contra otro solo hasta la total extincion del credito.', condition_if_correct: 'Si cada responsable debiera una deuda distinta e independiente.' },
      { text: '50.000 EUR por cabeza, menos los 80.000 pagados por Paco.', trap_type: 'numeric_substitution', explanation: 'La participacion interna entre administradores es irrelevante frente a la TGSS; no se reparte por mitades.', condition_if_correct: 'Si la derivacion se repartiera segun participaciones.' },
      { text: 'Nada ya: responde solo el primero reclamado.', trap_type: 'exception_ignored', explanation: 'Puede dirigirse la reclamacion contra todos o contra cualquiera de los responsables solidarios hasta extinguir el credito.', condition_if_correct: 'Si solo existiera un responsable solidario.' },
    ],
    legal_basis: 'Art. 13.1 y 13.3 RGRSS (RD 1415/2004)',
    rule_statement: 'En la responsabilidad solidaria la reclamacion de deuda por derivacion comprende principal, recargos, intereses devengados y costas, y puede dirigirse contra todos o cualquiera de los responsables, sin duplicar el cobro.',
    corrective_rule: 'Solidaria: total a cualquiera, bolsa unica.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-51',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'Una deuda liquida, vencida y exigible sigue impagada y se constata la insolvencia del deudor principal. Contra el avalista en responsabilidad subsidiaria solo cabe exigir:',
    prompt_before_options: 'Primero el deudor principal; despues, si es insolvente, la garantia.',
    correct: {
      text: 'El principal, sin recargos, intereses ni costas.',
      explanation: 'Constada la insolvencia, la reclamacion frente al responsable subsidiario excluye expresamente recargos, intereses y costas.',
    },
    distractors: [
      { text: 'La totalidad: principal, recargo, intereses y costas.', trap_type: 'rule_exception_swap', explanation: 'Esa es la consecuencia de la responsabilidad solidaria y de la mortis causa, no de la subsidiaria.', condition_if_correct: 'Si se tratara de un responsable solidario.' },
      { text: 'El principal mas los intereses devengados hasta hoy.', trap_type: 'partial_rule_accuracy', explanation: 'La subsidiaria excluye tambien los intereses: solo responde del principal exigible al deudor principal.', condition_if_correct: 'Si los intereses estuvieran incluidos en la derivacion.' },
      { text: 'Las sanciones pecuniarias derivadas del impago.', trap_type: 'wrong_legal_object', explanation: 'Por derivacion no pueden exigirse sanciones pecuniarias ni, salvo declaracion de la gestora, recargos sobre prestaciones por falta de medidas de seguridad.', condition_if_correct: 'Si se impusieran directamente al avalista.' },
    ],
    legal_basis: 'Arts. 14.1 a 14.3 y 12.4 RGRSS (RD 1415/2004)',
    rule_statement: 'La responsabilidad subsidiaria exige insolvencia constatada del deudor principal (insuficiencia de bienes, declaracion en otro procedimiento o concurso en fase de liquidacion) y alcanza solo al principal.',
    corrective_rule: 'Subsidiaria: insolvencia previa y solo principal.',
    difficulty: 4,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-52',
    cluster_id: 'cluster_cotizacion_sujetos_caja',
    stem: 'Fallece el deudor y sus hijos usan y disfrutan los pisos y cuentas de la herencia sin haberla aceptado ante notario. A efectos de la deuda de Seguridad Social:',
    prompt_before_options: 'La herencia como bolsa: lo bueno y lo malo se aceptan juntos.',
    correct: {
      text: 'Hay aceptacion tacita: responden con herencia y patrimonio.',
      explanation: 'Desde la aceptacion expresa o tacita, los herederos responden solidariamente con los bienes de la herencia y con su propio patrimonio, salvo aceptacion a beneficio de inventario.',
    },
    distractors: [
      { text: 'No responden hasta firmar la aceptacion expresa notarial.', trap_type: 'temporal_confusion', explanation: 'El uso y disfrute de los bienes revela aceptacion tacita; no hace falta escritura para que nazca la responsabilidad.', condition_if_correct: 'Si aun no hubieran usado bien hereditario alguno.' },
      { text: 'Responden solo con su patrimonio, nunca con la herencia.', trap_type: 'factual_misapplication', explanation: 'Es al reves: responden con los bienes de la herencia y, ademas, con su propio patrimonio.', condition_if_correct: 'Si la herencia estuviera ya liquidada y repartida.' },
      { text: 'Con beneficio de inventario tambien responden con lo suyo.', trap_type: 'rule_exception_swap', explanation: 'Aceptando a beneficio de inventario solo responden con los bienes de la herencia que les hayan sido adjudicados.', condition_if_correct: 'Si hubieran aceptado pura y simplemente.' },
    ],
    legal_basis: 'Arts. 15.1 y 15.3 RGRSS (RD 1415/2004)',
    rule_statement: 'Los sucesores mortis causa responden solidariamente, desde la aceptacion expresa o tacita, con los bienes de la herencia y su patrimonio propio por el total (principal, recargos, intereses y costas), salvo beneficio de inventario, con el que solo responden con los bienes adjudicados.',
    corrective_rule: 'Tacita tambien obliga; beneficio = solo caudal hereditario.',
    difficulty: 4,
    cognitive_operations: ['application', 'exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 53-55. Liquidacion y dinamica (huecos del deck ya impartidos, recap 14-12)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-53',
    cluster_id: 'cluster_liquidacion_sistemas',
    stem: 'En una liquidacion complementaria, la empresa calcula por medios electronicos e ingresa hasta el ultimo dia natural del plazo reglamentario, con posible comprobacion de oficio. Ese sistema es:',
    prompt_before_options: 'Quien calcula distingue el sistema: el obligado, no la TGSS.',
    correct: {
      text: 'La autoliquidacion del obligado al ingreso.',
      explanation: 'En la autoliquidacion el sujeto responsable determina e ingresa la cuota a traves de medios electronicos hasta el ultimo dia natural del plazo reglamentario.',
    },
    distractors: [
      { text: 'La liquidacion directa calculada por la TGSS.', trap_type: 'rule_exception_swap', explanation: 'En el SLD es la TGSS quien, con los datos del obligado, determina la cotizacion y emite el documento de pago.', condition_if_correct: 'Si la TGSS calculara directamente la cuota.' },
      { text: 'La liquidacion simplificada de los autonomos.', trap_type: 'factual_misapplication', explanation: 'La simplificada no exige solicitud ni datos del obligado y se paga hasta el ultimo dia habil del mes.', condition_if_correct: 'Si no se exigiera comunicacion alguna de datos.' },
      { text: 'Un sistema solo para empresarios individuales.', trap_type: 'hyper_narrow_statement', explanation: 'No es un sistema subjetivo: es uno de los tres sistemas generales de liquidacion del art. 22 TRLGSS.', condition_if_correct: 'Si estuviera reservado a un colectivo concreto.' },
    ],
    legal_basis: 'Art. 22.1.a TRLGSS',
    rule_statement: 'Los sistemas de liquidacion son autoliquidacion por el sujeto responsable (hasta el ultimo dia natural del plazo reglamentario, con comprobacion de oficio), liquidacion directa por la TGSS y liquidacion simplificada.',
    corrective_rule: 'Calcula el obligado y paga el ultimo dia natural.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-54',
    cluster_id: 'cluster_dinamica_obligacion',
    stem: 'Un trabajador esta en periodo de prueba desde el primer dia y la empresa aun no ha presentado su alta. La obligacion de cotizar:',
    prompt_before_options: 'El origen de la obligacion es el trabajo, no el papel.',
    correct: {
      text: 'Ya nacio con el inicio del trabajo, prueba incluida.',
      explanation: 'La obligacion de cotizar nace con el inicio de la prestacion del trabajo, incluido el periodo de prueba, aunque el empresario aun no haya tramitado el alta.',
    },
    distractors: [
      { text: 'Nace el dia en que se firma el alta en la TGSS.', trap_type: 'wrong_start_date', explanation: 'La fecha de comunicacion no desplaza el nacimiento: ese dia ya se esta trabajando.', condition_if_correct: 'Si el alta se hubiera presentado antes de empezar.' },
      { text: 'Nace al superar el periodo de prueba sin incidencias.', trap_type: 'temporal_confusion', explanation: 'El periodo de prueba esta expresamente incluido en el nacimiento de la obligacion.', condition_if_correct: 'Si la prueba tuviera efectos solo internos.' },
      { text: 'No nace porque la empresa incumple todavia el alta.', trap_type: 'exception_ignored', explanation: 'El incumplimiento empresarial no frena la obligacion; ademas, la mera solicitud de afiliacion o alta surte el mismo efecto.', condition_if_correct: 'Si el trabajador hubiera rechazado la incorporacion.' },
    ],
    legal_basis: 'Art. 144.1 TRLGSS',
    rule_statement: 'La obligacion de cotizar nace con el inicio de la prestacion del trabajo, incluido el periodo de prueba; la mera solicitud de afiliacion o alta surte identico efecto.',
    corrective_rule: 'Trabajo desde el dia 1 = cotizacion desde el dia 1.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-55',
    cluster_id: 'cluster_dinamica_obligacion',
    stem: 'Un trabajador en alta es llamado a cumplir un deber de caracter publico sin que ello de lugar a excedencia en el trabajo. Su obligacion de cotizar:',
    prompt_before_options: 'No toda ausencia suspende la obligacion: mire el art. 144.',
    correct: {
      text: 'Subsiste mientras no haya excedencia.',
      explanation: 'La obligacion subsiste para quienes cumplen deberes de caracter publico o desempenan cargos de representacion sindical, siempre que ello no de lugar a excedencia.',
    },
    distractors: [
      { text: 'Se suspende como ocurre en la huelga y el cierre patronal.', trap_type: 'rule_exception_swap', explanation: 'La suspension es propia de la huelga y el cierre patronal, no del cumplimiento de deberes publicos.', condition_if_correct: 'Si el trabajador secundara una huelga.' },
      { text: 'Se extingue con la primera baja comunicada en regla.', trap_type: 'factual_misapplication', explanation: 'La baja en regla extingue la obligacion, pero aqui no hay cese: hay una situacion que la mantiene.', condition_if_correct: 'Si cesara definitivamente en el trabajo.' },
      { text: 'Subsiste solo si la TGSS lo requiere expresamente.', trap_type: 'wrong_competent_body', explanation: 'La subsistencia la establece directamente el art. 144 TRLGSS, sin requerimiento previo de la TGSS.', condition_if_correct: 'Si la norma exigiera resolucion previa.' },
    ],
    legal_basis: 'Art. 144.2 y 144.4 TRLGSS',
    rule_statement: 'La obligacion subsiste en deberes publicos y cargos sindicales sin excedencia (144.2) y continua en incapacidad temporal, nacimiento y cuidado, riesgos del embarazo y la lactancia y demas situaciones del art. 166 (144.4).',
    corrective_rule: 'Deber publico sin excedencia: se sigue cotizando.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
  }),
  // ---------------------------------------------------------------------
  // 56-60. Pluriempleo, tiempo parcial, formativos y practicas
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-56',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Una persona trabaja en dos empresas del Regimen General: una le paga 4.000 EUR y otra 2.000 EUR al mes. El tope maximo mensual para 2026 es 5.101,20 EUR. Si se pide el prorrateo, la TGSS:',
    prompt_before_options: 'El tope es unico por persona, aunque haya dos pagadoras.',
    correct: {
      text: 'Reparte ese tope segun el peso de cada paga.',
      explanation: 'En pluriempleo el tope maximo se distribuye entre todas las empresas en proporcion a la remuneracion abonada por cada una de ellas.',
    },
    distractors: [
      { text: 'Asigna el tope integro a la empresa que mas paga.', trap_type: 'overbroad_statement', explanation: 'Cada empresa cotiza con el limite de la fraccion del tope que se le asigne, no con el tope entero.', condition_if_correct: 'Si una empresa absorbiera todo el tope.' },
      { text: 'Exige a cada empresa cotizar hasta el tope completo.', trap_type: 'conceptual_merger', explanation: 'Aplicaria dos veces el mismo tope por persona: el tope maximo es unico y se reparte entre las pagadoras.', condition_if_correct: 'Si cada empleo tuviera su propio tope independiente.' },
      { text: 'Aplica el prorrateo de oficio siempre, sin peticion de nadie.', trap_type: 'absolute_relative_confusion', explanation: 'El prorrateo se lleva a cabo a peticion de las empresas o de la persona trabajadora afectada, con efectos desde el mes en que se acredite la situacion.', condition_if_correct: 'Si la distribucion fuera automatica en todos los casos.' },
    ],
    legal_basis: 'Art. 10 Orden PJC/297/2026; art. 148.2 TRLGSS',
    rule_statement: 'En pluriempleo, tope maximo, base minima y tope minimo se distribuyen entre las empresas en proporcion a la remuneracion de cada una (ej.: 66,66 % de 5.101,20 EUR = 3.400,97 EUR y resto 1.700,23 EUR), a peticion de empresa o trabajador.',
    corrective_rule: 'Dos pagadoras, un tope: regla de tres proporcional.',
    difficulty: 3,
    cognitive_operations: ['application', 'numeric_precision'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-57',
    cluster_id: 'cluster_cotizacion_supuestos',
    confusion_pair_id: 'pair_cc_vs_cp',
    stem: 'Una trabajadora a tiempo parcial percibe 200 EUR por horas complementarias pactadas y 80 EUR por horas extraordinarias motivadas por fuerza mayor. Respecto de las complementarias:',
    prompt_before_options: 'Manana verde no es pera: complementaria no es extraordinaria.',
    correct: {
      text: 'Suman a BCxCC y a BCxCP, como un complemento mas.',
      explanation: 'Las horas complementarias computan en la base por contingencias comunes y tambien en la de profesionales, como cualquier otro complemento retributivo.',
    },
    distractors: [
      { text: 'Suman solo a BCxCP, con su cotizacion adicional.', trap_type: 'rule_exception_swap', explanation: 'Ese es el tratamiento de las horas extraordinarias, no de las complementarias pactadas en el contrato a tiempo parcial.', condition_if_correct: 'Si fueran horas extraordinarias de fuerza mayor.' },
      { text: 'No computan: son horas fuera del contrato parcial.', trap_type: 'exception_ignored', explanation: 'La base a tiempo parcial incluye lo percibido por las horas complementarias, ademas de las ordinarias.', condition_if_correct: 'Si no existiera pacto de horas complementarias.' },
      { text: 'Computan solo en la base reguladora del desempleo.', trap_type: 'wrong_legal_object', explanation: 'En cotizacion, con ojos de TGSS, se habla de base de cotizacion por CC y por CP; la base reguladora es concepto de prestaciones.', condition_if_correct: 'Si se preguntara por el calculo de la prestacion.' },
    ],
    legal_basis: 'Art. 38.2 y 38.3 Orden PJC/297/2026',
    rule_statement: 'En tiempo parcial la base por CC incluye horas ordinarias y complementarias; a la base por CP se anaden ademas las extraordinarias de fuerza mayor, con su cotizacion adicional del art. 5 de la Orden.',
    corrective_rule: 'Complementaria = complemento comun; extraordinaria = solo CP.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-58',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un contrato formativo tiene una base mensual por contingencias comunes que no supera la base minima vigente de su regimen. Su cotizacion se efectua:',
    prompt_before_options: 'Cafe para todos: sin multiplicar ni dividir.',
    correct: {
      text: 'Por cuotas unicas fijas, iguales para todos.',
      explanation: 'Si la base no supera la minima, la cotizacion consiste en las cuotas unicas mensuales fijadas en la orden, con independencia de la retribucion concreta.',
    },
    distractors: [
      { text: 'Aplicando los tipos generales a la retribucion real.', trap_type: 'factual_misapplication', explanation: 'Los tipos generales sobre la base real operan solo sobre el exceso cuando la base supera la minima.', condition_if_correct: 'Si la base superara la base minima mensual.' },
      { text: 'Por cuota fija mas tipos generales sobre toda la base.', trap_type: 'overbroad_statement', explanation: 'Sobre la base entera no: a las cuotas unicas se suman las cuotas del exceso sobre la base minima, no de toda la base.', condition_if_correct: 'Si el exceso se calculara desde cero euros.' },
      { text: 'Excluyendo las contingencias profesionales y el FOGASA.', trap_type: 'exception_ignored', explanation: 'Las cuotas unicas incluyen profesionales (solo empresa) y FOGASA (solo empresa), ademas de CC y FP.', condition_if_correct: 'Si esas contingencias quedaran expresamente excluidas.' },
    ],
    legal_basis: 'Art. 46 Orden PJC/297/2026',
    rule_statement: 'Contrato formativo: si la base por CC no supera la minima, cuotas unicas (en 2026, CC 69,23 EUR, CP 7,95 EUR empresa, FOGASA 4,38 EUR empresa y FP 2,44 EUR); si la supera, cuota unica mas tipos generales solo sobre el exceso, y MEI del 0,90 % sobre la base minima del RG.',
    corrective_rule: 'Hasta la minima, fija; desde la minima, fija mas exceso.',
    difficulty: 4,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-59',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Una alumna realiza practicas formativas no laborales de 40 horas en una empresa, como asimilada a trabajadora por cuenta ajena. Esa asimilacion implica que:',
    prompt_before_options: 'Asimilada no significa con todas las coberturas.',
    correct: {
      text: 'Quedan fuera desempleo, FOGASA, FP, MEI y solidaridad.',
      explanation: 'La accion protectora excluye expresamente desempleo, Fondo de Garantia Salarial y formacion profesional, y la cotizacion finalista del MEI y adicional de solidaridad tampoco se aplica.',
    },
    distractors: [
      { text: 'Cotiza por desempleo y genera derecho a esa prestacion.', trap_type: 'factual_misapplication', explanation: 'Sin cotizar por desempleo no existe derecho a la prestacion por desempleo derivada de esas practicas.', condition_if_correct: 'Si la cobertura de desempleo estuviera incluida.' },
      { text: 'La empresa solo responde si la propia alumna lo solicita.', trap_type: 'wrong_competent_body', explanation: 'La entidad que asume la condicion de empresa es sujeto obligado y responsable del ingreso de la totalidad de las cuotas, sin necesidad de solicitud.', condition_if_correct: 'Si la obligacion dependiera de instancia del interesado.' },
      { text: 'Se aplican todas las bonificaciones vigentes ademas del 95 %.', trap_type: 'overbroad_statement', explanation: 'A las cuotas por CC les resulta de aplicacion la reduccion del 95 %, sin otros beneficios distintos a esa reduccion.', condition_if_correct: 'Si cada practica acumulara beneficios adicionales.' },
    ],
    legal_basis: 'DA 52a.2, 52a.3 y 52a.5 TRLGSS; art. 47.4 y 47.5 Orden PJC/297/2026',
    rule_statement: 'Las practicas formativas incluyen en el sistema como asimiladas a cuenta ajena, excluidas la proteccion por desempleo, FOGASA y FP (y en las no remuneradas tambien la IT por CC), con reduccion del 95 % en las cuotas por CC y sin MEI ni solidaridad finalistas.',
    corrective_rule: 'Asimilada con exclusiones: ni desempleo ni MEI.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'institutional_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-60',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Dos alumnas hacen practicas formativas: una percibe contraprestacion mensual y la otra no percibe nada durante 10 dias. A efectos de prestaciones, frente a la remunerada, la base de la no remunerada es:',
    prompt_before_options: 'No es lo mismo que paguen a que no paguen.',
    correct: {
      text: 'GC8 diaria por dias, con tope en la minima GC7.',
      explanation: 'La no remunerada computa la base minima diaria del grupo 8 multiplicada por los dias de practicas, con el limite de la base minima mensual del grupo 7.',
    },
    distractors: [
      { text: 'El salario real pactado en ambos casos, sin mas.', trap_type: 'conceptual_merger', explanation: 'Ni la remunerada cotiza por el importe pactado a efectos de prestaciones, ni la no remunerada tiene salario alguno.', condition_if_correct: 'Si ambas tuvieran retribucion salarial ordinaria.' },
      { text: 'GC7 mensual la no remunerada; GC8 diaria, la remunerada.', trap_type: 'rule_exception_swap', explanation: 'Invierte los supuestos: la mensual del GC7 corresponde a la practica remunerada, ajustada proporcionalmente si el alta es parcial.', condition_if_correct: 'Si se intercambiaran ambos regimenes de base.' },
      { text: 'Ninguna genera dias cotizados para el futuro.', trap_type: 'exception_ignored', explanation: 'Cada dia de practica no remunerada se considera 1,61 dias cotizados, sin superar los dias naturales del mes.', condition_if_correct: 'Si las practicas no computaran a efectos de prestaciones.' },
    ],
    legal_basis: 'DA 52a.6.b, 52a.7.b y 52a.7.e TRLGSS',
    rule_statement: 'A efectos de prestaciones: practica remunerada, base minima mensual del GC7 (proporcional si el alta no cubre el mes); no remunerada, base minima diaria del GC8 por dias de practicas con tope en la minima mensual GC7, y cada dia cuenta como 1,61 cotizados.',
    corrective_rule: 'Pagada = GC7 mensual; no pagada = GC8 por dia x 1,61.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 61-65. Practicas (plazos), corta duracion, tramitacion y concentrado
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-61',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Las cuotas de unas practicas formativas no remuneradas devengadas en febrero, mayo y noviembre deben ingresarse, respectivamente, en:',
    prompt_before_options: 'Ultimo mes del trimestre, mas uno.',
    correct: {
      text: 'Abril, julio y enero, por trimestres naturales.',
      explanation: 'El plazo reglamentario de ingreso es trimestral: el primer trimestre en abril, el segundo en julio, el tercero en octubre y el cuarto en enero.',
    },
    distractors: [
      { text: 'Marzo, junio y diciembre: el mes siguiente al devengo.', trap_type: 'temporal_confusion', explanation: 'Esa es la regla mensual general del RG, no el plazo trimestral especial de estas practicas.', condition_if_correct: 'Si el ingreso fuera mensual ordinario.' },
      { text: 'Mayo, agosto y febrero: dos meses despues de cada devengo.', trap_type: 'numeric_substitution', explanation: 'El plazo no se calcula mes a mes, sino por trimestres naturales completos.', condition_if_correct: 'Si el plazo fuera bimestral desde el devengo.' },
      { text: 'Enero siguiente, todo junto al cerrar el ano natural.', trap_type: 'overbroad_statement', explanation: 'No se acumula todo el ano: hay cuatro plazos trimestrales, abril, julio, octubre y enero.', condition_if_correct: 'Si existiera una unica liquidacion anual.' },
    ],
    legal_basis: 'DA 52a.7.c TRLGSS',
    rule_statement: 'En practicas no remuneradas el ingreso es trimestral (T1 en abril, T2 en julio, T3 en octubre y T4 en enero) y los dias de practicas se comunican hasta el penultimo dia natural del mes de ingreso.',
    corrective_rule: 'Trimestre que acaba, mes siguiente se ingresa.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-62',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un contrato temporal dura 20 dias y no concurre ningun supuesto excluido. La cotizacion adicional por contingencias comunes:',
    prompt_before_options: 'Desincentivar la temporalidad sin fundamento: la paga quien contrata.',
    correct: {
      text: 'La paga la empresa, al finalizar el contrato: triple cuota.',
      explanation: 'Los contratos de duracion determinada inferior a 30 dias tienen una cotizacion adicional a cargo del empresario, a la finalizacion del contrato.',
    },
    distractors: [
      { text: 'La paga el trabajador en la liquidacion mensual ordinaria.', trap_type: 'wrong_legal_object', explanation: 'Es una cotizacion adicional en la aportacion empresarial por CC, no una cuota obrera mas.', condition_if_correct: 'Si la adicional recayera sobre el trabajador.' },
      { text: 'Es el 3 % de la base minima diaria del grupo 8.', trap_type: 'numeric_substitution', explanation: 'No es un 3 %: es el triple de la cuota resultante de aplicar a la base minima diaria GC8 el tipo CC a cargo de la empresa.', condition_if_correct: 'Si el legislador hubiera fijado un porcentaje del 3 %.' },
      { text: 'Se abona al inicio, el dia en que se firma el contrato.', trap_type: 'temporal_confusion', explanation: 'Se liquida a la finalizacion del contrato temporal de corta duracion.', condition_if_correct: 'Si el ingreso se anticipara a la firma.' },
    ],
    legal_basis: 'Art. 151 TRLGSS; art. 28 Orden PJC/297/2026',
    rule_statement: 'Contrato inferior a 30 dias: cuota adicional empresarial por CC al finalizar, igual a 3 x (base minima diaria GC8 x tipo CC empresa); en 2026, 33,62 EUR.',
    corrective_rule: 'Menos de 30 dias: la empresa paga el triple al acabar.',
    difficulty: 3,
    cognitive_operations: ['numeric_precision', 'micro_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-63',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un contrato de 20 dias NO soporta la cotizacion adicional especial si se celebra:',
    prompt_before_options: 'Busque el supuesto con fundamento para la brevedad natural.',
    correct: {
      text: 'Para la campana agraria, en el sistema especial agrario.',
      explanation: 'La adicional no se aplica a los trabajadores del Sistema Especial Agrario: la brevedad viene impuesta por la propia campana.',
    },
    distractors: [
      { text: 'En el sector de la hosteleria, para un pico de temporada.', trap_type: 'factual_misapplication', explanation: 'La estacionalidad turistica no es un supuesto excluido: ese contrato si soportaria la adicional.', condition_if_correct: 'Si la hosteleria estuviera expresamente excluida.' },
      { text: 'En una constructora, para una obra puntual ordinaria.', trap_type: 'temporal_confusion', explanation: 'La brevedad por obra puntual no figura entre las exclusiones legales de la adicional.', condition_if_correct: 'Si existiera exclusion general por obra cierta.' },
      { text: 'En una empresa de servicios, como eventual ordinario.', trap_type: 'overbroad_statement', explanation: 'El eventual ordinario inferior a 30 dias es precisamente el supuesto de hecho de la adicional.', condition_if_correct: 'Si todo contrato eventual quedara excluido.' },
    ],
    legal_basis: 'Art. 151.3 TRLGSS; art. 28.2 Orden PJC/297/2026',
    rule_statement: 'No se aplica la adicional en sistema especial agrario, empleados de hogar, mineria del carbon, relacion laboral especial de artistas escenicos/audiovisuales/musicales y tecnicos auxiliares, contratos por sustitucion ni formativos.',
    corrective_rule: 'Agrario, hogar, mineria, artistas y sustitucion: fuera.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-64',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Notificada en diciembre una sentencia que ordena readmitir tras un despido improcedente, las cuotas de los salarios de tramitacion deben ingresarse:',
    prompt_before_options: 'El plazo nace de la notificacion, no del reingreso.',
    correct: {
      text: 'Hasta el ultimo dia del mes siguiente a la notificacion.',
      explanation: 'El plazo reglamentario de ingreso de las cuotas de salarios de tramitacion finaliza el ultimo dia del mes siguiente al de la notificacion de la sentencia, auto o acta de conciliacion.',
    },
    distractors: [
      { text: 'En diciembre, junto con la liquidacion ordinaria del mes.', trap_type: 'temporal_confusion', explanation: 'Tiene un plazo reglamentario especial anclado a la notificacion de la resolucion o acta.', condition_if_correct: 'Si rigiera el plazo mensual ordinario.' },
      { text: 'Hasta el ultimo dia del mes de la readmision efectiva.', trap_type: 'numeric_substitution', explanation: 'El dies a quo es la notificacion de la sentencia, auto judicial o acta de conciliacion, no la vuelta al puesto.', condition_if_correct: 'Si el plazo empezara con la readmision.' },
      { text: 'No se ingresan: ese periodo no se entiende trabajado.', trap_type: 'rule_exception_swap', explanation: 'Con readmision el periodo si se entiende trabajado y cotiza; lo que no cotiza es el tiempo si la empresa indemniza sin readmitir.', condition_if_correct: 'Si hubiera indemnizacion en lugar de readmision.' },
    ],
    legal_basis: 'Art. 31 Orden PJC/297/2026; art. 56.1.c.4 RGRSS; art. 268.6 TRLGSS',
    rule_statement: 'En salarios de tramitacion con readmision, el empresario responsable ingresa las cuotas hasta el ultimo dia del mes siguiente a la notificacion de la sentencia, auto o acta; si hay indemnizacion sin readmision, ese tiempo no se entiende trabajado ni cotiza.',
    corrective_rule: 'Notificacion en diciembre: ingreso hasta el 31 de enero.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-65',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un contrato a tiempo parcial concentra las horas anuales en determinados periodos, con inactividad superior al mes, percibiendo alli todas las remuneraciones. La base mensual se determina:',
    prompt_before_options: 'El alta dura mas que el trabajo concentrado: prorratee.',
    correct: {
      text: 'Prorrateando el total anual o del periodo entre sus meses.',
      explanation: 'El importe total de las remuneraciones del ano o del periodo inferior se prorratea entre los doce meses o los del periodo, con independencia de cuando se perciban.',
    },
    distractors: [
      { text: 'Cotizando solo en los meses de trabajo efectivo y real.', trap_type: 'factual_misapplication', explanation: 'Precisamente la especialidad evita concentrar toda la cotizacion en los meses de trabajo concentrado.', condition_if_correct: 'Si no existiera acuerdo de concentracion de horas.' },
      { text: 'Por las horas reales de cada mes, como el parcial ordinario.', trap_type: 'conceptual_merger', explanation: 'Es la regla general a tiempo parcial; la concentrada sustituye el computo mensual por un prorrateo anual.', condition_if_correct: 'Si no hubiera inactividad superior al mes.' },
      { text: 'Como un unico salario de diciembre, sin regularizar despues.', trap_type: 'overbroad_statement', explanation: 'Al final del ejercicio o periodo se regulariza: si lo percibido difiere de lo estimado, procede liquidacion complementaria.', condition_if_correct: 'Si quedara prohibida toda liquidacion complementaria.' },
    ],
    legal_basis: 'Art. 42 Orden PJC/297/2026; art. 65.3 RGC (RD 2064/1995)',
    rule_statement: 'Trabajo concentrado: la base se determina sobre el total de retribuciones del ano o periodo inferior, prorrateado entre sus meses sin bajar de las minimas a tiempo parcial, con regularizacion y liquidacion complementaria al final del periodo si hay diferencias.',
    corrective_rule: 'Horas concentradas, bases prorrateadas todo el periodo.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'application'],
  }),
  // ---------------------------------------------------------------------
  // 66-72. Jubilacion, coeficientes y colectivos asimilados
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-66',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un trabajador por cuenta ajena supera la edad de acceso a la jubilacion y sigue trabajando en una empresa privada. La cotizacion por contingencias comunes queda exenta salvo:',
    prompt_before_options: 'Exenta no significa cero absoluto: queda un resto.',
    correct: {
      text: 'Por la incapacidad temporal derivada de esas contingencias.',
      explanation: 'Alcanzada la edad de acceso, empresa y trabajador estan exentos de cotizar por contingencias comunes salvo por la incapacidad temporal derivada de dichas contingencias.',
    },
    distractors: [
      { text: 'Por desempleo, Fondo de Garantia Salarial y formacion.', trap_type: 'exception_ignored', explanation: 'La exencion comprende tambien las aportaciones por desempleo, FOGASA y formacion profesional.', condition_if_correct: 'Si esas aportaciones quedaran fuera de la exencion.' },
      { text: 'Por el tipo general integro del 28,30 % de CC.', trap_type: 'overbroad_statement', explanation: 'Precisamente se deja de aplicar el tipo general de CC, salvo el tipo especifico de IT del art. 152.', condition_if_correct: 'Si no existiera exencion alguna tras la edad.' },
      { text: 'Por ninguna contingencia, ni siquiera profesionales.', trap_type: 'hyper_narrow_statement', explanation: 'La exencion es de contingencias comunes (salvo IT); por contingencias profesionales si se sigue cotizando.', condition_if_correct: 'Si la exencion alcanzara tambien a las profesionales.' },
    ],
    legal_basis: 'Art. 152.1 y 152.2 TRLGSS; art. 32.1.a Orden PJC/297/2026',
    rule_statement: 'Desde la edad de acceso a la jubilacion: exencion de CC salvo IT-CC (tipo del 1,55 %: 1,30 empresa y 0,25 trabajador), y la exencion comprende desempleo, FOGASA y FP; no aplicable a AAPP (art. 152.3).',
    corrective_rule: 'Pasada la edad: solo IT-CC dentro de las comunes.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-67',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Durante un trabajo por cuenta ajena compatible con la pension de jubilacion, ademas de incapacidad temporal y contingencias profesionales, se cotiza:',
    prompt_before_options: 'Especial no es adicional: cuidado con el apellido.',
    correct: {
      text: 'Un 9 % especial de solidaridad sobre BCxCC, no computable.',
      explanation: 'La compatibilidad pension-trabajo somete a empresario y trabajador a una cotizacion especial de solidaridad del 9 % sobre la base por contingencias comunes, no computable a efectos de prestaciones.',
    },
    distractors: [
      { text: 'La adicional gradual sobre el exceso de la base maxima.', trap_type: 'conceptual_merger', explanation: 'La adicional grava el exceso de rendimientos sobre la base maxima para todos los cuenta ajena en ese tramo; la especial es un tipo unico del 9 % por compatibilidad.', condition_if_correct: 'Si se preguntara por el exceso sobre la base maxima.' },
      { text: 'El 28,30 % general por contingencias comunes.', trap_type: 'factual_misapplication', explanation: 'Con pension compatible se cotiza unicamente por IT y profesionales, mas la especial del 9 %; no por el tipo general CC.', condition_if_correct: 'Si no hubiera pension de jubilacion compatible.' },
      { text: 'Nada mas: la compatibilidad exime de toda cotizacion.', trap_type: 'hyper_narrow_statement', explanation: 'Exime del tipo general, pero subsisten IT, contingencias profesionales y la especial de solidaridad.', condition_if_correct: 'Si la compatibilidad llevara aparejada exencion total.' },
    ],
    legal_basis: 'Art. 153 TRLGSS',
    rule_statement: 'Jubilacion compatible con trabajo por cuenta ajena: solo IT y contingencias profesionales, mas cotizacion especial de solidaridad del 9 % sobre BCxCC (7 % empresa y 2 % trabajador), no computable a efectos de prestaciones.',
    corrective_rule: 'Compatible: IT + CP + 9 % especial, no computable.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-68',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un pensionista de jubilacion desarrolla por cuenta ajena una actividad artistica compatible en los terminos del art. 249 quater. Su empresa cotiza unicamente:',
    prompt_before_options: 'Ni IT entra aqui, a diferencia de la activa general.',
    correct: {
      text: 'Por profesionales y por el 9 % especial de solidaridad.',
      explanation: 'En la compatibilidad artistica la empresa solicita el alta y cotiza unicamente por contingencias profesionales, mas la especial de solidaridad del 9 % sobre BCxCC.',
    },
    distractors: [
      { text: 'Por IT, profesionales y el 9 % especial, como la activa.', trap_type: 'partial_rule_accuracy', explanation: 'Esa triple cotizacion es la del trabajo compatible general del art. 153; en el artistico del 153 ter no entra la IT.', condition_if_correct: 'Si no fuera actividad artistica del 249 quater.' },
      { text: 'Por el regimen general completo, al 28,30 % de CC.', trap_type: 'overbroad_statement', explanation: 'No rige el tipo general CC en esta compatibilidad: solo profesionales mas el 9 % especial.', condition_if_correct: 'Si trabajara sin pension de jubilacion.' },
      { text: 'Solo por profesionales, sin cotizacion especial alguna.', trap_type: 'exception_ignored', explanation: 'Olvida la especial de solidaridad del 9 % (7 % empresa y 2 % trabajador), no computable a efectos de prestaciones.', condition_if_correct: 'Si el 9 % no fuera aplicable a pensionistas artistas.' },
    ],
    legal_basis: 'Art. 153 ter TRLGSS',
    rule_statement: 'Pensionista de jubilacion con actividad artistica compatible (art. 249 quater): alta y cotizacion solo por contingencias profesionales, mas especial de solidaridad del 9 % sobre BCxCC (7 % empresa, 2 % trabajador), no computable.',
    corrective_rule: 'Artista pensionista: profesionales + 9 %, sin IT.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-69',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Una empresa emplea a trabajadores con coeficiente reductor de la edad de jubilacion, sin cotizacion adicional propia de ese coeficiente. Por contingencias profesionales cotiza:',
    prompt_before_options: 'Sin adicional no hay gratis: va al tipo mas alto.',
    correct: {
      text: 'Por el tipo mas alto de la tarifa de primas.',
      explanation: 'Si el coeficiente reductor no lleva aparejada cotizacion adicional, el empresario cotiza por el tipo de AT y EP mas alto de los establecidos en la tarifa.',
    },
    distractors: [
      { text: 'Por el tipo medio de su actividad economica.', trap_type: 'numeric_substitution', explanation: 'No rige el tipo de su CNAE ordinario, sino el mas alto de la tarifa en este supuesto sin adicional.', condition_if_correct: 'Si el trabajador no tuviera coeficiente reductor.' },
      { text: 'Por el tipo mas bajo de la tarifa vigente.', trap_type: 'rule_exception_swap', explanation: 'Invierte la regla: la ley impone el tipo mas alto, precisamente para compensar el anticipo sin adicional.', condition_if_correct: 'Si la norma premia el riesgo del colectivo.' },
      { text: 'Queda exenta de cotizar por profesionales.', trap_type: 'exception_ignored', explanation: 'La compensacion es cotizar mas, no quedar exento: o adicional propia o tipo mas alto de la tarifa.', condition_if_correct: 'Si el coeficiente llevara aparejada una exencion.' },
    ],
    legal_basis: 'Art. 146.4 TRLGSS; art. 4.b Orden PJC/297/2026',
    rule_statement: 'Coeficiente reductor sin cotizacion adicional aparejada: tipo de AT/EP mas alto de la tarifa; excepciones: RD 1539/2003 (discapacidad importante) y trabajadores embarcados en barcos de pesca de hasta 10 TR.',
    corrective_rule: 'Sin adicional: tipo mas alto de la tarifa.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-70',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un bombero al servicio de una administracion publica tiene coeficiente reductor de la edad de jubilacion. En 2026 se le aplica sobre la base por contingencias comunes:',
    prompt_before_options: 'Este colectivo si tiene adicional propia, con nombre y apellidos.',
    correct: {
      text: 'Un tipo adicional del 10,60 %: 8,84 y 1,76 por ciento.',
      explanation: 'A los bomberos del RD 383/2008 (y demas colectivos listados en la orden) se les aplica un tipo adicional del 10,60 % sobre BCxCC, 8,84 % empresa y 1,76 % trabajador.',
    },
    distractors: [
      { text: 'El tipo mas alto de primas, sin adicional alguna.', trap_type: 'rule_exception_swap', explanation: 'Esa es la regla para coeficientes sin adicional aparejada; el bombero si la tiene, del 10,60 %.', condition_if_correct: 'Si el coeficiente no llevara adicional propia.' },
      { text: 'Un 9 % especial de solidaridad por jubilacion activa.', trap_type: 'conceptual_merger', explanation: 'El 9 % es la especial por compatibilidad pension-trabajo, no la adicional por coeficiente reductor.', condition_if_correct: 'Si compatibilizara pension con trabajo a la vez.' },
      { text: 'El 1,55 % de IT tras alcanzar la edad ordinaria.', trap_type: 'temporal_confusion', explanation: 'Ese tipo es el de IT-CC para quien sigue trabajando tras la edad de acceso (art. 152), no el adicional por coeficiente.', condition_if_correct: 'Si se preguntara por la IT del art. 152.' },
    ],
    legal_basis: 'Art. 32.2 Orden PJC/297/2026',
    rule_statement: 'Adicional del 10,60 % sobre BCxCC (8,84 empresa + 1,76 trabajador) solo para los colectivos listados en la OC 2026 art. 32.2 (bomberos, Ertzaintza, policia local, Mossos, Policia Foral y agentes forestales), sin MEI ni solidaridad adicional sobre ella.',
    corrective_rule: 'Listados en la orden: 10,60 % adicional propio.',
    difficulty: 4,
    cognitive_operations: ['numeric_precision', 'micro_discrimination'],
    figure_status: 'BOE_VERIFIED',
  }),
  buildMcq({
    id: 'item-t4-71',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un ministro de una confesion religiosa incluida en el Regimen General carece de norma de integracion propia aplicable a su colectivo. Su base de cotizacion es:',
    prompt_before_options: 'Base unica y escasa, salvo que su norma de integracion diga otra cosa.',
    correct: {
      text: 'Unica y mensual: el tope minimo absoluto vigente.',
      explanation: 'Para este colectivo la base es unica y mensual para todas las contingencias, constituida por el tope minimo absoluto vigente en cada momento.',
    },
    distractors: [
      { text: 'La minima de su grupo profesional, como en el RG general.', trap_type: 'factual_misapplication', explanation: 'No rige la escala por grupos: rige una base unica igual al tope minimo absoluto.', condition_if_correct: 'Si no fuera un colectivo con base unica especial.' },
      { text: 'El salario real declarado mes a mes a la TGSS.', trap_type: 'conceptual_merger', explanation: 'La especialidad es precisamente desvincular la base del salario real y fijarla en el tope minimo.', condition_if_correct: 'Si cotizara por retribuciones efectivamente percibidas.' },
      { text: 'La base maxima del grupo 1 en todos los casos.', trap_type: 'numeric_substitution', explanation: 'Ni el grupo 1 ni la maxima: el referente es el tope minimo absoluto para mayores de 18 anos.', condition_if_correct: 'Si su norma de integracion fijara la maxima.' },
    ],
    legal_basis: 'Art. 29.1 RGC (RD 2064/1995)',
    rule_statement: 'Clerigos y ministros de confesiones inscritas: base unica mensual para todas las contingencias igual al tope minimo absoluto vigente, salvo que las normas de integracion del colectivo dispongan otra cosa.',
    corrective_rule: 'Base unica = tope minimo, salvo integracion.',
    difficulty: 3,
    cognitive_operations: ['generative_retrieval', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-72',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un jugador profesional de futbol presta servicios en un club de Segunda Division A. Sus bases minima y maxima por contingencias comunes se asimilan al grupo:',
    prompt_before_options: 'Categoria del club, no salario del jugador.',
    correct: {
      text: 'Grupo 3 de cotizacion.',
      explanation: 'La Segunda Division A se asimila al grupo 3: la base no podra ser inferior ni superior a las bases minima y maxima de ese grupo.',
    },
    distractors: [
      { text: 'Grupo 2 de cotizacion.', trap_type: 'familiar_wording_trap', explanation: 'El grupo 2 corresponde a la Primera Division, no a la Segunda A.', condition_if_correct: 'Si el club militara en Primera Division.' },
      { text: 'Grupo 5 de cotizacion.', trap_type: 'numeric_substitution', explanation: 'El grupo 5 es el de Segunda Division B; aqui la categoria es la Segunda A.', condition_if_correct: 'Si el club fuera de Segunda Division B.' },
      { text: 'Grupo 7 de cotizacion.', trap_type: 'exception_ignored', explanation: 'El grupo 7 se reserva a las restantes categorias fuera de Primera, Segunda A y Segunda B.', condition_if_correct: 'Si el club estuviera en otra categoria inferior.' },
    ],
    legal_basis: 'Art. 30.2 RGC (RD 2064/1995)',
    rule_statement: 'Jugadores profesionales de futbol: Primera Division, grupo 2; Segunda A, grupo 3; Segunda B, grupo 5; restantes categorias, grupo 7, a efectos de bases minimas y maximas por CC.',
    corrective_rule: '1a=2, 2aA=3, 2aB=5, resto=7.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'numeric_precision'],
  }),
  // ---------------------------------------------------------------------
  // 73-80. Representantes, deportistas, artistas, taurinos y alta sin percibo
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-73',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un representante de comercio queda incluido, a efectos de cotizacion por contingencias comunes, en el grupo de cotizacion:',
    prompt_before_options: 'Pregunta teorica de manual: un grupo para este colectivo.',
    correct: {
      text: 'Grupo 5 de cotizacion.',
      explanation: 'Los representantes de comercio quedan incluidos en el grupo 5 de la escala de grupos de cotizacion a efectos de la cotizacion por contingencias comunes.',
    },
    distractors: [
      { text: 'Grupo 1 de cotizacion.', trap_type: 'numeric_substitution', explanation: 'El grupo 1 es el de ingenieros y licenciados; no es el de representantes de comercio.', condition_if_correct: 'Si ejerciera una profesia del grupo 1.' },
      { text: 'Grupo 3 de cotizacion.', trap_type: 'familiar_wording_trap', explanation: 'El grupo 3 es el de los deportistas profesionales y el de la Segunda A de futbol, no el de representantes.', condition_if_correct: 'Si fuera deportista profesional integrado.' },
      { text: 'Grupo 7 de cotizacion.', trap_type: 'exception_ignored', explanation: 'El grupo 7 corresponde a auxiliares administrativos y a las restantes categorias de futbolistas, no a representantes.', condition_if_correct: 'Si su asimilacion fuera al grupo 7.' },
    ],
    legal_basis: 'Art. 31 RGC (RD 2064/1995)',
    rule_statement: 'Representantes de comercio: base mensual por CC entre la minima y la maxima del grupo 5, en el que quedan incluidos a estos efectos.',
    corrective_rule: 'Representante de comercio = grupo 5.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-74',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Una nadadora profesional integrada en el Regimen General, que no es jugadora de futbol, queda encuadrada a efectos de bases minimas y maximas en el grupo:',
    prompt_before_options: 'Deportista profesional generico, sin el cuadro de futbol.',
    correct: {
      text: 'Grupo 3 de cotizacion.',
      explanation: 'Los deportistas profesionales quedan encuadrados en el grupo 3 a efectos de determinacion de las bases minimas y maximas.',
    },
    distractors: [
      { text: 'Grupo 2 de cotizacion.', trap_type: 'familiar_wording_trap', explanation: 'El grupo 2 es el de la Primera Division de futbol, no el cuadro general de deportistas.', condition_if_correct: 'Si fuera futbolista de Primera Division.' },
      { text: 'Grupo 5 de cotizacion.', trap_type: 'conceptual_merger', explanation: 'El grupo 5 es el de los representantes de comercio (y de la Segunda B), no el de la nadadora.', condition_if_correct: 'Si fuera representante de comercio.' },
      { text: 'Grupo 7 de cotizacion.', trap_type: 'numeric_substitution', explanation: 'El grupo 7 es el de las restantes categorias de futbolistas y de auxiliares, no el encuadramiento deportivo general.', condition_if_correct: 'Si fuera futbolista de categoria restante.' },
    ],
    legal_basis: 'Art. 34.2 RGC (RD 2064/1995)',
    rule_statement: 'Deportistas profesionales (ciclistas, baloncesto y demas integrados): encuadrados en el grupo 3 para bases minimas y maximas, cotizando por CP al tipo de la tarifa que corresponda.',
    corrective_rule: 'Deportista profesional = grupo 3.',
    difficulty: 2,
    cognitive_operations: ['generative_retrieval', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-75',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un artista en espectaculos publicos cotiza mensualmente en funcion de las retribuciones percibidas por cada dia de actividad. Esas liquidaciones mensuales son:',
    prompt_before_options: 'Montana rusa anual: primero provisional, despues definitiva.',
    correct: {
      text: 'Provisionales para contingencias comunes y desempleo.',
      explanation: 'Las empresas cotizan mensualmente por retribuciones y dias, con bases fijadas cada ejercicio, y esas liquidaciones mensuales tienen el caracter de provisionales para CC y desempleo.',
    },
    distractors: [
      { text: 'Definitivas desde cada mes, sin regularizacion anual.', trap_type: 'exception_ignored', explanation: 'Al finalizar el ejercicio la TGSS practica la liquidacion definitiva para CC y desempleo.', condition_if_correct: 'Si no existiera liquidacion definitiva anual.' },
      { text: 'Siempre por una base fija diaria del grupo 7.', trap_type: 'factual_misapplication', explanation: 'La base minima mensual del GC7 es la regla de la inactividad voluntaria, no la de los periodos de actividad.', condition_if_correct: 'Si el artista estuviera en inactividad voluntaria.' },
      { text: 'A cuenta solo para las contingencias profesionales.', trap_type: 'wrong_legal_object', explanation: 'El caracter provisional se predica de las liquidaciones por contingencias comunes y desempleo, no de las profesionales.', condition_if_correct: 'Si la provisionalidad afectara a las profesionales.' },
    ],
    legal_basis: 'Art. 32.5.b RGC (RD 2064/1995); art. 11 Orden PJC/297/2026',
    rule_statement: 'Artistas: liquidaciones mensuales provisionales por CC y desempleo en funcion de retribuciones por dia de actividad (si el salario diario real es inferior, se cotiza por el), con liquidacion definitiva al finalizar el ejercicio.',
    corrective_rule: 'Cada mes provisional; al cerrar el ano, definitiva.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-76',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Practicada la liquidacion definitiva de un artista, si no comunica nada en el mes siguiente a su notificacion, la TGSS entiende que opta por:',
    prompt_before_options: 'El silencio tambien decide en este procedimiento.',
    correct: {
      text: 'Regularizar segun las bases efectivamente cotizadas.',
      explanation: 'El trabajador puede optar en ese mes entre abonar la diferencia o regularizar en funcion de las bases efectivamente cotizadas; si no comunica nada, se entiende que opta por esta segunda via.',
    },
    distractors: [
      { text: 'Pagar de inmediato la diferencia que se le notifica.', trap_type: 'partial_rule_accuracy', explanation: 'Esa es la otra opcion expresa, pero no la que opera por silencio del interesado.', condition_if_correct: 'Si el artista la hubiera elegido expresamente.' },
      { text: 'La devolucion de oficio de todo el exceso del ejercicio.', trap_type: 'factual_misapplication', explanation: 'La devolucion de lo indebidamente ingresado es una consecuencia posible, pero la opcion por silencio es regularizar segun las bases cotizadas.', condition_if_correct: 'Si la pregunta fuera por el destino del exceso ya liquidado.' },
      { text: 'Anular la liquidacion definitiva de todo el ejercicio.', trap_type: 'overbroad_statement', explanation: 'La regularizacion no anula la liquidacion: la rehace en funcion de las bases efectivamente cotizadas en el ano.', condition_if_correct: 'Si la opcion implicara dejar sin efecto el ano entero.' },
    ],
    legal_basis: 'Art. 32.5.c RGC (RD 2064/1995)',
    rule_statement: 'Artistas: recibida la liquidacion definitiva, opcion en el mes siguiente a su notificacion entre abonar la diferencia o regularizar segun las bases efectivamente cotizadas (imputando los excesos a dias sin actividad); el silencio equivale a esta segunda opcion.',
    corrective_rule: 'Silencio del artista = bases efectivamente cotizadas.',
    difficulty: 4,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-77',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Una artista quiere seguir en el Regimen General durante un periodo sin actuaciones, con 25 dias de alta efectiva en los ultimos 12 meses y retribuciones por encima del doble del SMI mensual. Su cotizacion en inactividad sera:',
    prompt_before_options: 'Voluntaria, a su cargo y con tipo propio: no es la regla general.',
    correct: {
      text: 'Mensual, GC7 al 11,50 % mas MEI, a su cargo.',
      explanation: 'En inactividad voluntaria el propio trabajador es el sujeto responsable: cotiza mensualmente sobre la base minima del grupo 7 al tipo del 11,50 %, mas el MEI que corresponda.',
    },
    distractors: [
      { text: 'Nula: sin actividad no hay sujeto responsable posible.', trap_type: 'exception_ignored', explanation: 'El art. 249 ter permite continuar incluido voluntariamente, siendo el artista el responsable de cotizar.', condition_if_correct: 'Si la inclusion en inactividad no existiera.' },
      { text: 'A cargo de la empresa, sobre el GC7 al 28,30 % general.', trap_type: 'wrong_competent_body', explanation: 'Ni la empresa es la responsable en inactividad ni el tipo es el general CC: es el fijo del 11,50 % mas MEI.', condition_if_correct: 'Si siguiera en alta ordinaria por cuenta ajena.' },
      { text: 'Exigible solo si la anterior empresa acepta el convenio.', trap_type: 'factual_misapplication', explanation: 'La inclusion se solicita a la TGSS en cualquier momento y es incompatible con la inclusion en cualquier otro regimen.', condition_if_correct: 'Si dependiera del consentimiento empresarial.' },
    ],
    legal_basis: 'Art. 249 ter TRLGSS; art. 11.3 Orden PJC/297/2026',
    rule_statement: 'Inactividad de artistas: inclusion voluntaria con al menos 20 dias de alta efectiva en los 12 meses anteriores y retribuciones superiores a 2 veces el SMI mensual; trabajador responsable, base minima GC7, tipo 11,50 % mas MEI, efectos del dia primero del mes siguiente a la solicitud.',
    corrective_rule: 'Sin bolos pero cotizando: GC7, 11,50 % + MEI, a su cargo.',
    difficulty: 4,
    cognitive_operations: ['application', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-78',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un profesional taurino ejerce su actividad durante tres dias en un mes para una empresa organizadora. La cotizacion provisional de ese mes se determina:',
    prompt_before_options: 'Base fija por dia, no nomina real como un asalariado ordinario.',
    correct: {
      text: 'Por una base fija por cada dia de actividad.',
      explanation: 'Con caracter de liquidacion provisional se cotiza por la base fija fijada para cada ejercicio por cada dia que el profesional haya ejercido su actividad para la empresa.',
    },
    distractors: [
      { text: 'Exclusivamente por las retribuciones reales del mes.', trap_type: 'partial_rule_accuracy', explanation: 'Las retribuciones se comunican, pero la provisional usa la base fija diaria; solo si el salario diario real es inferior se cotiza por el.', condition_if_correct: 'Si el salario diario real fuera inferior a la base fija.' },
      { text: 'Por la base minima mensual completa del grupo 7 siempre.', trap_type: 'numeric_substitution', explanation: 'No es una mensual del GC7: es una base diaria por dia de actividad, segun el grupo profesional del taurino.', condition_if_correct: 'Si la regla fuera una cuota mensual del GC7.' },
      { text: 'Solo al finalizar el ejercicio, sin pagos durante el ano.', trap_type: 'temporal_confusion', explanation: 'Durante el ano hay liquidaciones provisionales mensuales; la definitiva llega al finalizar el ejercicio.', condition_if_correct: 'Si no existieran liquidaciones provisionales.' },
    ],
    legal_basis: 'Art. 33.5.b RGC (RD 2064/1995); art. 12 Orden PJC/297/2026',
    rule_statement: 'Taurinos: liquidaciones provisionales por base fija diaria por dia de actividad segun grupo (si el salario diario real es inferior, se cotiza por el, con los minimos aplicables), y liquidacion definitiva al finalizar el ejercicio.',
    corrective_rule: 'Dia trabajado, base fija diaria provisional.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'application'],
  }),
  buildMcq({
    id: 'item-t4-79',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Finalizado el ejercicio de un profesional taurino que cotizo provisionalmente por dias de actividad, la TGSS practica la liquidacion definitiva y, segun su resultado:',
    prompt_before_options: 'Cafe para todos al cerrar el ano: diferencias o devolucion.',
    correct: {
      text: 'Reclama las diferencias o devuelve de oficio lo indebido.',
      explanation: 'La TGSS efectua la liquidacion definitiva teniendo en cuenta retribuciones y bases declaradas, reclamando las diferencias o devolviendo de oficio las cantidades indebidamente ingresadas.',
    },
    distractors: [
      { text: 'Solo puede reclamar diferencias, nunca devuelve excesos.', trap_type: 'exception_ignored', explanation: 'Si cotizo por encima de la realidad, procede la devolucion de oficio de lo indebidamente ingresado.', condition_if_correct: 'Si las cantidades de mas quedaran en la TGSS.' },
      { text: 'Aplica al taurino la opcion de bases cotizadas del artista.', trap_type: 'rule_exception_swap', explanation: 'La opcion tras la definitiva es propia del artista en espectaculos publicos; el taurino va a liquidacion definitiva por dias y bases declaradas.', condition_if_correct: 'Si el taurino tuviera la misma opcion electiva.' },
      { text: 'Deja sin efecto todas las liquidaciones provisionales del ano.', trap_type: 'overbroad_statement', explanation: 'La definitiva tiene en cuenta las bases declaradas y cotizadas durante el ejercicio; no las anula en bloque.', condition_if_correct: 'Si la definitiva sustituyera sin mas lo provisional.' },
    ],
    legal_basis: 'Art. 33.5.c RGC (RD 2064/1995)',
    rule_statement: 'Taurinos: al finalizar el ejercicio, liquidacion definitiva por la TGSS con reclamacion administrativa de las diferencias o devolucion de oficio de las cantidades indebidamente ingresadas.',
    corrective_rule: 'Cierre de ano taurino: reclamar o devolver de oficio.',
    difficulty: 3,
    cognitive_operations: ['exception_detection', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-80',
    cluster_id: 'cluster_cotizacion_supuestos',
    stem: 'Un trabajador permanece en alta con obligacion de cotizar, sin percibir remuneracion computable, durante cinco dias. Su base por contingencias comunes y profesionales sera:',
    prompt_before_options: 'Sin salario en ese periodo no hay base cero: hay bases sustitutas.',
    correct: {
      text: 'La minima del grupo para CC; el tope minimo para CP.',
      explanation: 'Sin remuneracion computable en alta se toma la base minima del grupo de la categoria para contingencias comunes y, para profesionales, el tope minimo de cotizacion.',
    },
    distractors: [
      { text: 'Cero en ambas contingencias por falta de salario.', trap_type: 'exception_ignored', explanation: 'La norma sustituye la base por la minima del grupo (CC) y el tope minimo (CP), proporcional a los dias.', condition_if_correct: 'Si la obligacion de cotizar hubiera cesado.' },
      { text: 'El tope minimo de cotizacion en ambas contingencias.', trap_type: 'rule_exception_swap', explanation: 'Solo en profesionales rige el tope minimo; en comunes rige la base minima del grupo de cotizacion.', condition_if_correct: 'Si ambas bases usaran el mismo referente.' },
      { text: 'La base maxima del grupo, para compensar el permiso.', trap_type: 'overbroad_statement', explanation: 'Nada de maximas: son bases sustitutas minimas, aplicadas proporcionalmente a los dias en esta situacion.', condition_if_correct: 'Si la norma fijara la maxima como sustituta.' },
    ],
    legal_basis: 'Art. 7 Orden PJC/297/2026',
    rule_statement: 'Alta sin percibo de remuneracion con obligacion de cotizar: base minima del grupo para CC y tope minimo para CP, proporcional a los dias; no aplicable a funcionarios en las situaciones de la Orden de 27-10-1992 (art. 7.2).',
    corrective_rule: 'Sin salario pero en alta: minima CC y tope minimo CP.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  // ---------------------------------------------------------------------
  // 81-84. Liquidacion de otras deudas: capital coste, recargo, sanciones y servicios comunes
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-81',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Fallece un trabajador por accidente con falta de medidas de seguridad y se declara responsable a la empresa de las pensiones de viudedad y orfandad. La determinacion del valor actual del capital coste corresponde a:',
    prompt_before_options: 'Quien concede la pension no es quien valora el capital coste.',
    correct: {
      text: 'La Tesoreria General de la Seguridad Social.',
      explanation: 'La determinacion del valor actual del capital coste de las pensiones, sus intereses y recargos asociados, es efectuada por la TGSS.',
    },
    distractors: [
      { text: 'El Instituto Nacional de la Seguridad Social.', trap_type: 'familiar_wording_trap', explanation: 'El INSS concede y calcula la pension, pero la valoracion del capital coste a repercutir corresponde a la TGSS.', condition_if_correct: 'Si se preguntara por quien concede la prestacion.' },
      { text: 'La Inspeccion de Trabajo y Seguridad Social.', trap_type: 'wrong_competent_body', explanation: 'La ITSS controla e inspecciona; no determina el valor actual actuarial del capital coste.', condition_if_correct: 'Si se preguntara por la actuacion inspectora previa.' },
      { text: 'El Ministerio o el organo autonomico de ayudas previas.', trap_type: 'factual_misapplication', explanation: 'Ese organo determina las aportaciones por ayudas equivalentes a jubilacion anticipada, no el capital coste de pensiones.', condition_if_correct: 'Si se tratara de una ayuda de prejubilacion empresarial.' },
    ],
    legal_basis: 'Art. 78.1 RGC (RD 2064/1995)',
    rule_statement: 'La TGSS determina el valor actual del capital coste de las pensiones y los intereses de capitalizacion, recargo por falta de aseguramiento y, en su caso, recargo por ingreso fuera de plazo e interes de demora a cargo de mutuas o empresas responsables.',
    corrective_rule: 'Capital coste: lo valora la TGSS, no el INSS.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-82',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Por falta de medidas de seguridad se declara procedente el recargo sobre una prestacion de accidente de trabajo. Ese recargo:',
    prompt_before_options: 'Origen sancionador: ni lo paga otro ni se puede asegurar.',
    correct: {
      text: 'Recae en el empresario infractor: 30 a 50 %, sin seguro posible.',
      explanation: 'El recargo aumenta la prestacion entre un 30 y un 50 % segun la gravedad y recae directamente sobre el empresario infractor, sin que pueda ser objeto de seguro alguno.',
    },
    distractors: [
      { text: 'Lo soporta la mutua colaboradora en lugar del empresario.', trap_type: 'wrong_competent_body', explanation: 'La responsabilidad recae directamente sobre el empresario infractor; es nulo todo pacto para cubrirla o transmitirla.', condition_if_correct: 'Si la mutua asumiera la responsabilidad del recargo.' },
      { text: 'Lo fija la TGSS al liquidarlo, segun la cuota debida.', trap_type: 'wrong_legal_object', explanation: 'El porcentaje lo determina la resolucion del INSS que declara la procedencia, segun la gravedad; la TGSS lo liquida.', condition_if_correct: 'Si la TGSS fijara discrecionalmente el porcentaje.' },
      { text: 'Puede asegurarse privadamente para diluir su coste.', trap_type: 'exception_ignored', explanation: 'La norma prohibe expresamente asegurarlo: cualquier pacto en contrario es nulo de pleno derecho.', condition_if_correct: 'Si el empresario pudiera contratar esa cobertura.' },
    ],
    legal_basis: 'Art. 164 TRLGSS; art. 83 RGC (RD 2064/1995)',
    rule_statement: 'Recargo por falta de medidas de seguridad: 30 a 50 % segun gravedad, fijado por el INSS, a cargo directo del empresario infractor sin posible seguro, liquidado por la TGSS.',
    corrective_rule: '30-50 %, empresario infractor, liquida la TGSS.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'numeric_precision'],
  }),
  buildMcq({
    id: 'item-t4-83',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Una infraccion en materia de Seguridad Social se sanciona y la empresa no paga la cuantia impuesta. La determinacion de la sancion y su recuperacion como deuda corresponden, respectivamente, a:',
    prompt_before_options: 'Sancionar no es recaudar: dos manos distintas.',
    correct: {
      text: 'Procedimiento sancionador (ITSS) y recaudacion de la TGSS.',
      explanation: 'La determinacion de sanciones sigue el procedimiento sancionador inspector, pero si no se paga, la cuantia se configura como deuda a cobrar por la TGSS.',
    },
    distractors: [
      { text: 'La TGSS determina y la ITSS recauda en via ejecutiva.', trap_type: 'rule_exception_swap', explanation: 'Invierte los papeles: la TGSS no determina la sancion y la via ejecutiva recaudatoria es de la TGSS, no de la inspeccion.', condition_if_correct: 'Si ambos organos intercambiaran sus funciones.' },
      { text: 'El INSS determina y la TGSS no puede cobrarla nunca.', trap_type: 'factual_misapplication', explanation: 'El INSS concede prestaciones, pero no sanciona infracciones de cotizacion; y la sancion impagada si es deuda de Tesoreria.', condition_if_correct: 'Si la sancion fuera una prestacion indebida del INSS.' },
      { text: 'Ambas actuaciones corresponden al Ministerio de Trabajo.', trap_type: 'overbroad_statement', explanation: 'Ni la determinacion inspectora ni la ejecucion recaudatoria son ministeriales en este esquema.', condition_if_correct: 'Si el ministerio asumiera ambas fases.' },
    ],
    legal_basis: 'Art. 82 RGC (RD 2064/1995); LISOS (RD Leg. 5/2000)',
    rule_statement: 'Las sanciones por infracciones en Seguridad Social se determinan en el procedimiento sancionador (ITSS/LISOS) y, si no se abonan, se integran como deuda recaudable por la TGSS.',
    corrective_rule: 'Sanciona ITSS, cobra la TGSS si no se paga.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-84',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Las mutuas colaboradoras que gestionan las contingencias profesionales estan obligadas a efectuar aportaciones para:',
    prompt_before_options: 'No son pensiones directas: sostienen lo comun del sistema.',
    correct: {
      text: 'Sostener los servicios comunes de la Seguridad Social.',
      explanation: 'Las mutuas colaboradoras en la gestion de contingencias profesionales deben aportar al sostenimiento de los servicios comunes, como las empresas autorizadas a colaborar en asistencia sanitaria e IT.',
    },
    distractors: [
      { text: 'Pagar directamente las pensiones de viudedad causadas.', trap_type: 'factual_misapplication', explanation: 'Las pensiones las concede la entidad gestora; las mutuas aportan a servicios comunes y responden en su caso del capital coste.', condition_if_correct: 'Si se preguntara por la gestion de la prestacion.' },
      { text: 'Financiar el mecanismo de equidad intergeneracional.', trap_type: 'wrong_legal_object', explanation: 'El MEI lo financian empresarios y trabajadores sobre la base por CC; no es el destino de estas aportaciones a servicios comunes.', condition_if_correct: 'Si la aportacion fuera finalista al MEI.' },
      { text: 'Sustituir a la TGSS en la liquidacion de cuotas del RG.', trap_type: 'conceptual_merger', explanation: 'La liquidacion de cuotas sigue siendo de la TGSS o del sujeto responsable segun el sistema; la mutua aporta a lo comun.', condition_if_correct: 'Si la mutua actuara como servicio comun liquidador.' },
    ],
    legal_basis: 'Art. 75 RGC (RD 2064/1995)',
    rule_statement: 'Estan obligadas a las aportaciones para servicios comunes las mutuas colaboradoras en contingencias profesionales y las empresas autorizadas a colaborar voluntariamente en asistencia sanitaria e IT por AT/EP, con coeficientes anuales fijados ministerialmente.',
    corrective_rule: 'Mutua colaboradora = aportacion a lo comun.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'generative_retrieval'],
  }),
  buildMcq({
    id: 'item-t4-85',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Las mutuas de accidentes de trabajo y enfermedades profesionales entregan a la TGSS su aportacion por reaseguro obligatorio como contraprestacion por:',
    prompt_before_options: 'Reasegurar no es lo mismo que aportar a servicios comunes.',
    correct: {
      text: 'Su cuota de responsabilidad en los riesgos reasegurados.',
      explanation: 'La aportacion es la contraprestacion a la cuota de responsabilidad de la mutua por las prestaciones derivadas de los riesgos objeto del reaseguro obligatorio.',
    },
    distractors: [
      { text: 'Cubrir el exceso de perdidas de conciertos facultativos.', trap_type: 'factual_misapplication', explanation: 'El exceso de perdidas sobre el limite obligatorio es el objeto del reaseguro facultativo, no del obligatorio.', condition_if_correct: 'Si se preguntara por el reaseguro facultativo.' },
      { text: 'Financiar los servicios comunes del sistema.', trap_type: 'conceptual_merger', explanation: 'Eso es la aportacion a servicios comunes de las mutuas colaboradoras, una obligacion distinta del reaseguro.', condition_if_correct: 'Si se confundiera con la aportacion a servicios comunes.' },
      { text: 'Reembolsar las ayudas empresariales de prejubilacion.', trap_type: 'wrong_legal_object', explanation: 'Las ayudas equivalentes a jubilacion anticipada las determina el Ministerio o la CCAA y las recauda la TGSS; no son el reaseguro.', condition_if_correct: 'Si se tratara de aportaciones por ayudas previas.' },
    ],
    legal_basis: 'Art. 79 RGC (RD 2064/1995)',
    rule_statement: 'Reaseguro obligatorio: las mutuas de AT/EP son responsables de las aportaciones a la TGSS, determinadas con el porcentaje ministerial sobre las cuotas de AT/EP por invalidez y muerte y supervivencia; el facultativo cubre el exceso de perdidas y lo liquida la TGSS.',
    corrective_rule: 'Obligatorio = cuota de riesgo; facultativo = exceso.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-86',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Una empresa financia ayudas equivalentes a la jubilacion anticipada de su plantilla hasta que cada trabajador alcanza la edad ordinaria. La determinacion de las aportaciones que debe ingresar corresponde a:',
    prompt_before_options: 'Determinar no es recaudar: el papel se reparte.',
    correct: {
      text: 'El Ministerio o el organo autonomico competente asumido.',
      explanation: 'La determinacion de las aportaciones por ayudas equivalentes a jubilaciones anticipadas o previas corresponde al Ministerio de Trabajo o al organo de la CCAA que hubiera asumido estas competencias.',
    },
    distractors: [
      { text: 'La TGSS, que ademas las recauda por apremio directo.', trap_type: 'rule_exception_swap', explanation: 'La TGSS recauda tras el traslado de la autoridad que concedio las ayudas, pero no las determina.', condition_if_correct: 'Si se preguntara solo por la recaudacion posterior.' },
      { text: 'El INSS, como entidad que concede la pension futura.', trap_type: 'wrong_competent_body', explanation: 'El INSS gestiona la pension de jubilacion, pero la determinacion de estas aportaciones empresariales es ministerial o autonomica.', condition_if_correct: 'Si se preguntara por la pension ordinaria.' },
      { text: 'La Inspeccion de Trabajo, al fiscalizar el plan.', trap_type: 'factual_misapplication', explanation: 'La ITSS vigila el cumplimiento, pero no determina el importe de las aportaciones por ayudas equivalentes.', condition_if_correct: 'Si se tratara de una sancion inspectora.' },
    ],
    legal_basis: 'Art. 88 RGC (RD 2064/1995)',
    rule_statement: 'Ayudas equivalentes a jubilacion anticipada: determinacion por el Ministerio o el organo autonomico competente; la autoridad concedente traslada las resoluciones a la TGSS, que recauda el importe.',
    corrective_rule: 'Determina Ministerio/CCAA; recauda la TGSS.',
    difficulty: 3,
    cognitive_operations: ['institutional_discrimination', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-87',
    cluster_id: 'cluster_otras_deudas_competencias',
    stem: 'Una entidad gestora tiene una contraprestacion impagada nacida de un contrato no administrativo, sin clausula expresa aplicable. Su liquidacion se efectua:',
    prompt_before_options: 'Aqui la URE no entra: es derecho privado, no apremio propio.',
    correct: {
      text: 'Segun el contrato y, en su defecto, el derecho privado aplicable.',
      explanation: 'Las contraprestaciones de contratos no administrativos se liquidan segun sus clausulas y, en defecto, conforme a las reglas civil, mercantil o laboral aplicables.',
    },
    distractors: [
      { text: 'Por reclamacion administrativa y apremio propio de la TGSS.', trap_type: 'rule_exception_swap', explanation: 'La norma prohibe expresamente que la TGSS reclame administrativamente o acuda a su apremio en estos contratos no administrativos.', condition_if_correct: 'Si el contrato fuera administrativo.' },
      { text: 'Siempre por el procedimiento sancionador de la ITSS.', trap_type: 'wrong_competent_body', explanation: 'El procedimiento sancionador es para infracciones, no para liquidar contraprestaciones contractuales impagadas.', condition_if_correct: 'Si el impago fuera una infraccion sancionable.' },
      { text: 'Como cuota del Regimen General del mes de vencimiento.', trap_type: 'conceptual_merger', explanation: 'No es una cuota de cotizacion mensual: es una contraprestacion contractual que sigue su propio regimen.', condition_if_correct: 'Si la contraprestacion fuera una cuota de Seguridad Social.' },
    ],
    legal_basis: 'Art. 87.2 RGC (RD 2064/1995)',
    rule_statement: 'Contraprestaciones e indemnizaciones de contratos no administrativos: liquidacion segun clausulas y, en su defecto, derecho civil/mercantil/laboral, sin reclamacion administrativa ni apremio propio de la TGSS.',
    corrective_rule: 'Contrato privado impagado: nada de apremio TGSS.',
    difficulty: 4,
    cognitive_operations: ['exception_detection', 'institutional_discrimination'],
  }),
  // ---------------------------------------------------------------------
  // 88-95. Variantes TEST 4 y supuesto practico 14-12 (base y tipos)
  // ---------------------------------------------------------------------
  buildMcq({
    id: 'item-t4-88',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una empresa entrega definitivamente un vehiculo a un trabajador para su uso particular. Conforme a la valoracion tributaria aplicable en cotizacion, la retribucion en especie se valora por:',
    prompt_before_options: 'Entrega es titularidad mas uso: el todo, no un uso parcial.',
    correct: {
      text: 'El coste de adquisicion para el pagador, tributos incluidos.',
      explanation: 'La entrega del vehiculo se valora por el coste de adquisicion para el pagador, incluidos los tributos que grave la entrega.',
    },
    distractors: [
      { text: 'El 20 % anual del coste de adquisicion del vehiculo propio.', trap_type: 'familiar_wording_trap', explanation: 'Ese 20 % anual es la valoracion del uso cuando el vehiculo es propiedad del pagador, no de la entrega definitiva.', condition_if_correct: 'Si solo se cediera el uso de un vehiculo propio.' },
      { text: 'El 20 % del valor de mercado del vehiculo nuevo.', trap_type: 'rule_exception_swap', explanation: 'Ese porcentaje valora el uso cuando el vehiculo no es propiedad del pagador, no la entrega en propiedad.', condition_if_correct: 'Si el uso fuera de un vehiculo no propiedad del pagador.' },
      { text: 'El coste de adquisicion, pero sin incluir tributo alguno.', trap_type: 'partial_rule_accuracy', explanation: 'La entrega se valora con los tributos incluidos en el coste para el pagador, como el IVA soportado.', condition_if_correct: 'Si la norma excluyera los tributos de la valoracion.' },
    ],
    legal_basis: 'Art. 43 Ley 35/2006; art. 147 TRLGSS',
    rule_statement: 'Vehiculo: entrega en propiedad, coste de adquisicion del pagador incluidos tributos; uso siendo propiedad del pagador, 20 % anual de ese coste; uso no siendo propiedad, 20 % del valor de mercado del vehiculo nuevo.',
    corrective_rule: 'Entrega = todo el coste con tributos; uso = 20 %.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-89',
    cluster_id: 'cluster_tipos_cotizacion',
    confusion_pair_id: 'pair_base_minima_vs_tope',
    stem: 'Con caracter general, el tope maximo unico de la base de cotizacion para cada ano lo establece:',
    prompt_before_options: 'Responda segun la norma, no segun la practica de estos anos.',
    correct: {
      text: 'La Ley de Presupuestos Generales del Estado.',
      explanation: 'El art. 148.1 TRLGSS fija el tope maximo unico, para todas las actividades, categorias y contingencias, en la correspondiente Ley de Presupuestos Generales del Estado.',
    },
    distractors: [
      { text: 'El real decreto anual que fija el Salario Minimo.', trap_type: 'wrong_legal_object', explanation: 'El RD del SMI fija el salario minimo interprofesional, no el tope maximo unico de las bases.', condition_if_correct: 'Si se preguntara por el tope minimo via SMI mas un sexto.' },
      { text: 'La orden que desarrolla las normas de afiliacion.', trap_type: 'wrong_competent_body', explanation: 'La orden de cotizacion actualiza bases y tipos, pero la regla general del art. 148.1 remite a la LPGE.', condition_if_correct: 'Si se preguntara por el desarrollo anual de la orden.' },
      { text: 'Ninguna norma: lo fija libremente cada empresa.', trap_type: 'overbroad_statement', explanation: 'El tope es unico para todo el sistema y lo establece una norma anual, no la voluntad empresarial.', condition_if_correct: 'Si el tope fuera disponible por las partes.' },
    ],
    legal_basis: 'Art. 148.1 TRLGSS',
    rule_statement: 'Regla general (art. 148.1): el tope maximo unico anual lo establece la LPGE; en 2026 se aplica por prorroga y con el RDL 3/2026 hasta la aprobacion de la LPGE de 2026.',
    corrective_rule: 'Tope maximo general: LPGE de cada ano.',
    difficulty: 2,
    cognitive_operations: ['institutional_discrimination', 'generative_retrieval'],
  }),
  buildMcq({
    id: 'item-t4-90',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    confusion_pair_id: 'pair_retribucion_vs_compensacion_gastos',
    stem: 'Maria reside en Malaga y su centro habitual de trabajo esta en Estepona. Percibe 120 EUR mensuales como plus de transporte para ese desplazamiento diario habitual. Esa cantidad:',
    prompt_before_options: 'Plus salarial no es reembolso de gasto: nombres parecidos, destinos opuestos.',
    correct: {
      text: 'Computa integra en la base: es retribucion salarial.',
      explanation: 'El plus de transporte habitual es una percepcion retributiva por el trabajo; no es la asignacion compensatoria de gastos de locomocion en lugar distinto al centro habitual.',
    },
    distractors: [
      { text: 'No computa, como la locomocion extraordinaria justificada.', trap_type: 'conceptual_merger', explanation: 'Confunde el plus retributivo con la compensacion de gastos: esta ultima excluye en desplazamiento fuera del centro habitual, no en el trayecto normal.', condition_if_correct: 'Si fuera una asignacion por un viaje extraordinario a otro municipio.' },
      { text: 'Computa solo el exceso sobre 0,26 EUR por kilometro.', trap_type: 'numeric_substitution', explanation: 'El limite de 0,26 EUR/km rige para compensar gastos con medio propio en lugar distinto; el plus habitual computa integro.', condition_if_correct: 'Si la empresa compensara kilometros de un desplazamiento extraordinario.' },
      { text: 'No computa si la empresa lo justifica con una factura.', trap_type: 'exception_ignored', explanation: 'La factura justifica la exclusion de la asignacion de locomocion con transporte publico en lugar distinto, no de un plus salarial.', condition_if_correct: 'Si se tratara de gastos de transporte publico justificados.' },
    ],
    legal_basis: 'Art. 147.1 y 147.2.a-b TRLGSS; art. 23.2.A RGC (RD 2064/1995)',
    rule_statement: 'El plus de transporte por el desplazamiento habitual es retribucion computable integra; solo se excluyen las asignaciones para gastos de locomocion cuando el trabajo se realiza fuera del centro habitual en lugar distinto, en los terminos del art. 147.2.',
    corrective_rule: 'Plus habitual = salario; locomocion extraordinaria = compensacion.',
    difficulty: 4,
    cognitive_operations: ['micro_discrimination', 'application'],
  }),
  buildMcq({
    id: 'item-t4-91',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    confusion_pair_id: 'pair_retribucion_vs_compensacion_gastos',
    stem: 'Maria, con domicilio en Malaga y centro habitual en Estepona, pernocta por trabajo en la propia Malaga y la empresa le abona 50 EUR documentados en concepto de estancia. Esa cantidad:',
    prompt_before_options: 'La exclusion exige municipio distinto del centro Y del domicilio.',
    correct: {
      text: 'Computa en la base: no hay gasto en municipio distinto.',
      explanation: 'Los gastos de estancia solo quedan fuera si se generan en municipio distinto del lugar del trabajo habitual y del que constituya la residencia habitual.',
    },
    distractors: [
      { text: 'No computa integra: toda estancia documentada se excluye.', trap_type: 'overbroad_statement', explanation: 'Documentarla no basta: Malaga es su domicilio habitual, luego no concurre el municipio distinto que exige la exclusion.', condition_if_correct: 'Si pernoctara en un municipio distinto del centro y del domicilio.' },
      { text: 'Computa solo el exceso sobre 53,34 EUR diarios.', trap_type: 'partial_rule_accuracy', explanation: 'Ese limite es el de la manutencion con pernocta, no el de la estancia, que se excluye justificada en municipio distinto.', condition_if_correct: 'Si la cantidad fuera de manutencion con pernocta.' },
      { text: 'No computa hasta 26,67 EUR, como viaje sin pernocta.', trap_type: 'numeric_substitution', explanation: 'Hay pernocta y la partida es de estancia; el limite sin pernocta de 26,67 EUR es de manutencion, no aplicable aqui.', condition_if_correct: 'Si fuera manutencion abonada sin pernocta.' },
    ],
    legal_basis: 'Art. 147.2.b TRLGSS; art. 23.2.A RGC (RD 2064/1995)',
    rule_statement: 'Estancia y manutencion solo se excluyen, en los terminos reglamentarios, si se generan en municipio distinto del trabajo habitual y de la residencia; en el propio domicilio habitual no hay gasto compensable y la cantidad computa como retribucion.',
    corrective_rule: 'Mismo municipio que domicilio: computa.',
    difficulty: 4,
    cognitive_operations: ['application', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-92',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una empresa paga 2.000 EUR por un curso de inteligencia artificial a un carpintero, sin relacion con las funciones de carpinteria que desempena. Sea oficial o no el estudio, esa cantidad:',
    prompt_before_options: 'La pregunta no es oficial o no: es vinculado o no al puesto.',
    correct: {
      text: 'Computa en la base como retribucion al trabajador.',
      explanation: 'Al no venir exigido por el desarrollo de sus actividades ni estar vinculado a las caracteristicas del puesto, no concurre la exclusion de los gastos de estudio y la cantidad es retribucion computable.',
    },
    distractors: [
      { text: 'No computa por ser un gasto de estudio del personal.', trap_type: 'overbroad_statement', explanation: 'La exclusion solo alcanza a los estudios exigidos por la actividad o vinculados a las caracteristicas del puesto.', condition_if_correct: 'Si el curso estuviera vinculado a la carpinteria que desempena.' },
      { text: 'No computa si el curso carece de titulo oficial.', trap_type: 'factual_misapplication', explanation: 'El caracter oficial o no oficial del estudio es irrelevante: el criterio legal es la vinculacion con el desempeno.', condition_if_correct: 'Si la norma exigiera titulo oficial para computar.' },
      { text: 'Computa solo si la empresa la califica de gratificacion.', trap_type: 'partial_rule_accuracy', explanation: 'Manda la vinculacion objetiva con el puesto, no la etiqueta que la empresa ponga a la entrega.', condition_if_correct: 'Si la calificacion empresarial fuera el criterio legal.' },
    ],
    legal_basis: 'Art. 147.2.d TRLGSS',
    rule_statement: 'No computan las asignaciones para estudios dirigidos a actualizacion, capacitacion o reciclaje cuando vengan exigidos por la actividad o vinculados al puesto; si no hay vinculacion, la cantidad computa como retribucion, con independencia de su oficialidad.',
    corrective_rule: 'Vinculado al puesto: fuera. Sin vinculo: dentro.',
    difficulty: 4,
    cognitive_operations: ['application', 'micro_discrimination'],
  }),
  buildMcq({
    id: 'item-t4-93',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Una empresa mejora voluntariamente la prestacion por nacimiento y cuidado de menor de su plantilla. Esa mejora, frente a la mejora voluntaria de incapacidad temporal:',
    prompt_before_options: 'Todas las mejoras computan... salvo una excepcion con nombre propio.',
    correct: {
      text: 'Computa en su totalidad en la base de cotizacion.',
      explanation: 'Las mejoras de prestaciones de Seguridad Social concedidas por la empresa computan en su totalidad, con la excepcion de la mejora de la incapacidad temporal.',
    },
    distractors: [
      { text: 'Tambien queda excluida, como toda mejora voluntaria.', trap_type: 'overbroad_statement', explanation: 'La exclusion es solo para la mejora de incapacidad temporal; las demas mejoras empresariales computan integras.', condition_if_correct: 'Si la mejora fuera de la prestacion de IT.' },
      { text: 'Computa solo durante los tres primeros dias de disfrute.', trap_type: 'numeric_substitution', explanation: 'Los tres primeros dias responden a otro supuesto de IT; la mejora de nacimiento y cuidado no tiene ese limite temporal.', condition_if_correct: 'Si se hablara del abono empresarial ordinario en IT comun.' },
      { text: 'No computa si la paga directamente la propia empresa.', trap_type: 'factual_misapplication', explanation: 'Que la pague la empresa es precisamente la nota de la mejora computable; lo excluido es solo la mejora de IT.', condition_if_correct: 'Si la mejora la abonara un tercero ajeno al empleo.' },
    ],
    legal_basis: 'Art. 147.2.d TRLGSS; art. 23.1.a RGC (RD 2064/1995)',
    rule_statement: 'Las mejoras empresariales de prestaciones computan en su totalidad salvo la mejora voluntaria de incapacidad temporal, que no computa; la mejora de nacimiento y cuidado computa integra.',
    corrective_rule: 'Mejora IT = fuera; demas mejoras = dentro.',
    difficulty: 3,
    cognitive_operations: ['micro_discrimination', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-94',
    cluster_id: 'cluster_base_cotizacion_conceptos',
    stem: 'Por un desplazamiento laboral a un municipio distinto del centro y del domicilio, la empresa abona 20 EUR de aparcamiento y 10 EUR de peaje sin justificar ninguno de los dos gastos. Ambas cantidades:',
    prompt_before_options: 'Justificado se excluye; sin justificar, entra.',
    correct: {
      text: 'Computan en la base por no estar justificadas.',
      explanation: 'Los gastos de peaje y aparcamiento vinculados a la locomocion solo quedan fuera si se justifican; sin justificante no hay compensacion acreditable y computan como retribucion.',
    },
    distractors: [
      { text: 'No computan nunca: son gastos de locomocion.', trap_type: 'overbroad_statement', explanation: 'La exclusion exige gasto acreditado en desplazamiento extraordinario; sin justificar no opera.', condition_if_correct: 'Si ambos gastos estuvieran debidamente justificados.' },
      { text: 'No computan si constan en la nomina del propio mes.', trap_type: 'factual_misapplication', explanation: 'Figurar en nomina no sustituye la justificacion documental del gasto que exige la exclusion.', condition_if_correct: 'Si la nomina por si sola acreditara el gasto.' },
      { text: 'Computa el aparcamiento, pero nunca computa el peaje.', trap_type: 'partial_rule_accuracy', explanation: 'Ambos siguen la misma regla: justificados se excluyen y no justificados computan, sin distincion entre uno y otro.', condition_if_correct: 'Si el peaje estuviera justificado y el aparcamiento no.' },
    ],
    legal_basis: 'Art. 147.2.b TRLGSS; art. 23.2.A.2.b RGC (RD 2064/1995)',
    rule_statement: 'Peaje y aparcamiento de locomocion extraordinaria solo se excluyen si se justifican (como el transporte publico con factura); sin justificante computan en la base.',
    corrective_rule: 'Sin justificante no hay exclusion: computan.',
    difficulty: 3,
    cognitive_operations: ['application', 'exception_detection'],
  }),
  buildMcq({
    id: 'item-t4-95',
    cluster_id: 'cluster_tipos_cotizacion',
    confusion_pair_id: 'pair_cc_vs_cp',
    stem: 'En un mes, una trabajadora con BCxCC de 2.000 EUR percibe 50 EUR por horas extraordinarias motivadas por fuerza mayor. Esas horas:',
    prompt_before_options: 'Doble efecto: una base y un tipo adicional.',
    correct: {
      text: 'Suman solo a BCxCP y soportan un adicional del 14 %.',
      explanation: 'Las horas extraordinarias quedan excluidas de la BCxCC y suman a la BCxCP, con cotizacion adicional del 14 % cuando son motivadas por fuerza mayor.',
    },
    distractors: [
      { text: 'Suman a ambas bases sin cotizacion adicional alguna.', trap_type: 'conceptual_merger', explanation: 'Ese es el tratamiento de las horas complementarias del tiempo parcial, no de las extraordinarias.', condition_if_correct: 'Si fueran horas complementarias pactadas.' },
      { text: 'Suman solo a BCxCP con un adicional del 28,30 %.', trap_type: 'numeric_substitution', explanation: 'El 28,30 % es el adicional de las horas extraordinarias que no son de fuerza mayor; las de fuerza mayor tributan al 14 %.', condition_if_correct: 'Si las horas no fueran motivadas por fuerza mayor.' },
      { text: 'Quedan excluidas de toda base por ser de fuerza mayor.', trap_type: 'exception_ignored', explanation: 'La fuerza mayor no excluye las horas de la BCxCP: las suma y les aplica el tipo adicional reducido del 14 %.', condition_if_correct: 'Si la fuerza mayor retribuida no computara en ninguna base.' },
    ],
    legal_basis: 'Art. 149 TRLGSS; art. 5 Orden PJC/297/2026',
    rule_statement: 'Horas extraordinarias: excluidas de BCxCC, incluidas en BCxCP, con cotizacion adicional no computable para la base reguladora: 14 % (12 empresa + 2 trabajador) si son de fuerza mayor y 28,30 % (23,60 + 4,70) en el resto.',
    corrective_rule: 'Fuerza mayor: solo CP y adicional del 14 %.',
    difficulty: 3,
    cognitive_operations: ['application', 'numeric_precision'],
  }),
];
