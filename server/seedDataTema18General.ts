/**
 * Seed data for Temario General - Tema 18:
 * "Procedimientos de impugnación y revisión de las resoluciones
 * administrativas" — LOTE 1 (clase del 10-12-2026: recursos administrativos
 * y revisión de oficio, arts. 106 a 126 de la Ley 39/2015).
 *
 * FUENTE DE VERDAD:
 *  - Ley 39/2015, arts. 106 a 126 y 21.3/24.1, texto consolidado
 *    BOE-A-2015-10565 (consultado el 2026-12-15).
 *  - Carpeta del tema `GENERAL/Tema 18 general/`: diapositivas (31 pp.) y
 *    transcripción de la clase del 10-12-2026 (`resumen clase 10-12-2026
 *    T18G.txt` en la misma carpeta).
 *
 * ALCANCE: lote 1 solo con respaldo de clase para los arts. 112-126
 * (recursos) y 106-111 (revisión de oficio). El bloque contencioso-
 * administrativo (Ley 29/1998, diapositivas 18-31) NO se impartió en esta
 * clase y queda diferido a un lote 2 cuando se imparta, salvo el plazo de
 * 2 meses del art. 46 LJCA anticipado al explicar la lesividad.
 *
 * AVISOS DE RIGOR (§7 del resumen), NO codificados como clave:
 *  - Opinión del profesor sobre el art. 116.a («lo quitaría»): el texto
 *    vigente lo mantiene; ningún ítem lo codifica.
 *  - Fechas del ejemplo oral de la lesividad, corregidas sobre la marcha:
 *    se codifica la regla de doble plazo, no las fechas concretas.
 *  - «1 año» de prescripción en el ejemplo de revocación del profesor:
 *    es el ejemplo sancionador, no el plazo general del art. 109.1.
 *  - Plazo de 3 meses para rectificar errores: supletorio del art. 21.3
 *    aplicado por el profesor, no literal del art. 109.2.
 *  - Repasos del Tema 17 (art. 56, ejecutividad sancionadora del 90.3,
 *    actos no cualificados): no se codifican como Tema 18.
 *
 * Autoría: 24 ítems MCQ estándar, añadidos al final de `seedItems` para que
 * `rebalanceCanonicalMcqOptions` asigne la posición canónica sin alterar los
 * bancos anteriores. Todas las claves se escriben en A; el rebalanceo
 * distribuye las posiciones de muestra.
 */

import {
  Topic,
  SourceChunk,
  Atom,
  Cluster,
  ConfusionPair,
  Item,
  MCQOption,
  TrapType,
  CognitiveOperation,
} from '../src/types.ts';

const TOPIC = 'topic_procedimiento_tema_18';
const now = '2026-12-15T00:00:00Z';

export const seedTopicTema18General: Topic = {
  id: TOPIC,
  name: 'Procedimiento Administrativo - Tema 18: Impugnación y revisión de las resoluciones administrativas',
  description:
    'TEMARIO GENERAL, lote 1 (clase del 10-12-2026): recursos administrativos (arts. 112-126 Ley 39/2015: fin de la vía administrativa, alzada, reposición potestativa, revisión extraordinaria, contenido, inadmisión, suspensión y resolución) y revisión de oficio (arts. 106-111: nulidad, lesividad, rectificación, revocación y competencia en la AGE). El bloque contencioso-administrativo (Ley 29/1998) no se impartió en esta clase y está diferido.',
  source_file: 'resumen clase 10-12-2026 T18G.txt',
  status: 'active',
  created_at: now,
  updated_at: now,
};

export const seedSourceChunksTema18General: SourceChunk[] = [
  {
    id: 'chunk_t18g_1',
    topic_id: TOPIC,
    page_number: 6,
    article_reference: 'Arts. 112 y 114.1 LPAC',
    raw_text: 'Contra las resoluciones y los actos de trámite cualificados cabe recurso administrativo, fundado en nulidad o anulabilidad. No cabe recurso contra las disposiciones de carácter general. Las leyes pueden sustituir la alzada por reclamación, mediación, arbitraje o conciliación ante órganos no sometidos a instrucciones jerárquicas. El art. 114.1 enumera los supuestos que siempre ponen fin a la vía administrativa, sea quien sea el órgano que dicta el acto: resoluciones de alzada, resoluciones de los procedimientos del 112.2, órganos sin superior jerárquico salvo que una ley diga lo contrario, acuerdos finalizadores, responsabilidad patrimonial, complementarios sancionadores y cláusula residual legal o reglamentaria.',
    summary: 'Objeto de los recursos y supuestos del 114.1 que siempre cierran la vía administrativa.',
    order_index: 1,
  },
  {
    id: 'chunk_t18g_2',
    topic_id: TOPIC,
    page_number: 8,
    article_reference: 'Art. 114.2 LPAC',
    raw_text: 'En el ámbito estatal también ponen fin a la vía administrativa los actos de los miembros y órganos del Gobierno, los de Ministros y Secretarios de Estado en ejercicio de sus competencias, los de órganos directivos con nivel de Director general o superior solo en materia de personal, y en los organismos públicos los de sus máximos órganos de dirección, salvo que por ley se establezca otra cosa. El subdirector general queda por debajo del umbral de nivel.',
    summary: 'Supuestos del 114.2 que cierran la vía por el órgano que dicta el acto.',
    order_index: 2,
  },
  {
    id: 'chunk_t18g_3',
    topic_id: TOPIC,
    page_number: 1,
    article_reference: 'Arts. 121-124 LPAC',
    raw_text: 'La alzada se interpone en un mes si el acto es expreso y en cualquier momento desde el día siguiente si es presunto; la resuelve el superior jerárquico en tres meses, con desestimación presunta salvo el doble silencio del art. 24.1. Si se presenta ante el órgano que dictó el acto, este lo remite en diez días con informe y expediente completo. La reposición es potestativa, la resuelve el mismo órgano en un mes y hay que esperar a su resolución o desestimación antes de acudir a la jurisdicción. Contra la resolución de la alzada no cabe otro recurso salvo la revisión extraordinaria.',
    summary: 'Alzada y reposición: interposición, órgano competente, plazos y silencio.',
    order_index: 3,
  },
  {
    id: 'chunk_t18g_4',
    topic_id: TOPIC,
    page_number: 4,
    article_reference: 'Arts. 125 y 126 LPAC',
    raw_text: 'El recurso extraordinario de revisión solo procede contra actos firmes y por cuatro causas tasadas: error de hecho de los propios documentos, documentos posteriores de valor esencial, documentos o testimonios falsos declarados por sentencia firme que influyeron esencialmente, y conducta punible declarada por sentencia firme. La primera causa prescribe a los cuatro años y las demás a los tres meses; se resuelve en tres meses y el silencio es desestimatorio. El órgano puede inadmitir motivadamente sin dictamen si falta causa o ya se desestimaron otros sustancialmente iguales, y debe pronunciarse sobre procedencia y fondo.',
    summary: 'Causas tasadas, plazos e inadmisión del recurso extraordinario de revisión.',
    order_index: 4,
  },
  {
    id: 'chunk_t18g_5',
    topic_id: TOPIC,
    page_number: 9,
    article_reference: 'Arts. 115-119 LPAC',
    raw_text: 'El escrito de recurso contiene identificación del recurrente, acto recurrido y razón de impugnación, lugar, fecha, firma y medio de notificación, órgano destinatario con su código y particularidades específicas; el error de calificación no obsta si se deduce el verdadero carácter, y quien causó un vicio no puede alegarlo. Son causas de inadmisión la incompetencia con remisión, la falta de legitimación, la insusceptibilidad del acto, el plazo transcurrido y la falta manifiesta de fundamento. Recurrir no suspende la ejecución, salvo suspensión acordada por perjuicios irreparables o nulidad, entendida concedida si en un mes no hay resolución expresa. Los hechos nuevos se ponen de manifiesto por diez a quince días y la resolución no puede agravar la situación inicial del recurrente.',
    summary: 'Contenido, inadmisión, suspensión, audiencia y resolución de los recursos.',
    order_index: 5,
  },
  {
    id: 'chunk_t18g_6',
    topic_id: TOPIC,
    page_number: 14,
    article_reference: 'Arts. 106-111 LPAC',
    raw_text: 'La revisión de oficio de actos nulos puede iniciarse en cualquier momento, de oficio o a solicitud, con dictamen favorable; la de disposiciones nulas, solo de oficio. El plazo de seis meses produce caducidad si se inició de oficio y desestimación si a solicitud. La lesividad de actos anulables favorables exige audiencia, no puede acordarse pasados cuatro años desde que se dictó el acto, caduca a los seis meses de iniciada y no es recurrible; la Administración acude después al contencioso en dos meses. Los errores se rectifican en cualquier momento y los actos de gravamen se revocan mientras no prescriban. En la AGE revisa hacia arriba: Consejo de Ministros lo suyo y lo de los Ministros, estos lo de Secretarios de Estado y directivos no adscritos a Secretaría de Estado, y los Secretarios de Estado lo de sus dependientes; en organismos públicos, el órgano de adscripción revisa al máximo rector y este a sus dependientes.',
    summary: 'Nulidad, lesividad, rectificación, revocación y competencia para revisar de oficio.',
    order_index: 6,
  },
];

export const seedClustersTema18General: Cluster[] = [
  {
    id: 'cluster_t18g_fin_via',
    topic_id: TOPIC,
    name: 'Objeto de los recursos y fin de la vía administrativa',
    type: 'classification',
    priority: 'critical',
    description: 'Arts. 112 y 114 LPAC: actos recurribles, disposiciones generales sin recurso administrativo, sustitución sectorial de la alzada y distinción entre el 114.1 (siempre fin de vía) y el 114.2 (fin de vía por el órgano).',
  },
  {
    id: 'cluster_t18g_alzada_reposicion',
    topic_id: TOPIC,
    name: 'Alzada y reposición: órganos, plazos y doble silencio',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 121 a 124 LPAC: interposición ante el autor o el competente, remisión en diez días, plazos de un mes o cualquier momento según el acto sea expreso o presunto, resolución en tres meses o en un mes, carácter potestativo de la reposición y doble silencio del art. 24.1.',
  },
  {
    id: 'cluster_t18g_revision_extraordinaria',
    topic_id: TOPIC,
    name: 'Recurso extraordinario de revisión',
    type: 'classification',
    priority: 'critical',
    description: 'Arts. 125 y 126 LPAC: cuatro causas tasadas contra actos firmes, plazos de cuatro años o tres meses para interponer, resolución en tres meses con silencio desestimatorio, inadmisión sin dictamen e pronunciamiento sobre procedencia y fondo.',
  },
  {
    id: 'cluster_t18g_tramite_resolucion',
    topic_id: TOPIC,
    name: 'Tramitación y resolución de los recursos',
    type: 'procedural',
    priority: 'high',
    description: 'Arts. 115 a 119 LPAC: contenido del escrito y error de calificación, causas de inadmisión, suspensión de la ejecución y su silencio positivo de un mes, audiencia por hechos nuevos de diez a quince días, congruencia y no agravación.',
  },
  {
    id: 'cluster_t18g_revision_oficio',
    topic_id: TOPIC,
    name: 'Revisión de oficio de disposiciones y actos',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 106 a 111 LPAC: nulidad de actos y disposiciones con su distinta iniciativa, lesividad con doble plazo de cuatro años y seis meses, rectificación de errores, revocación de actos de gravamen y competencia revisora en la AGE.',
  },
];

export const seedConfusionPairsTema18General: ConfusionPair[] = [
  {
    id: 'pair_t18g_fin_via_1141_vs_1142',
    topic_id: TOPIC,
    concept_a: 'Fin de vía siempre (art. 114.1)',
    concept_b: 'Fin de vía por el órgano (art. 114.2)',
    discriminating_cue: 'En el 114.1 manda el tipo de acto o procedimiento y da igual el órgano; en el 114.2 manda quién dicta el acto, y el «salvo ley» solo aparece en la falta de superior del 114.1.c y en los máximos órganos de organismos del 114.2.d.',
    common_trap: 'Extender el «siempre» del ministro a todo acto de un organismo público, o exigir un reglamento donde solo cabe una ley.',
    legal_basis_a: 'Art. 114.1 LPAC',
    legal_basis_b: 'Art. 114.2 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t18g_alzada_vs_reposicion',
    topic_id: TOPIC,
    concept_a: 'Recurso de alzada (arts. 121-122)',
    concept_b: 'Recurso potestativo de reposición (arts. 123-124)',
    discriminating_cue: 'La alzada la resuelve el superior jerárquico en tres meses y es paso previo obligatorio; la reposición la resuelve el mismo órgano en un mes y es potestativa frente al contencioso directo.',
    common_trap: 'Intercambiar órgano y plazo de resolución entre ambos recursos.',
    legal_basis_a: 'Arts. 121 y 122 LPAC',
    legal_basis_b: 'Arts. 123 y 124 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t18g_expreso_vs_presunto',
    topic_id: TOPIC,
    concept_a: 'Acto expreso recurrido',
    concept_b: 'Acto presunto por silencio',
    discriminating_cue: 'Contra el expreso hay un mes cerrado de interposición; contra el presunto cabe recurrir en cualquier momento desde el día siguiente al silencio, mientras la Administración siga obligada a resolver.',
    common_trap: 'Aplicar el mes cerrado también a la desestimación por silencio.',
    legal_basis_a: 'Arts. 122.1 y 124.1 LPAC',
    legal_basis_b: 'Arts. 122.1 y 124.1 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t18g_inadmision_vs_desestimacion',
    topic_id: TOPIC,
    concept_a: 'Inadmisión del recurso (art. 116)',
    concept_b: 'Desestimación en el fondo (art. 119)',
    discriminating_cue: 'La inadmisión no entra en el fondo por causas tasadas como la falta manifiesta de fundamento; la desestimación sí examina las pretensiones y las rechaza.',
    common_trap: 'Llamar desestimación a un archivo sin estudio de las alegaciones.',
    legal_basis_a: 'Art. 116 LPAC',
    legal_basis_b: 'Art. 119 LPAC',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t18g_nulidad_vs_lesividad',
    topic_id: TOPIC,
    concept_a: 'Revisión de actos nulos (art. 106)',
    concept_b: 'Declaración de lesividad de actos anulables (art. 107)',
    discriminating_cue: 'La nulidad la declara la propia Administración y elimina el acto; la lesividad solo habilita a la Administración para demandar ante el contencioso, y el acto sigue vigente hasta la sentencia.',
    common_trap: 'Creer que declarar lesivo deja sin efecto el acto o que es recurrible.',
    legal_basis_a: 'Art. 106 LPAC',
    legal_basis_b: 'Art. 107 LPAC',
    severity: 'critical',
    status: 'validated',
  },
];

export const seedAtomsTema18General: Atom[] = [
  {
    id: 'atom-t18g-1',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Cierran la vía sea quien sea el órgano. El art. 114.1 LPAC enumera los actos que siempre ponen fin a la vía administrativa, con independencia del órgano que los dicta, y por tanto llevan a la reposición potestativa o al contencioso directo.',
    legal_basis: 'Art. 114.1 LPAC',
    cluster_id: 'cluster_t18g_fin_via',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-2',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Sin recurso administrativo. El art. 112.4 LPAC dispone que contra las disposiciones administrativas de carácter general no cabe recurso en vía administrativa; su impugnación corresponde al orden contencioso-administrativo.',
    legal_basis: 'Art. 112.4 LPAC',
    cluster_id: 'cluster_t18g_fin_via',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-3',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Solo el personal abre esa puerta. El art. 114.2.c LPAC hace que los actos de órganos directivos de nivel de Director general o superior pongan fin a la vía únicamente en materia de personal, nivel que el subdirector general no alcanza.',
    legal_basis: 'Art. 114.2.c LPAC',
    cluster_id: 'cluster_t18g_fin_via',
    tags: ['tema18', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t18g-4',
    topic_id: TOPIC,
    atom_type: 'deadline',
    text: 'Diez días para remitir, no para resolver. El art. 121 LPAC obliga al órgano que dictó el acto, si la alzada se presentó ante él, a remitirla en diez días al competente con su informe y copia completa y ordenada del expediente.',
    legal_basis: 'Art. 121 LPAC',
    cluster_id: 'cluster_t18g_alzada_reposicion',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-5',
    topic_id: TOPIC,
    atom_type: 'deadline',
    text: 'Contra el silencio no hay mes cerrado. Los arts. 122.1 y 124.1 LPAC permiten interponer alzada o reposición en cualquier momento a partir del día siguiente a producirse el silencio, porque la Administración sigue obligada a resolver y notificar.',
    legal_basis: 'Arts. 122.1 y 124.1 LPAC',
    cluster_id: 'cluster_t18g_alzada_reposicion',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-6',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Segundo silencio estimatorio en la alzada. El art. 24.1.p3 LPAC entiende estimado el recurso de alzada interpuesto contra una desestimación por silencio si vence su plazo sin resolución, salvo en las materias de silencio negativo del propio art. 24.',
    legal_basis: 'Art. 24.1 LPAC',
    cluster_id: 'cluster_t18g_alzada_reposicion',
    tags: ['tema18', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t18g-7',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Cuatro causas tasadas y acto firme. El art. 125.1 LPAC solo permite el recurso extraordinario de revisión por error de hecho documental, documentos posteriores esenciales, falsedad declarada por sentencia firme o conducta punible declarada por sentencia firme.',
    legal_basis: 'Art. 125.1 LPAC',
    cluster_id: 'cluster_t18g_revision_extraordinaria',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-8',
    topic_id: TOPIC,
    atom_type: 'deadline',
    text: 'Cuatro años o tres meses para interponer la revisión extraordinaria. El art. 125.2 LPAC fija cuatro años desde la notificación para el error de hecho y tres meses desde el conocimiento o la firmeza para las demás causas; la resolución sigue el plazo de tres meses del art. 126.4.',
    legal_basis: 'Arts. 125.2 y 126.4 LPAC',
    cluster_id: 'cluster_t18g_revision_extraordinaria',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-9',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Recurrir no suspende por regla general. El art. 117.1 LPAC dispone que la interposición de cualquier recurso no suspende la ejecución del acto impugnado, salvo que una disposición establezca lo contrario.',
    legal_basis: 'Art. 117.1 LPAC',
    cluster_id: 'cluster_t18g_tramite_resolucion',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-10',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'En ningún caso puede agravarse al recurrente. El art. 119.3 LPAC exige congruencia con las peticiones del recurrente y prohíbe que la resolución del recurso empeore su situación inicial, aunque decida cuestiones no alegadas oyéndole antes.',
    legal_basis: 'Art. 119.3 LPAC',
    cluster_id: 'cluster_t18g_tramite_resolucion',
    tags: ['tema18', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t18g-11',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Las disposiciones nulas solo se revisan de oficio. El art. 106.2 LPAC reserva la declaración de nulidad de las disposiciones administrativas a la iniciativa propia, mientras los actos del 106.1 también pueden pedirse por el interesado.',
    legal_basis: 'Art. 106.2 LPAC',
    cluster_id: 'cluster_t18g_revision_oficio',
    tags: ['tema18', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t18g-12',
    topic_id: TOPIC,
    atom_type: 'deadline',
    text: 'Cuatro años desde el dictado, seis meses de caducidad. El art. 107.2 LPAC prohíbe declarar la lesividad pasados cuatro años desde que se dictó el acto y el 107.3 hace caducar el procedimiento a los seis meses de iniciado sin declaración.',
    legal_basis: 'Arts. 107.2 y 107.3 LPAC',
    cluster_id: 'cluster_t18g_revision_oficio',
    tags: ['tema18', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
];

type OptionSpec = { text: string; trap: TrapType; why: string };

type Question = {
  stem: string;
  prompt: string;
  key: 'A' | 'B' | 'C' | 'D';
  correct: { text: string; rule: string };
  distractors: [OptionSpec, OptionSpec, OptionSpec];
  legal: string;
  cluster: string;
  pair?: string;
  difficulty: number;
};

const questionBank: Question[] = [
  // 1
  {
    stem: 'Una resolución pone fin a un procedimiento de responsabilidad patrimonial. ¿Qué efecto tiene esa procedencia sobre la vía administrativa?',
    prompt: 'Recuerda que en el art. 114.1 el tipo de procedimiento manda sobre el órgano que dicta el acto.',
    key: 'A',
    correct: {
      text: 'Pone fin a la vía administrativa, la dicte el órgano que la dicte.',
      rule: 'El art. 114.1 LPAC enumera los supuestos que siempre ponen fin a la vía administrativa sea quien sea el órgano que dicta el acto: entre ellos, la resolución administrativa de los procedimientos de responsabilidad patrimonial (letra e) y la de los complementarios sancionadores (letra f). Por tanto, contra ella cabe reposición potestativa o contencioso directo, sin necesidad de alzada previa.',
    },
    distractors: [
      {
        text: 'Solo la pone fin si la dicta un órgano carente de superior jerárquico o un Ministro del Gobierno.',
        trap: 'wrong_competent_body',
        why: 'Esas son vías del propio art. 114, pero no condicionan la letra e): en responsabilidad patrimonial el fin de vía se produce dicte quien dicte la resolución.',
      },
      {
        text: 'No la pone fin nunca, porque contra toda resolución cabe siempre recurso de alzada previo.',
        trap: 'overbroad_statement',
        why: 'La alzada solo procede contra actos que no ponen fin a la vía; aquí el propio procedimiento está en la lista del 114.1.',
      },
      {
        text: 'La pone fin únicamente cuando una disposición reglamentaria lo declare para ese órgano concreto.',
        trap: 'rule_exception_swap',
        why: 'La cláusula residual legal o reglamentaria es la letra g del 114.1; la letra e no necesita esa declaración y opera siempre.',
      },
    ],
    legal: 'Art. 114.1 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_fin_via',
    pair: 'pair_t18g_fin_via_1141_vs_1142',
    difficulty: 2,
  },
  // 2
  {
    stem: 'Un órgano está en el primer escalón sin nadie por encima en la jerarquía. ¿Quién puede determinar que sus resoluciones, pese a ello, no cierran la vía administrativa?',
    prompt: 'Compara el «salvo» de la letra c del 114.1 con la cláusula residual de la letra g.',
    key: 'A',
    correct: {
      text: 'Solo una ley, en el supuesto de la falta de superior jerárquico.',
      rule: 'El art. 114.1.c LPAC: las resoluciones de los órganos que carezcan de superior jerárquico ponen fin a la vía administrativa, salvo que una ley establezca lo contrario. Solo la ley puede excluir ese efecto. Distinto es el art. 114.1.g, cláusula residual para decir que otra resolución sí pone fin, que basta una disposición legal o reglamentaria.',
    },
    distractors: [
      {
        text: 'Una disposición reglamentaria del propio departamento, aprobada para ordenar su competencia interna.',
        trap: 'hyper_narrow_statement',
        why: 'El reglamento sí basta para añadir un fin de vía por la letra g, pero no para excluir el de la letra c, donde el texto reserva la decisión a la ley.',
      },
      {
        text: 'El propio órgano, mediante acuerdo motivado de su titular publicado en el boletín oficial.',
        trap: 'wrong_competent_body',
        why: 'El órgano no puede autodefinir su posición en la vía administrativa contra el criterio legal; hace falta una ley externa a él.',
      },
      {
        text: 'Cualquier norma de rango inferior a la ley, incluida una orden ministerial de carácter general.',
        trap: 'exception_ignored',
        why: 'Ignora que la letra c dice expresamente «salvo que una Ley establezca lo contrario», cerrando la puerta a normas reglamentarias.',
      },
    ],
    legal: 'Art. 114.1.c y g LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_fin_via',
    pair: 'pair_t18g_fin_via_1141_vs_1142',
    difficulty: 3,
  },
  // 3
  {
    stem: 'Un secretario general técnico dicta un acto sobre personal funcionario de su departamento. ¿Qué recurso administrativo cabe contra él?',
    prompt: 'Sitúa al secretario general técnico en la jerarquía de servicios centrales y en el umbral del art. 114.2.c.',
    key: 'A',
    correct: {
      text: 'Reposición potestativa, porque ese acto cierra la vía administrativa.',
      rule: 'El art. 114.2.c LPAC: en el ámbito estatal ponen fin a la vía los actos de órganos directivos con nivel de Director general o superior en materia de personal. El secretario general técnico está en ese nivel (como el director general, por debajo del subsecretario y del secretario general y por encima del subdirector general), y el acto versa sobre personal funcionario, luego cabe reposición potestativa o contencioso directo.',
    },
    distractors: [
      {
        text: 'Alzada obligatoria ante el superior jerárquico, que resolverá el recurso en tres meses.',
        trap: 'wrong_competent_body',
        why: 'Eso sería lo correcto si el acto no pusiera fin: aquí sí lo pone por el 114.2.c, así que no hay alzada.',
      },
      {
        text: 'Ninguno en vía administrativa: solo queda acudir directamente a la jurisdicción contenciosa.',
        trap: 'exception_ignored',
        why: 'Olvida que el fin de vía abre precisamente la reposición potestativa como opción previa al contencioso, aunque no sea obligatoria.',
      },
      {
        text: 'Reposición obligatoria previa, sin poder acudir al contencioso hasta que se resuelva.',
        trap: 'conceptual_merger',
        why: 'La obligación de agotar la vía antes del contencioso es propia de la alzada; la reposición del art. 123 es potestativa.',
      },
    ],
    legal: 'Art. 114.2.c LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_fin_via',
    difficulty: 3,
  },
  // 4
  {
    stem: 'El presidente de un organismo autónomo estatal dicta un acto, y una ley sectorial dispone que ese acto no pone fin a la vía administrativa. ¿Qué ocurre?',
    prompt: 'Contrasta el «salvo que por ley se establezca otra cosa» del 114.2.d con la regla de los ministros del 114.2.b.',
    key: 'A',
    correct: {
      text: 'Cabe alzada, porque la ley puede excluir ese efecto para ese órgano.',
      rule: 'El art. 114.2.d LPAC hace poner fin a la vía a los actos de los máximos órganos de dirección de organismos públicos y entidades de derecho público vinculados o dependientes de la AGE, pero añade «salvo que por ley se establezca otra cosa». Si la ley sectorial así lo dispone, el acto no cierra la vía y cabe alzada. No es el régimen del ministro o secretario de Estado, cuyos actos del 114.2.b siempre la cierran.',
    },
    distractors: [
      {
        text: 'Siempre cabe reposición, aunque lo diga una ley, igual que ocurre con los actos de un ministro.',
        trap: 'conceptual_merger',
        why: 'Mezcla el 114.2.b, sin «salvo», con el 114.2.d, que sí lo contiene y permite a la ley excluir el fin de vía.',
      },
      {
        text: 'Solo cabe el contencioso-administrativo, sin recurso administrativo alguno en ningún caso.',
        trap: 'overbroad_statement',
        why: 'Si el acto no pone fin por disposición legal, el cauce administrativo ordinario es precisamente la alzada.',
      },
      {
        text: 'La ley sectorial no puede alterar el art. 114.2 y el acto cierra la vía en todo caso.',
        trap: 'rule_exception_swap',
        why: 'Invierte el texto: el propio 114.2.d remite a lo que establezcan los estatutos y admite que por ley se establezca otra cosa.',
      },
    ],
    legal: 'Art. 114.2.b y d LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_fin_via',
    pair: 'pair_t18g_fin_via_1141_vs_1142',
    difficulty: 3,
  },
  // 5
  {
    stem: 'Un interesado quiere reaccionar contra el contenido general de una orden ministerial. ¿Qué recurso administrativo tiene contra esa disposición?',
    prompt: 'Distingue la orden ministerial como disposición general de una resolución individual de un ministro.',
    key: 'A',
    correct: {
      text: 'Ningún recurso administrativo directo contra la disposición general.',
      rule: 'El art. 112.4 LPAC dispone que contra las disposiciones administrativas de carácter general no cabrá recurso en vía administrativa; el cauce es la jurisdicción contencioso-administrativa. El art. 112.5 solo permite interponer directamente ante el órgano que dictó la disposición los recursos contra un acto fundados únicamente en la nulidad de aquella disposición general.',
    },
    distractors: [
      {
        text: 'Alzada ante el superior jerárquico del ministro que firmó la orden en el plazo de un mes.',
        trap: 'wrong_competent_body',
        why: 'La alzada exige un acto que no ponga fin a la vía; una disposición general queda fuera de la vía administrativa por el 112.4.',
      },
      {
        text: 'Reposición potestativa ante el ministro en un mes, como frente a sus resoluciones individuales.',
        trap: 'conceptual_merger',
        why: 'Confunde la resolución individual del ministro, recurrible en reposición, con su orden ministerial, que es disposición general.',
      },
      {
        text: 'Revisión extraordinaria del art. 125 en cuatro años desde la publicación de la orden.',
        trap: 'temporal_confusion',
        why: 'El plazo de cuatro años es solo para la primera causa del art. 125.2 y, además, ese recurso exige un acto firme, no una disposición general.',
      },
    ],
    legal: 'Arts. 112.4 y 112.5 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_fin_via',
    difficulty: 2,
  },
  // 6
  {
    stem: 'La alzada contra un acto de un director general se presenta ante ese mismo director general, y debe resolverla su ministro. ¿Qué debe hacer el director en diez días?',
    prompt: 'El plazo de diez días del art. 121 no es para resolver el recurso, sino para mover el expediente.',
    key: 'A',
    correct: {
      text: 'Remitir el recurso, su informe y el expediente completo al ministro.',
      rule: 'El art. 121 LPAC permite interponer la alzada ante el órgano que dictó el acto o ante el competente para resolverla. Si se presentó ante el primero, este deberá remitirlo al competente en el plazo de diez días, con su informe y una copia completa y ordenada del expediente. Resolver el fondo corresponde al superior jerárquico, no al director general.',
    },
    distractors: [
      {
        text: 'Dictar y notificar al interesado la resolución del recurso que le corresponde al ministro.',
        trap: 'wrong_competent_body',
        why: 'Atribuye al autor del acto la decisión que el art. 121 reserva al superior jerárquico competente para resolver.',
      },
      {
        text: 'Admitir el recurso en cuanto al fondo y resolverlo él mismo por economía procesal.',
        trap: 'rule_exception_swap',
        why: 'Invierte el reparto: el autor solo remite con informe y expediente; la resolución es del superior.',
      },
      {
        text: 'Suspender la ejecución del acto impugnado hasta que el ministro decida el recurso.',
        trap: 'conceptual_merger',
        why: 'La suspensión es el régimen del art. 117, que no se activa por la simple remisión del expediente en diez días.',
      },
    ],
    legal: 'Art. 121 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_alzada_reposicion',
    pair: 'pair_t18g_alzada_vs_reposicion',
    difficulty: 2,
  },
  // 7
  {
    stem: 'El último día para resolver y notificar una solicitud era el 14 de mayo y no hubo notificación. ¿Desde cuándo puede alzarse el solicitante?',
    prompt: 'Fíjate en que el acto recurrido no es expreso: ha operado el silencio al vencer el plazo de resolución.',
    key: 'A',
    correct: {
      text: 'Desde el 15 de mayo, sin un plazo cerrado de un mes.',
      rule: 'El art. 122.1 LPAC: si el acto no fuera expreso, el solicitante y otros posibles interesados podrán interponer alzada en cualquier momento a partir del día siguiente a aquel en que, de acuerdo con su normativa específica, se produzcan los efectos del silencio administrativo. Como la Administración sigue obligada a resolver y notificar, no hay cierre al mes: el recurso cabe mientras no lo haga. El mes cerrado es solo para el acto expreso.',
    },
    distractors: [
      {
        text: 'Solo hasta el 14 de junio, dentro del mes siguiente a producirse el silencio.',
        trap: 'temporal_confusion',
        why: 'Traslada el plazo del acto expreso al presunto, justo la diferencia que el art. 122.1 establece entre ambos.',
      },
      {
        text: 'Únicamente cuando la Administración acabe notificando la resolución expresa demorada.',
        trap: 'overbroad_statement',
        why: 'El recurso contra la desestimación presunta nace precisamente de que esa resolución expresa no llegó en plazo.',
      },
      {
        text: 'Nunca, porque sin resolución expresa no existe todavía acto alguno recurrible en alzada.',
        trap: 'exception_ignored',
        why: 'Ignora que el propio art. 122.1 abre la alzada contra el acto no expreso desde el día siguiente al silencio.',
      },
    ],
    legal: 'Art. 122.1 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_alzada_reposicion',
    pair: 'pair_t18g_expreso_vs_presunto',
    difficulty: 2,
  },
  // 8
  {
    stem: 'Contra la desestimación presunta de una solicitud se interpuso alzada y vencieron los tres meses sin resolución expresa. La materia no es de las de silencio negativo del art. 24. ¿Qué se entiende?',
    prompt: 'Hay dos silencios encadenados: el del procedimiento inicial y el del recurso de alzada.',
    key: 'A',
    correct: {
      text: 'El recurso de alzada se entiende estimado por el segundo silencio.',
      rule: 'El art. 24.1.p3 LPAC: cuando el recurso de alzada se haya interpuesto contra la desestimación por silencio administrativo de una solicitud, se entenderá estimado el mismo si, llegado el plazo de resolución, el órgano competente no dictase y notificase resolución expresa, siempre que no se refiera a las materias en que el art. 24 establece silencio negativo (derecho de petición, transferencia de facultades del dominio o servicio público, daño al medio ambiente y responsabilidad patrimonial, esta última inaplicable aquí porque siempre pone fin a la vía por el 114.1.e).',
    },
    distractors: [
      {
        text: 'Que sigue desestimado, igual que cualquier alzada sin respuesta en los tres meses.',
        trap: 'partial_rule_accuracy',
        why: 'Esa es la regla general del art. 122.2, pero el doble silencio contra una primera desestimación presunta invierte el sentido del segundo.',
      },
      {
        text: 'Que el procedimiento inicial caduca y debe abrirse una solicitud completamente nueva.',
        trap: 'conceptual_merger',
        why: 'Confunde la caducidad por paralización con el efecto estimatorio que el art. 24.1.p3 atribuye al segundo silencio.',
      },
      {
        text: 'Que cabe ahora una reposición de un mes contra el silencio del recurso de alzada.',
        trap: 'wrong_competent_body',
        why: 'Contra la resolución de la alzada no cabe otro recurso administrativo, salvo la revisión extraordinaria del art. 125 (art. 122.3).',
      },
    ],
    legal: 'Arts. 24.1 y 122.2 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_alzada_reposicion',
    pair: 'pair_t18g_expreso_vs_presunto',
    difficulty: 3,
  },
  // 9
  {
    stem: 'Notificada la resolución desestimatoria de una alzada, el interesado busca otro recurso administrativo ordinario. ¿Qué cabe?',
    prompt: 'Piensa en el cierre que el art. 122.3 pone a la vía administrativa tras la alzada.',
    key: 'A',
    correct: {
      text: 'Ninguno ordinario; solo la revisión extraordinaria del art. 125.',
      rule: 'El art. 122.3 LPAC: contra la resolución de un recurso de alzada no cabrá ningún otro recurso administrativo, salvo el recurso extraordinario de revisión, en los casos establecidos en el art. 125.1. Agotada la alzada, la siguiente vía ordinaria es ya la jurisdicción contencioso-administrativa.',
    },
    distractors: [
      {
        text: 'Reposición contra la resolución de la alzada ante el superior que la dictó.',
        trap: 'conceptual_merger',
        why: 'La reposición es contra actos que ponen fin a la vía, pero el art. 122.3 cierra expresamente un nuevo recurso ordinario tras la alzada.',
      },
      {
        text: 'Una segunda alzada ante el órgano que dictó el primer acto recurrido.',
        trap: 'rule_exception_swap',
        why: 'Invierte el orden: la alzada ya se interpuso y resolvió; no cabe repetirla contra su propia resolución.',
      },
      {
        text: 'Una reconsideración informal previa obligatoria antes de acudir a los tribunales.',
        trap: 'factual_misapplication',
        why: 'No existe esa reconsideración obligatoria en la Ley 39/2015; tras la alzada, el paso siguiente es el contencioso, salvo revisión extraordinaria.',
      },
    ],
    legal: 'Art. 122.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_alzada_reposicion',
    difficulty: 2,
  },
  // 10
  {
    stem: 'El contenido de un informe incorporado al expediente resultó acreditado judicialmente como falso en una resolución judicial ya firme, y fue determinante para la resolución administrativa firme de una subvención. ¿Qué causa tasada permite revisarla?',
    prompt: 'Descarta el error de hecho documental: aquí lo decisivo es la falsedad acreditada en sede judicial.',
    key: 'A',
    correct: {
      text: 'La tercera causa: elementos falsos declarados con valor decisivo.',
      rule: 'El art. 125.1.3º LPAC: procede la revisión cuando en la resolución hayan influido esencialmente documentos o testimonios declarados falsos por sentencia judicial firme, anterior o posterior a aquella resolución. La clave es triple: falsedad declarada por sentencia firme, influencia esencial en la resolución y acto ya firme.',
    },
    distractors: [
      {
        text: 'La primera causa, por error de hecho evidente en los propios documentos del expediente.',
        trap: 'conceptual_merger',
        why: 'El error de hecho de la causa primera nace del propio expediente sin necesidad de sentencia; aquí la falsedad se declara judicialmente.',
      },
      {
        text: 'La segunda causa, por haber aparecido después un documento esencial no tenido en cuenta.',
        trap: 'partial_rule_accuracy',
        why: 'La segunda causa exige documentos posteriores que evidencien el error, no documentos ya incorporados declarados falsos por sentencia.',
      },
      {
        text: 'La cuarta causa, porque admitir un informe falso equivale a prevaricación del órgano.',
        trap: 'exception_ignored',
        why: 'La cuarta causa exige una conducta punible declarada por sentencia firme; la mera falsedad documental tiene su causa propia, la tercera.',
      },
    ],
    legal: 'Art. 125.1.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_extraordinaria',
    difficulty: 3,
  },
  // 11
  {
    stem: 'Un tribunal declara en firme que una concesión administrativa se obtuvo mediante cohecho a cambio de su otorgamiento. ¿Qué causa tasada del art. 125 se abre?',
    prompt: 'No hay un documento falso: hay una conducta punible declarada judicialmente.',
    key: 'A',
    correct: {
      text: 'La cuarta causa, por conducta punible así declarada.',
      rule: 'El art. 125.1.4º LPAC: procede la revisión cuando la resolución se hubiera dictado como consecuencia de prevaricación, cohecho, violencia, maquinación fraudulenta u otra conducta punible y se haya declarado así por sentencia judicial firme. El plazo para interponerla es de tres meses desde que la sentencia quedó firme (art. 125.2).',
    },
    distractors: [
      {
        text: 'La primera causa, porque el cohecho revela un error de hecho en el expediente.',
        trap: 'factual_misapplication',
        why: 'El error de hecho de la causa primera se apoya en los propios documentos, sin sentencia penal que declare una conducta punible.',
      },
      {
        text: 'La segunda causa, por aparecer un documento judicial posterior de valor esencial.',
        trap: 'hyper_narrow_statement',
        why: 'La segunda causa se refiere a documentos que evidencian un error previo; aquí lo que hay es una declaración judicial de conducta punible.',
      },
      {
        text: 'La tercera causa, porque todo cohecho se documenta en papeles declarados falsos.',
        trap: 'conceptual_merger',
        why: 'La tercera causa exige documentos o testimonios falsos con influencia esencial; el cohecho tiene su propio supuesto en la cuarta.',
      },
    ],
    legal: 'Art. 125.1.4 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_extraordinaria',
    difficulty: 2,
  },
  // 12
  {
    stem: 'Ya desestimado en el fondo un recurso de revisión por un informe falso, otros cinco afectados invocan la misma causa y los mismos hechos. ¿Qué puede hacer el órgano?',
    prompt: 'El art. 126.2 permite una salida sin entrar de nuevo en el fondo ni pedir dictamen.',
    key: 'A',
    correct: {
      text: 'Inadmitirlos motivadamente, sin dictamen consultivo previo.',
      rule: 'El art. 126.2 LPAC: el órgano competente podrá acordar motivadamente la inadmisión a trámite, sin necesidad de recabar dictamen del Consejo de Estado u órgano consultivo autonómico, cuando el recurso no se funde en alguna de las causas previstas o en el supuesto de que se hubiesen desestimado en cuanto al fondo otros recursos sustancialmente iguales.',
    },
    distractors: [
      {
        text: 'Debe recabar dictamen favorable del Consejo de Estado antes de poder inadmitirlos.',
        trap: 'rule_exception_swap',
        why: 'Invierte el art. 126.2: precisamente en estos supuestos la inadmisión motivada no necesita ese dictamen.',
      },
      {
        text: 'Debe estimarlos automáticamente por igualdad con el primero que se desestimó en el fondo.',
        trap: 'overbroad_statement',
        why: 'La igualdad opera al revés: si el fondo ya se desestimó en otro sustancialmente igual, cabe inadmitir sin reentrar en él.',
      },
      {
        text: 'Debe remitirlos al superior jerárquico del órgano para que los resuelva en alzada.',
        trap: 'wrong_competent_body',
        why: 'La revisión extraordinaria la resuelve el mismo órgano que dictó el acto (art. 126.1), no el superior en alzada.',
      },
    ],
    legal: 'Art. 126.2 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_extraordinaria',
    difficulty: 3,
  },
  // 13
  {
    stem: 'Admitido a trámite un recurso extraordinario de revisión, ¿sobre qué debe pronunciarse el órgano que lo conoce?',
    prompt: 'El art. 126.3 le impone un pronunciamiento doble, no solo procesal.',
    key: 'A',
    correct: {
      text: 'Sobre la procedencia del recurso y también sobre el fondo.',
      rule: 'El art. 126.3 LPAC: el órgano al que corresponde conocer del recurso extraordinario de revisión debe pronunciarse no solo sobre la procedencia del recurso, sino también, en su caso, sobre el fondo de la cuestión resuelta por el acto recurrido. No basta con abrir la vía: hay que resolver lo que el acto decidió.',
    },
    distractors: [
      {
        text: 'Solo sobre si el escrito cumple en plazo y forma los requisitos del recurso.',
        trap: 'hyper_narrow_statement',
        why: 'Ese control formal existe, pero el art. 126.3 exige además entrar en el fondo de la cuestión recurrida.',
      },
      {
        text: 'Solo sobre la causa invocada, sin entrar nunca a revisar el fondo del asunto.',
        trap: 'exception_ignored',
        why: 'Omite la segunda parte del precepto, que obliga a pronunciarse también sobre el fondo cuando procede.',
      },
      {
        text: 'Únicamente sobre si mantiene cautelarmente la ejecución del acto firme impugnado.',
        trap: 'conceptual_merger',
        why: 'La cautela pertenece al régimen de suspensión del art. 117; el contenido decisorio del 126.3 es procedencia más fondo.',
      },
    ],
    legal: 'Art. 126.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_extraordinaria',
    difficulty: 2,
  },
  // 14
  {
    stem: 'Contra un acto de un ministro cuya notificación indica reposición en un mes, el escrito se titula «recurso de alzada» aunque pide su revisión ante el ministro. ¿Qué efecto tiene ese error?',
    prompt: 'El art. 115.2 perdona el error de nombre si el verdadero carácter se deduce del escrito.',
    key: 'A',
    correct: {
      text: 'Ninguno obstaculizante: se tramita según su verdadero carácter.',
      rule: 'El art. 115.2 LPAC: el error o la ausencia de la calificación del recurso por parte del recurrente no será obstáculo para su tramitación, siempre que se deduzca su verdadero carácter. Si del escrito se deduce que se impugna el acto del ministro ante el propio ministro en plazo de reposición, se tramita como reposición aunque se le llamara alzada.',
    },
    distractors: [
      {
        text: 'La inadmisión por defecto de forma insubsanable en la denominación del recurso.',
        trap: 'exception_ignored',
        why: 'El art. 115.2 descarta justo esa consecuencia cuando el verdadero carácter del recurso se deduce del escrito.',
      },
      {
        text: 'La desestimación en el fondo por interponer un recurso legalmente inexistente.',
        trap: 'overbroad_statement',
        why: 'No hay desestimación sin entrar al fondo: el precepto ordena seguir tramitando con la calificación correcta.',
      },
      {
        text: 'La remisión al superior del ministro para que lo resuelva como alzada.',
        trap: 'wrong_competent_body',
        why: 'El ministro carece de superior jerárquico resolutor en este cauce; el verdadero carácter deducido es la reposición ante él.',
      },
    ],
    legal: 'Art. 115.2 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    difficulty: 2,
  },
  // 15
  {
    stem: 'Un recurso carece manifiestamente de fundamento y el órgano ni siquiera entra a estudiar sus alegaciones. ¿Qué clase de terminación es?',
    prompt: 'Distingue no entrar en el fondo (inadmisión) de rechazar tras estudiarlo (desestimación).',
    key: 'A',
    correct: {
      text: 'Una inadmisión, sin decisión sobre el fondo del asunto.',
      rule: 'El art. 116.e LPAC enumera entre las causas de inadmisión carecer el recurso manifiestamente de fundamento. La inadmisión, como la falta de legitimación o el plazo transcurrido, cierra el recurso sin entrar en el fondo; solo la desestimación del art. 119 examina las pretensiones y las rechaza.',
    },
    distractors: [
      {
        text: 'Una desestimación tras el examen completo y motivado de todo el expediente.',
        trap: 'conceptual_merger',
        why: 'Mezcla ambas figuras: si no se entra a estudiar las alegaciones, no hay examen de fondo que desestime.',
      },
      {
        text: 'Una estimación parcial de las pretensiones formuladas por el recurrente.',
        trap: 'rule_exception_swap',
        why: 'Estimar, aunque sea en parte, exige entrar al fondo y dar la razón en algo, lo contrario de inadmitir.',
      },
      {
        text: 'Una caducidad por paralización imputable al propio recurrente durante la tramitación.',
        trap: 'temporal_confusion',
        why: 'La caducidad sanciona la inactividad en el procedimiento; aquí el cierre es por una causa tasada del art. 116.',
      },
    ],
    legal: 'Arts. 116.e y 119 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    pair: 'pair_t18g_inadmision_vs_desestimacion',
    difficulty: 2,
  },
  // 16
  {
    stem: 'Notificada una orden de derribo recurrible pero aún sin resolver, ejecutarla causaría perjuicios de imposible reparación si luego se ganara. ¿Qué cabe pedir?',
    prompt: 'La regla del 117.1 es que recurrir no suspende; la del 117.2 abre una excepción motivada.',
    key: 'A',
    correct: {
      text: 'La suspensión de la ejecución, acordable motivadamente por el órgano.',
      rule: 'El art. 117.2 LPAC: el órgano a quien competa resolver el recurso, previa ponderación suficientemente razonada entre el perjuicio al interés público o a terceros y el del recurrente, podrá suspender de oficio o a solicitud cuando la ejecución pudiera causar perjuicios de imposible o difícil reparación, o la impugnación se funde en nulidad de pleno derecho del art. 47.1. El art. 117.1 mantiene como regla que recurrir no suspende.',
    },
    distractors: [
      {
        text: 'Nada cabe pedir, porque la ejecución queda siempre suspendida mientras se decide.',
        trap: 'rule_exception_swap',
        why: 'Invierte la regla: el 117.1 dice que la interposición no suspende, salvo disposición en contrario.',
      },
      {
        text: 'La suspensión automática por el solo hecho de haber presentado el recurso.',
        trap: 'overbroad_statement',
        why: 'La suspensión no es automática: exige solicitud u oficio, ponderación motivada y una de las dos circunstancias del 117.2.',
      },
      {
        text: 'Que primero se pronuncie el contencioso-administrativo y después el recurso.',
        trap: 'wrong_competent_body',
        why: 'Confunde el orden: en reposición hay que esperar a su resolución o desestimación antes de la vía judicial (art. 123.2).',
      },
    ],
    legal: 'Arts. 117.1 y 117.2 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    difficulty: 3,
  },
  // 17
  {
    stem: 'Solicitada la suspensión de un acto y transcurrido un mes desde su entrada en el registro electrónico sin resolución expresa sobre ella, ¿qué ocurre?',
    prompt: 'El art. 117.3 convierte el silencio de la Administración en suspensión entendida.',
    key: 'A',
    correct: {
      text: 'La ejecución se entiende suspendida por ese silencio.',
      rule: 'El art. 117.3 LPAC: la ejecución se entenderá suspendida si, transcurrido un mes desde que la solicitud de suspensión haya tenido entrada en el registro electrónico de la Administración u Organismo competente para decidir sobre la misma, el órgano no ha dictado y notificado resolución expresa al respecto, sin que sea de aplicación el art. 21.4.p2.',
    },
    distractors: [
      {
        text: 'La solicitud se entiende desestimada y cabe recurrir ese silencio ante el superior.',
        trap: 'partial_rule_accuracy',
        why: 'Ese es el sentido general de muchos silencios, pero el 117.3 dispone justo lo contrario para la suspensión pedida.',
      },
      {
        text: 'La ejecución se acelera por ministerio de la ley hasta resolver el recurso.',
        trap: 'factual_misapplication',
        why: 'Ninguna norma acelera la ejecución por callar la Administración durante un mes desde la solicitud.',
      },
      {
        text: 'El recurso principal se entiende estimado en cuanto al fondo por ese silencio.',
        trap: 'conceptual_merger',
        why: 'Lo que se entiende suspendida es la ejecución, no estimada la pretensión de fondo del recurso.',
      },
    ],
    legal: 'Art. 117.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    difficulty: 2,
  },
  // 18
  {
    stem: 'Al resolver un recurso, el órgano va a valorar un documento nuevo que no constaba en el expediente y sobre el que el recurrente nunca alegó. ¿Qué debe hacer antes?',
    prompt: 'El art. 118 garantiza alegar sobre lo nuevo, con un margen de días concreto entre un mínimo y un máximo.',
    key: 'A',
    correct: {
      text: 'Ponerlo de manifiesto y oírle entre diez y quince días.',
      rule: 'El art. 118 LPAC: cuando hayan de tenerse en cuenta nuevos hechos o documentos no recogidos en el expediente originario, se pondrán de manifiesto a los interesados para que, en un plazo no inferior a diez días ni superior a quince, formulen las alegaciones y presenten los documentos que estimen procedentes. El mismo plazo rige el traslado a otros interesados.',
    },
    distractors: [
      {
        text: 'Resolver ya, porque el recurrente pudo alegar todo eso durante la instrucción inicial.',
        trap: 'exception_ignored',
        why: 'Ignora que el documento es nuevo y no constaba en el expediente: sobre él el recurrente nunca pudo alegar.',
      },
      {
        text: 'Archivar el recurso por haberse aportado prueba fuera del trámite de alegaciones.',
        trap: 'overbroad_statement',
        why: 'El art. 118 no archiva nada: ordena dar trámite de audiencia sobre lo nuevo antes de resolver.',
      },
      {
        text: 'Dar traslado solo al órgano que dictó el acto recurrido para que informe de nuevo.',
        trap: 'wrong_competent_body',
        why: 'El traslado es a los interesados, incluido el recurrente, no un nuevo informe del órgano autor.',
      },
    ],
    legal: 'Art. 118 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    difficulty: 2,
  },
  // 19
  {
    stem: 'Recurrida una sanción de 500 euros, el órgano al resolver advierte que procedía otro precepto con 750 euros y duda entre desestimar o subirla. ¿Qué prohíbe en todo caso?',
    prompt: 'Aplica la congruencia del art. 119.3 y su límite expreso al caso de la sanción recurrida.',
    key: 'A',
    correct: {
      text: 'Agravar la situación inicial del recurrente en su resolución.',
      rule: 'El art. 119.3 LPAC: el órgano que resuelva el recurso decidirá cuantas cuestiones, de forma y de fondo, plantee el procedimiento, hayan sido o no alegadas (oyendo antes al interesado en este último caso), pero la resolución será congruente con las peticiones del recurrente, sin que en ningún caso pueda agravarse su situación inicial.',
    },
    distractors: [
      {
        text: 'Decidir solo lo alegado, aunque aparezca una cuestión viciada no planteada por nadie.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto permite y ordena decidir también cuestiones no alegadas, oyendo antes al interesado; lo prohibido es agravar.',
      },
      {
        text: 'Estimar siempre si el vicio es de forma, sin posibilidad de retroacción alguna.',
        trap: 'rule_exception_swap',
        why: 'Ante un vicio de forma sin resolver el fondo, el art. 119.2 ordena retrotraer el procedimiento, no estimar automáticamente.',
      },
      {
        text: 'Sancionar de nuevo con el precepto correcto aprovechando la ocasión del recurso.',
        trap: 'conceptual_merger',
        why: 'Esa es justo la reformatio in peius prohibida: convertir el recurso del interesado en perjuicio suyo.',
      },
    ],
    legal: 'Art. 119.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_tramite_resolucion',
    difficulty: 3,
  },
  // 20
  {
    stem: 'Un interesado solicita que se declare la nulidad de una orden ministerial por vulnerar una norma de rango superior. ¿Puede instar él esa revisión de oficio?',
    prompt: 'Compara la iniciativa para revisar actos nulos del 106.1 con la de disposiciones del 106.2.',
    key: 'A',
    correct: {
      text: 'No: la nulidad de las disposiciones se declara solo de oficio.',
      rule: 'El art. 106.2 LPAC: en cualquier momento, las Administraciones Públicas de oficio, y previo dictamen favorable del Consejo de Estado u órgano consultivo autonómico si lo hubiere, podrán declarar la nulidad de las disposiciones administrativas en los supuestos del art. 47.2. A diferencia de los actos del 106.1, que pueden revisarse por iniciativa propia o a solicitud del interesado, las disposiciones solo de oficio.',
    },
    distractors: [
      {
        text: 'Sí, en cualquier momento y con dictamen favorable, igual que un acto nulo del 106.1.',
        trap: 'exception_ignored',
        why: 'Ese es el régimen de los actos; para las disposiciones el 106.2 suprime la solicitud del interesado.',
      },
      {
        text: 'Sí, pero únicamente mientras la orden todavía no haya producido efecto alguno.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto dice «en cualquier momento» para la declaración de oficio; no impone ese límite temporal inventado.',
      },
      {
        text: 'No, y además una disposición solo puede anularla un juez contencioso-administrativo.',
        trap: 'overbroad_statement',
        why: 'La Administración sí puede declarar de oficio la nulidad de sus disposiciones nulas por el 106.2, sin esperar al juez.',
      },
    ],
    legal: 'Arts. 106.1 y 106.2 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_oficio',
    pair: 'pair_t18g_nulidad_vs_lesividad',
    difficulty: 3,
  },
  // 21
  {
    stem: 'Iniciada a solicitud del interesado la revisión por nulidad de un acto, transcurren seis meses sin resolución notificada. ¿Qué se produce?',
    prompt: 'El art. 106.5 da efectos distintos al mismo silencio según quién inició el procedimiento.',
    key: 'A',
    correct: {
      text: 'La solicitud se entiende desestimada, con la vía judicial abierta.',
      rule: 'El art. 106.5 LPAC: cuando el procedimiento se hubiera iniciado de oficio, el transcurso de seis meses sin resolución producirá la caducidad; si se hubiera iniciado a solicitud de interesado, se podrá entender la misma desestimada por silencio administrativo. Esa desestimación presunta abre el contencioso, igual que en los recursos ordinarios.',
    },
    distractors: [
      {
        text: 'La caducidad del procedimiento, en los mismos términos que si lo inició la Administración.',
        trap: 'conceptual_merger',
        why: 'La caducidad es el efecto para la iniciación de oficio; a solicitud del interesado el silencio es desestimatorio.',
      },
      {
        text: 'La estimación de la nulidad pedida por un silencio positivo de seis meses.',
        trap: 'rule_exception_swap',
        why: 'Invierte el sentido: aquí el silencio a solicitud nunca estima, desestima y deja expedita la vía judicial.',
      },
      {
        text: 'La firmeza definitiva del acto, sin que quepa ya ningún cauce de revisión posterior.',
        trap: 'overbroad_statement',
        why: 'Un acto nulo no se convalida por el silencio: la desestimación presunta solo abre el contencioso, donde la nulidad puede alegarse.',
      },
    ],
    legal: 'Art. 106.5 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_oficio',
    difficulty: 3,
  },
  // 22
  {
    stem: 'Acto dictado el 10 de marzo de 2022. El procedimiento de lesividad se inicia el 15 de mayo de 2025 y la declaración se dicta el 11 de octubre de 2025. ¿Se ha cumplido el doble límite temporal?',
    prompt: 'Comprueba por separado los cuatro años desde el dictado y los seis meses desde la iniciación.',
    key: 'A',
    correct: {
      text: 'Sí: declaración antes de los cuatro años y dentro de los seis meses.',
      rule: 'El art. 107.2 LPAC prohíbe adoptar la declaración de lesividad una vez transcurridos cuatro años desde que se dictó el acto (dice «se dictó», no «se notificó»: en el ejemplo, el 10 de marzo de 2026 sería el límite). El art. 107.3 hace caducar el procedimiento si, transcurridos seis meses desde su iniciación, no se hubiera declarado. Iniciado el 15 de mayo de 2025 y declarado el 11 de octubre de 2025, sin exceder ninguno de los dos límites.',
    },
    distractors: [
      {
        text: 'No, porque los cuatro años empiezan a contar desde la notificación al interesado.',
        trap: 'temporal_confusion',
        why: 'El art. 107.2 dice «desde que se dictó el acto administrativo», fórmula deliberadamente distinta de los plazos de recurso, que arrancan de la notificación.',
      },
      {
        text: 'No, porque iniciado en mayo, al llegar a octubre ya se ha producido la caducidad.',
        trap: 'numeric_substitution',
        why: 'De mayo a octubre no han transcurrido seis meses completos desde la iniciación del 15 de mayo; la caducidad exige excederlos.',
      },
      {
        text: 'Solo sería válida si el interesado consiente expresamente la declaración de lesividad.',
        trap: 'factual_misapplication',
        why: 'La declaración no es recurrible ni depende del consentimiento del beneficiario; basta la audiencia previa del art. 82.',
      },
    ],
    legal: 'Arts. 107.2 y 107.3 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_oficio',
    pair: 'pair_t18g_nulidad_vs_lesividad',
    difficulty: 3,
  },
  // 23
  {
    stem: 'Una entidad local quiere declarar lesivo para el interés público un acto anulable favorable dictado por ella misma. ¿Quién adopta la declaración y qué cabe contra ella?',
    prompt: 'Busca la regla especial de competencia local del art. 107.5 y el régimen de impugnación del 107.2.',
    key: 'A',
    correct: {
      text: 'El Pleno o su colegiado superior, y ningún recurso contra ella.',
      rule: 'El art. 107.5 LPAC: si el acto proviniera de las entidades que integran la Administración Local, la declaración de lesividad se adoptará por el Pleno de la Corporación o, en defecto de este, por el órgano colegiado superior de la entidad. Y el art. 107.2: la declaración de lesividad no será susceptible de recurso, si bien podrá notificarse a los interesados a los meros efectos informativos.',
    },
    distractors: [
      {
        text: 'El alcalde en solitario, con recurso de alzada posterior contra la declaración.',
        trap: 'wrong_competent_body',
        why: 'La competencia local es colegiada (Pleno o colegiado superior) y la declaración no admite recurso alguno.',
      },
      {
        text: 'El órgano competente en la materia, como en la AGE, con reposición potestativa.',
        trap: 'conceptual_merger',
        why: 'Mezcla la regla general del 107.4 para AGE y CCAA con la especial local del 107.5 e inventa un recurso prohibido.',
      },
      {
        text: 'Un juez contencioso-administrativo, previa demanda directa de la propia entidad local.',
        trap: 'rule_exception_swap',
        why: 'El juez decide después, en el proceso de lesividad; la declaración previa la adopta la entidad por su Pleno o colegiado superior.',
      },
    ],
    legal: 'Arts. 107.2 y 107.5 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_oficio',
    difficulty: 2,
  },
  // 24
  {
    stem: 'Un organismo autónomo adscrito al Ministerio de Trabajo tiene dos actos a revisar de oficio: uno de su presidente y otro de un subdirector. ¿Quién es competente en cada caso?',
    prompt: 'Aplica el art. 111.c: la adscripción manda para el máximo rector; la dependencia, para los demás.',
    key: 'A',
    correct: {
      text: 'El ministro para el del presidente; el presidente para el del subdirector.',
      rule: 'El art. 111 LPAC en la AGE: el Consejo de Ministros revisa lo suyo y lo de los Ministros; los Ministros, lo de los Secretarios de Estado y de los directivos no dependientes de una Secretaría de Estado; los Secretarios de Estado, lo de sus dependientes. En organismos públicos (letra c), el órgano al que están adscritos revisa los actos del máximo órgano rector —aquí, el Ministro de Trabajo respecto del presidente del organismo adscrito—, y los máximos órganos rectores revisan los actos de los órganos de ellos dependientes —el presidente respecto del subdirector—.',
    },
    distractors: [
      {
        text: 'El Consejo de Ministros en ambos casos, por tratarse de un ente estatal adscrito a un Ministerio.',
        trap: 'wrong_competent_body',
        why: 'El Consejo de Ministros solo revisa sus propios actos y los de los Ministros (art. 111.a); la adscripción del organismo atrae al ministro, no al Consejo.',
      },
      {
        text: 'El presidente del organismo en ambos casos, como máximo órgano rector del mismo.',
        trap: 'conceptual_merger',
        why: 'Para sus propios actos no es competente él: revisa el órgano al que el organismo está adscrito, conforme al art. 111.c.1.',
      },
      {
        text: 'El ministro en ambos casos, porque la adscripción atrae toda la revisión del organismo.',
        trap: 'overbroad_statement',
        why: 'La letra c.2 reserva al máximo órgano rector la revisión de los actos dictados por los órganos de él dependientes.',
      },
    ],
    legal: 'Art. 111 LPAC · BOE-A-2015-10565',
    cluster: 'cluster_t18g_revision_oficio',
    difficulty: 3,
  },
];

function buildOptions(question: Question): MCQOption[] {
  const correctIndex = question.key.charCodeAt(0) - 65;
  const distractorQueue = [...question.distractors];
  const options: MCQOption[] = [];

  for (let optionIndex = 0; optionIndex < 4; optionIndex += 1) {
    const id = String.fromCharCode(65 + optionIndex);
    if (optionIndex === correctIndex) {
      options.push({
        id,
        text: question.correct.text,
        is_correct: true,
        trap_type: 'partial_rule_accuracy',
        explanation: question.correct.rule,
        condition_if_correct: 'Correcta conforme a la regla sintetizada en la explicación.',
      });
      continue;
    }

    const spec = distractorQueue.shift()!;
    options.push({
      id,
      text: spec.text,
      is_correct: false,
      trap_type: spec.trap,
      explanation: `Incorrecta (${spec.trap}): ${spec.why}`,
      condition_if_correct: `Solo sería correcta si la norma aplicable estableciera: «${spec.text}».`,
    });
  }

  return options;
}

function makeItem(question: Question, index: number): Item {
  const options = buildOptions(question);
  const numeric = /\d|%|€/.test(question.stem) || /\d|%|€/.test(question.correct.text);
  const cognitive: CognitiveOperation[] = numeric
    ? ['generative_retrieval', 'numeric_precision', 'micro_discrimination']
    : ['generative_retrieval', 'micro_discrimination', 'application'];

  return {
    id: `item-t18g-${index + 1}`,
    topic_id: TOPIC,
    cluster_id: question.cluster,
    ...(question.pair ? { confusion_pair_id: question.pair } : {}),
    item_type: 'cover_and_generate_mcq',
    stem: question.stem,
    prompt_before_options: question.prompt,
    options,
    correct_answer: question.key,
    legal_basis: question.legal,
    rule_statement: question.correct.text,
    why_correct: question.correct.rule,
    distractor_analysis: Object.fromEntries(
      options.filter((option) => !option.is_correct).map((option) => [option.id, option.explanation!]),
    ),
    trap_types: options.filter((option) => !option.is_correct).map((option) => option.trap_type!),
    corrective_rule: question.prompt,
    difficulty: question.difficulty,
    cognitive_operations: cognitive,
    status: 'validated',
    source: 'manual',
    created_at: now,
    updated_at: now,
  };
}

export const seedItemsTema18General: Item[] = questionBank.map(makeItem);
