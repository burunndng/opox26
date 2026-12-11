/**
 * Seed data for Temario General - Tema 17:
 * "Iniciación, ordenación, instrucción y terminación del procedimiento administrativo
 * común y ejecución forzosa" — LOTE 1 (diapositivas 1-22, arts. 54-83) +
 * LOTE 2 (test comentado de la clase 2, 25-11-2026; arts. 54-73 y adelanto del 85).
 *
 * FUENTE DE VERDAD:
 *  - Ley 39/2015, arts. 54 a 104, texto consolidado BOE-A-2015-10565
 *    (consultado el 26-11-2026; verificación adicional 01-12-2026).
 *  - `Diapositivas tema 17 g ss.pdf` (44 pp.) y `tema 17g resumen integrado
 *    (pdf + clase + test).md` (capa legal verificada + clase 1 + test de clase 2).
 *  - `tema17 general esson transcript .txt` (13.847 palabras; cubre solo las
 *    diapositivas 1 a 22, arts. 54 a 78).
 *  - `transcript T17g lesson 2.txt` (15.991 palabras; corrección del Test 1).
 *
 * ALCANCE: lote 1 con respaldo de clase para los arts. 54-78; los ítems de
 * garantías (arts. 79-83) son solo PDF+BOE. El lote 2 añade 12 MCQs del test
 * comentado y enriquece las explicaciones de 12 ítems del lote 1. El lote 3
 * (2026-12-03) añade 16 MCQs de terminación y ejecución forzosa (arts. 84-104)
 * solo con respaldo PDF+BOE (no hay transcripción de la sesión de continuación).
 *
 * AVISOS DE RIGOR (§8 del resumen), NO codificados como clave:
 *  - «artículo 66» para la prescripción (es el 67) y «artículo 60» al cerrar
 *    el 69 (es el 69).
 *  - «periodo de alegaciones del artículo 77» (es el 76) y prueba de
 *    «máximo 15 días» (es 10 a 30).
 *  - «Ley 39, Ley de la Administración Electrónica» (es la LPAC) y «18/2022».
 *  - Notarios/registradores como contenido del art. 62 y condición de
 *    autoridad de «Dirección General» (no verificados).
 *  - En LPAC los plazos son HÁBILES por defecto (art. 30.2); no importar la
 *    regla de «días naturales» del bloque del Tema 5.
 *
 * Autoría: 78 ítems MCQ estándar (lotes 1-3), añadidos al final de `seedItems` para que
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

const TOPIC = 'topic_procedimiento_tema_17';
const now = '2026-11-26T19:00:00Z';

export const seedTopicTema17General: Topic = {
  id: TOPIC,
  name: 'Procedimiento Administrativo - Tema 17: Fases del procedimiento común y ejecución forzosa',
  description:
    "TEMARIO GENERAL, lotes 1, 2 y 3: iniciación (arts. 54-69), ordenación (70-75), instrucción (76-83), garantías de audiencia y terminación/ejecución forzosa (arts. 84-104, solo PDF+BOE), con el test comentado de la clase 2 (25-11-2026; arts. 54-73 y adelanto del art. 85). No hay transcripción de la sesión de continuación de los arts. 79-104.",
  source_file: 'tema 17g resumen integrado (pdf + clase + test).md',
  status: 'active',
  created_at: now,
  updated_at: now,
};

export const seedSourceChunksTema17General: SourceChunk[] = [
  {
    id: 'chunk_t17g_1',
    topic_id: TOPIC,
    page_number: 1,
    article_reference: 'Arts. 54-57 LPAC',
    raw_text: 'Los procedimientos se inician de oficio o a solicitud del interesado. Antes del inicio, el órgano competente puede abrir un período de información o actuaciones previas, que en materia sancionadora se orientan a determinar los hechos, identificar a los presuntos responsables y precisar las circunstancias. Las medidas provisionales las adopta el órgano que resuelve si el procedimiento está iniciado y el órgano que inicia o instruye si se adoptan antes, en este caso con urgencia inaplazable y con deber de pronunciarse en el acuerdo de iniciación dictado en quince días. El art. 56.4 prohíbe las que causen perjuicio de difícil o imposible reparación. La acumulación la acuerda el órgano que inicia o tramita y contra ella no cabe recurso.',
    summary: 'Iniciación, actuaciones previas, medidas provisionales y acumulación.',
    order_index: 1,
  },
  {
    id: 'chunk_t17g_2',
    topic_id: TOPIC,
    page_number: 2,
    article_reference: 'Arts. 58-62 LPAC',
    raw_text: 'Las formas de iniciación de oficio son propia iniciativa, orden superior, petición razonada de otros órganos y denuncia. La petición razonada no vincula, pero si no se inicia deben comunicarse los motivos. La denuncia exige identidad del denunciante y relato de los hechos, con fecha de comisión si son infracción, y solo obliga a informar al denunciante cuando invoca perjuicio patrimonial de las AAPP. El denunciante infractor puede quedar exento si es el primero en aportar pruebas y repara el perjuicio, o reducida su sanción si aporta valor añadido significativo; en ambos casos debe cesar y no destruir pruebas. Denunciar no confiere por sí solo la condición de interesado.',
    summary: 'Formas de inicio de oficio, petición razonada, denuncia y clemencia.',
    order_index: 2,
  },
  {
    id: 'chunk_t17g_3',
    topic_id: TOPIC,
    page_number: 3,
    article_reference: 'Arts. 63-65 LPAC',
    raw_text: 'El procedimiento sancionador se inicia siempre de oficio y exige separación entre el órgano instructor y el que resuelve; sin procedimiento la sanción es nula de pleno derecho. No se inicia un nuevo procedimiento por conducta continuada hasta que la primera resolución sea ejecutiva. El acuerdo de iniciación contiene la identificación del presunto responsable, hechos y calificación, instructor y secretario en su caso, órgano que resuelve, medidas provisionales y la indicación del art. 64.1.f. Excepcionalmente, el art. 64.3 permite completar la calificación mediante pliego de cargos. En responsabilidad patrimonial iniciada de oficio se conceden diez días a los lesionados y el procedimiento continúa aunque no se personen.',
    summary: 'Sancionador, pliego de cargos y responsabilidad patrimonial.',
    order_index: 3,
  },
  {
    id: 'chunk_t17g_4',
    topic_id: TOPIC,
    page_number: 4,
    article_reference: 'Arts. 66-69 LPAC',
    raw_text: 'La solicitud contiene nombre y apellidos, medio electrónico o lugar físico para notificaciones, hechos, razones y petición, lugar y fecha, firma y código de identificación del órgano. El correo electrónico y el teléfono sirven solo para avisos. El art. 66.2 dice «podrán» formularse en una única solicitud. La prescripción de la responsabilidad patrimonial es de un año y en daños físicos o psíquicos se computa desde la curación o la determinación de secuelas. El art. 68 concede diez días de subsanación, ampliables hasta cinco salvo en selectivos y de concurrencia competitiva, y traslada la fecha de presentación a la subsanación electrónica de los obligados. El art. 69 regula la declaración responsable y la comunicación, con eficacia desde la presentación y imposibilidad de continuar si hay inexactitud esencial.',
    summary: 'Solicitud, prescripción, subsanación, declaración responsable y comunicación.',
    order_index: 4,
  },
  {
    id: 'chunk_t17g_5',
    topic_id: TOPIC,
    page_number: 5,
    article_reference: 'Arts. 70-74 LPAC',
    raw_text: 'El expediente es electrónico, se forma por agregación ordenada de documentos y se remite completo, foliado, autentificado y con índice autentificado. Se excluyen notas, borradores y juicios de valor, salvo los informes preceptivos y facultativos solicitados antes de la resolución. El impulso es de oficio y respeta celeridad, transparencia y publicidad; el orden de incoación solo se altera por orden motivada del titular de la unidad. El art. 73 concede diez días para los trámites y admite la actuación dentro del día de notificación de la resolución de decaimiento. Las cuestiones incidentales no suspenden, salvo la recusación.',
    summary: 'Ordenación, expediente, impulso, trámites y cuestiones incidentales.',
    order_index: 5,
  },
  {
    id: 'chunk_t17g_6',
    topic_id: TOPIC,
    page_number: 6,
    article_reference: 'Arts. 76-78 LPAC',
    raw_text: 'Las alegaciones se formulan en cualquier momento anterior al trámite de audiencia y no tienen plazo fijo; los defectos de tramitación se alegan en todo momento. El período ordinario de prueba es de diez a treinta días y el extraordinario de hasta diez, solo a petición de los interesados. El instructor solo rechaza las pruebas manifiestamente improcedentes o innecesarias, mediante resolución motivada. En discriminación, la carga de la justificación objetiva y razonable se invierte. Los documentos de funcionarios con condición de autoridad hacen prueba salvo prueba en contrario, y la valoración que sea fundamento básico debe constar en la propuesta. La práctica de la prueba se comunica con antelación suficiente consignando lugar, fecha y hora.',
    summary: 'Alegaciones, prueba, actas de autoridad y práctica de la prueba.',
    order_index: 6,
  },
  {
    id: 'chunk_t17g_7',
    topic_id: TOPIC,
    page_number: 7,
    article_reference: 'Arts. 79-83 LPAC',
    raw_text: 'Los informes son facultativos y no vinculantes salvo disposición expresa, se emiten electrónicamente en diez días y los emitidos fuera de plazo pueden no tenerse en cuenta. En responsabilidad patrimonial, el informe del servicio es preceptivo y el dictamen del Consejo de Estado se exige desde 50.000 euros, con plazo de dos meses; el CGPJ informa sobre el funcionamiento anormal de la Administración de Justicia. El trámite de audiencia se practica inmediatamente antes de la propuesta, en diez a quince días, y es prescindible si solo se tienen en cuenta los hechos y pruebas del interesado. La información pública exige un plazo mínimo de veinte días.',
    summary: 'Informes, dictámenes, audiencia e información pública.',
    order_index: 7,
  },
  {
    id: 'chunk_t17g_8',
    topic_id: TOPIC,
    page_number: 8,
    article_reference: 'BOE-A-2015-10565 y fuentes de clase',
    raw_text: 'Texto consolidado de la Ley 39/2015 consultado el 26-11-2026 para completar los huecos del PDF (arts. 56.4, 64.3, 75 y 96.6) y verificar las cifras y los plazos. La clase cubrió las diapositivas 1 a 22, arts. 54 a 78; los arts. 79 a 104 quedan pendientes de la siguiente sesión. El profesor señaló como preguntable la distinción antes/después en medidas provisionales, la petición razonada, la denuncia, la subsanación, la prescripción y la prueba.',
    summary: 'Verificación BOE, alcance de la clase y avisos de rigor.',
    order_index: 8,
  },
];

export const seedClustersTema17General: Cluster[] = [
  {
    id: 'cluster_t17g_previas',
    topic_id: TOPIC,
    name: 'Actuaciones previas, medidas provisionales y acumulación',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 54-57: formas de inicio, actuaciones previas del art. 55 (quién las realiza), medidas provisionales antes/después del inicio, límite del art. 56.4 y acumulación del art. 57.',
  },
  {
    id: 'cluster_t17g_oficio',
    topic_id: TOPIC,
    name: 'Iniciación de oficio: denuncia, sancionador y responsabilidad patrimonial',
    type: 'classification',
    priority: 'critical',
    description: 'Arts. 58-65: propia iniciativa, orden superior, petición razonada, denuncia y clemencia, separación de órganos en el sancionador, pliego de cargos y lessons de oficio en responsabilidad patrimonial.',
  },
  {
    id: 'cluster_t17g_solicitud',
    topic_id: TOPIC,
    name: 'Iniciación a solicitud del interesado y subsanación',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 66-69: contenido de la solicitud, avisos frente a notificación, pluralidad del art. 66.2, prescripción del art. 67, subsanación del art. 68 y declaración responsable/comunicación del art. 69.',
  },
  {
    id: 'cluster_t17g_ordenacion',
    topic_id: TOPIC,
    name: 'Ordenación del procedimiento',
    type: 'procedural',
    priority: 'high',
    description: 'Arts. 70-74: expediente electrónico, impulso de oficio, orden de incoación, concentración de trámites, cumplimiento de trámites del art. 73 y cuestiones incidentales del art. 74.',
  },
  {
    id: 'cluster_t17g_instruccion',
    topic_id: TOPIC,
    name: 'Instrucción: alegaciones, prueba y práctica de la prueba',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 76-78: alegaciones sin plazo fijo, defectos de tramitación en todo momento, períodos ordinario y extraordinario de prueba, rechazo motivado, actas de autoridad y práctica de la prueba.',
  },
  {
    id: 'cluster_t17g_garantias',
    topic_id: TOPIC,
    name: 'Garantías de instrucción: informes, audiencia e información pública',
    type: 'conceptual',
    priority: 'high',
    description: 'Arts. 79-83: informes facultativos y no vinculantes, informes del art. 81, trámite de audiencia de 10 a 15 días e información pública de mínimo 20 días.',
  },
];

export const seedConfusionPairsTema17General: ConfusionPair[] = [
  {
    id: 'pair_t17g_medidas_antes_despues',
    topic_id: TOPIC,
    concept_a: 'Medidas provisionales antes del inicio (art. 56.2)',
    concept_b: 'Medidas provisionales iniciado el procedimiento (art. 56.1)',
    discriminating_cue: 'Antes: órgano que inicia o instruye y urgencia inaplazable. Después: órgano que resuelve y sin exigencia de urgencia.',
    common_trap: 'Invertir los órganos competentes o exigir urgencia también después del inicio.',
    legal_basis_a: 'Art. 56.2 LPAC',
    legal_basis_b: 'Art. 56.1 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t17g_acumulacion_vs_iniciacion',
    topic_id: TOPIC,
    concept_a: 'Acuerdo de acumulación (art. 57)',
    concept_b: 'Acuerdo de iniciación que confirma medidas (art. 56.2)',
    discriminating_cue: 'Contra la acumulación no cabe recurso; contra el acuerdo de iniciación relativo a las provisionalísimas sí procede el recurso que proceda.',
    common_trap: 'Generalizar la irrecurribilidad a todos los acuerdos de tramitación.',
    legal_basis_a: 'Art. 57 LPAC',
    legal_basis_b: 'Art. 56.2 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t17g_peticion_vs_denuncia',
    topic_id: TOPIC,
    concept_a: 'Petición razonada de otro órgano (art. 61)',
    concept_b: 'Denuncia (art. 62)',
    discriminating_cue: 'La petición razonada no vincula pero obliga a comunicar los motivos si no se inicia; la denuncia solo genera esa obligación cuando invoca perjuicio patrimonial de las AAPP.',
    common_trap: 'Atribuir la obligación de motivar siempre a la denuncia y nunca a la petición razonada.',
    legal_basis_a: 'Art. 61 LPAC',
    legal_basis_b: 'Art. 62.3 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t17g_subsanacion_vs_tramites',
    topic_id: TOPIC,
    concept_a: 'Subsanación de la solicitud (art. 68)',
    concept_b: 'Cumplimiento de trámites (art. 73)',
    discriminating_cue: 'El art. 68 es solo para la solicitud inicial, con 10 días ampliables hasta 5 salvo selectivos/concurrencia; el art. 73 rige durante el procedimiento, con 10 días salvo otro plazo normativo.',
    common_trap: 'Aplicar la ampliación de cinco días a los trámites del art. 73 o confundir sus plazos.',
    legal_basis_a: 'Art. 68 LPAC',
    legal_basis_b: 'Art. 73 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t17g_declaracion_vs_comunicacion',
    topic_id: TOPIC,
    concept_a: 'Declaración responsable (art. 69)',
    concept_b: 'Comunicación (art. 69)',
    discriminating_cue: 'Ambas surten efecto desde la presentación, pero solo la comunicación puede presentarse después del inicio si la ley lo prevé expresamente; no caben ambas acumulativamente.',
    common_trap: 'Permitir presentar la declaración responsable después de iniciar la actividad.',
    legal_basis_a: 'Art. 69.1 LPAC',
    legal_basis_b: 'Art. 69.2 LPAC',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t17g_alegaciones_vs_audiencia',
    topic_id: TOPIC,
    concept_a: 'Alegaciones (art. 76)',
    concept_b: 'Trámite de audiencia (art. 82)',
    discriminating_cue: 'Las alegaciones no tienen plazo fijo y se formulan hasta antes de la audiencia; la audiencia tiene un plazo de 10 a 15 días inmediatamente anterior a la propuesta de resolución.',
    common_trap: 'Asignar 10 o 15 días a las alegaciones del art. 76.',
    legal_basis_a: 'Art. 76 LPAC',
    legal_basis_b: 'Art. 82 LPAC',
    severity: 'high',
    status: 'validated',
  },
];

export const seedAtomsTema17General: Atom[] = [
  {
    id: 'atom-t17g-1',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'De oficio o a solicitud del interesado. El art. 54 LPAC dispone que los procedimientosadministrativos podrán iniciarse de oficio o a solicitud del interesado. Es la distinción básica que organiza todo el tema.',
    legal_basis: 'Art. 54 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-2',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Conocer las circunstancias del caso y la conveniencia de iniciar el procedimiento. El art. 55.1 LPAC permite abrir un período de información o actuaciones previas para conocer las circunstancias del caso concreto y la conveniencia o no de iniciar el procedimiento. Es una actuación anterior al inicio.',
    legal_basis: 'Art. 55.1 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-3',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La persona u órgano que determine el órgano competente para iniciar o resolver. El art. 55 LPAC atribuye las actuaciones previas a los órganos con funciones de investigación, averiguación e inspección y, en su defecto, a la persona u órgano que determine el órgano competente para la iniciación o resolución. El profesor subrayó que el órgano que inicia o resuelve no las ejecuta por sí mismo.',
    legal_basis: 'Art. 55 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-4',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'El órgano administrativo competente para resolver. El art. 56.1 LPAC atribuye al órgano competente para resolver la adopción de medidas provisionales una vez iniciado el procedimiento, de oficio o a instancia de parte y de forma motivada.',
    legal_basis: 'Art. 56.1 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-5',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La urgencia inaplazable solo se exige cuando se adoptan antes del inicio. El art. 56.2 LPAC exige casos de urgencia inaplazable y protección provisional de los intereses implicados solo para las medidas adoptadas antes de la iniciación. Iniciado el procedimiento, el art. 56.1 no exige ese presupuesto.',
    legal_basis: 'Art. 56.2 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-6',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Dentro de los 15 días siguientes; si el acuerdo omite pronunciamiento, las medidas quedan sin efecto. El art. 56.2 LPAC dispone que las medidas deberán ser confirmadas, modificadas o levantadas en el acuerdo de iniciación, que debe efectuarse dentro de los quince días siguientes a su adopción. Quedan sin efecto si no se inicia en plazo o si el acuerdo no contiene pronunciamiento expreso.',
    legal_basis: 'Art. 56.2 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-7',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Sí, el acuerdo de iniciación podrá ser objeto del recurso que proceda. El art. 56.2 LPAC termina señalando que el acuerdo de iniciación «podrá ser objeto del recurso que proceda». No se confunda con el acuerdo de acumulación del art. 57, contra el que no procede recurso alguno.',
    legal_basis: 'Art. 56.2 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-8',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'No pueden causar perjuicio de difícil o imposible reparación ni violar derechos amparados por las leyes. El art. 56.4 LPAC prohíbe adoptar medidas provisionales que puedan causar perjuicio de difícil o imposible reparación a los interesados o que impliquen violación de derechos amparados por las leyes. Es un límite material que se añade al principio de proporcionalidad.',
    legal_basis: 'Art. 56.4 LPAC (BOE-A-2015-10565)',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-9',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El órgano que inicie o tramite el procedimiento. El art. 57 LPAC atribuye la acumulación al órgano administrativo que inicie o tramite, de oficio o a instancia de parte, siempre que sea el mismo órgano quien deba tramitar y resolver. El acuerdo de acumulación no es recurrible.',
    legal_basis: 'Art. 57 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-10',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No, contra el acuerdo de acumulación no procederá recurso alguno. El art. 57 LPAC cierra el régimen de la acumulación con la regla de que contra el acuerdo no procederá recurso alguno. La disconformidad podrá manifestarse, en su caso, contra la resolución final.',
    legal_basis: 'Art. 57 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-11',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La detención preventiva del presunto responsable. El art. 56.1 LPAC enumera medidas como la suspensión temporal de actividades, fianzas, retirada o intervención de bienes, embargo preventivo, depósito de cosa mueble, intervención de ingresos ilícitos, consignación de cantidades y retención de ingresos a cuenta, además de las previstas por leyes. La detención preventiva no está en esa lista.',
    legal_basis: 'Art. 56.1 LPAC',
    cluster_id: 'cluster_t17g_previas',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-12',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Propia iniciativa, orden superior, petición razonada de otros órganos y denuncia. El art. 58 LPAC enumera cuatro formas de promover la iniciación de oficio: propia iniciativa del órgano competente, orden superior, petición razonada de otros órganos y denuncia. La solicitud del interesado no es una forma de inicio de oficio.',
    legal_basis: 'Art. 58 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-13',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Debe comunicar al órgano peticionario los motivos por los que no inicia. El art. 61 LPAC establece que la petición razonada no vincula al órgano competente, pero si decide no iniciar debe comunicar los motivos al órgano que la formuló. El profesor lo repitió como matiz fundamental.',
    legal_basis: 'Art. 61 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-14',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La identidad del denunciante y el relato de los hechos, con la fecha de comisión si son infracción. El art. 62.2 LPAC exige expresar la identidad de la persona o personas que presentan la denuncia y el relato de los hechos. Si pudieran constituir infracción, deben recoger la fecha de comisión y, cuando sea posible, la identificación de los presuntos responsables.',
    legal_basis: 'Art. 62.2 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-15',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Cuando la denuncia invoca un perjuicio en el patrimonio de las Administraciones Públicas. El art. 62.3 LPAC limita esas obligaciones a las denuncias que invoquen un perjuicio en el patrimonio de las Administraciones Públicas. En los demás casos no existe obligación de información frente al denunciante.',
    legal_basis: 'Art. 62.3 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-16',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Cesar en la infracción y no haber destruido elementos de prueba. El art. 62.4 LPAC exige en todo caso que el denunciante cese en la participación en la infracción y no haya destruido elementos de prueba relacionados con el objeto de la denuncia. La exención añade ser el primero en aportar pruebas y reparar el perjuicio; la reducción exige valor añadido significativo.',
    legal_basis: 'Art. 62.4 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-17',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No, la denuncia no confiere por sí sola la condición de interesado. El art. 62.5 LPAC dispone que la presentación de una denuncia no confiere por sí sola la condición de interesado. Quien denuncia puede serlo además si defiende intereses legítimos propios o colectivos, pero no por el mero hecho de denunciar.',
    legal_basis: 'Art. 62.5 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-18',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Deben ser órganos distintos: el instructor y el que resuelve nunca pueden coincidir. En el procedimiento sancionador se debe establecer la debida separación entre la fase instructora y la sancionadora; el instructor y el órgano que resuelve son siempre distintos. Sin procedimiento previo, la sanción sería nula de pleno derecho.',
    legal_basis: 'Arts. 63 y 64 LPAC; art. 47 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-19',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Cuando haya recaído una primera resolución sancionadora con carácter ejecutivo. La ley impide iniciar nuevos procedimientos por conductas tipificadas en cuya comisión el infractor persista de forma continuada hasta que no haya recaído una primera resolución sancionadora con carácter ejecutivo. No basta con que la resolución esté notificada si aún cabe recurso.',
    legal_basis: 'Art. 63 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-20',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Puede realizarse excepcionalmente una calificación posterior mediante pliego de cargos. El art. 64.3 LPAC permite excepcionalmente, cuando no existan elementos suficientes para la calificación inicial, realizarla en fase posterior mediante pliego de cargos notificado a los interesados. No es un modo habitual de actuar.',
    legal_basis: 'Art. 64.3 LPAC (BOE-A-2015-10565)',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-21',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Diez días; el procedimiento se instruye aunque no se personen. El art. 65.2 LPAC concede diez días a los presuntos lesionados para aportar alegaciones, documentos o información y proponer pruebas. El procedimiento se instruirá aunque no se personen en el plazo establecido.',
    legal_basis: 'Art. 65.2 LPAC',
    cluster_id: 'cluster_t17g_oficio',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-22',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Sirven únicamente para avisar de que hay una notificación puesta a disposición. El art. 66.1.b LPAC permite aportar correo electrónico o dispositivos para que las Administraciones avisen del envío o puesta a disposición de la notificación. El aviso no sustituye a la notificación en papel ni a la puesta a disposición en la sede electrónica.',
    legal_basis: 'Art. 66.1.b LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-23',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Podrán formularse en una única solicitud, salvo que la norma reguladora disponga otra cosa. El art. 66.2 LPAC dice «podrán formularse en una única solicitud», no «serán». Por tanto es una facultad, no una obligación, y la norma reguladora del procedimiento específico puede disponer otra cosa.',
    legal_basis: 'Art. 66.2 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-24',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Desde la curación o la determinación del alcance de las secuelas. El art. 67.1 LPAC fija el plazo de un año desde que se produjo el hecho o se manifestó el efecto lesivo, y en daños físicos o psíquicos desde la curación o la determinación del alcance de las secuelas. El momento del daño debe indicarse igualmente porque la indemnización se actualiza desde que se produjo.',
    legal_basis: 'Art. 67.1 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-25',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Diez días; si no subsana, se le tiene por desistido previa resolución. El art. 68.1 LPAC concede diez días para subsanar o acompañar los documentos preceptivos, con indicación de que, de no hacerlo, se tendrá por desistido de la petición previa resolución dictada en los términos del art. 21.',
    legal_basis: 'Art. 68.1 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-26',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No cabe en selectivos ni de concurrencia competitiva; en los demás, hasta cinco días. El art. 68.1 LPAC permiteampliar prudencialmente el plazo hasta cinco días cuando la aportación de documentos presente dificultades especiales, pero excluye los procedimientos selectivos y los de concurrencia competitiva.',
    legal_basis: 'Art. 68.1 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-27',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La de la subsanación electrónica, no la de la presentación en papel. El art. 68.5 LPAC dispone que, si los obligados a relacionarse electrónicamente presentan la solicitud presencialmente, se les requerirá su subsanación y se considerará fecha de presentación aquella en que se haya realizado la subsanación electrónica.',
    legal_basis: 'Art. 68.5 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-28',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No: solo la comunicación puede presentarse después si la legislación lo prevé expresamente. El art. 69 LPAC permite el reconocimiento o ejercicio del derecho o el inicio de la actividad desde el día de la presentación y añade que, excepcionalmente y solo respecto de las comunicaciones, puede comunicarse después si la legislación lo prevé expresamente. Las declaraciones responsables se presentan siempre antes.',
    legal_basis: 'Art. 69 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-29',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La imposibilidad de continuar la actividad; además, la resolución puede impedir instar un nuevo procedimiento. El art. 69 LPAC determina la imposibilidad de continuar con el ejercicio del derecho o actividad desde que se tenga constancia de los hechos, sin perjuicio de responsabilidades. La resolución puede además disponer la restitución de la situación jurídica y la imposibilidad de instar un nuevo procedimiento durante un tiempo.',
    legal_basis: 'Art. 69 LPAC',
    cluster_id: 'cluster_t17g_solicitud',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-30',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento de la resolución. El art. 70 LPAC define el expediente como el conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento a la resolución administrativa, así como las diligencias encaminadas a ejecutarla, y le asigna formato electrónico.',
    legal_basis: 'Art. 70 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-31',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Las notas, borradores y juicios de valor, salvo los informes solicitados antes de la resolución. El art. 70 LPAC excluye la información auxiliar o de apoyo: notas, borradores, opiniones, resúmenes, comunicaciones e informes internos y juicios de valor, salvo los informes preceptivos y facultativos solicitados antes de la resolución que ponga fin al procedimiento.',
    legal_basis: 'Art. 70 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-32',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Completo, foliado, autentificado y acompañado de un índice autentificado. El art. 70 LPAC exige remitir el expediente completo, foliado, autentificado y acompañado de un índice asimismo autentificado, conforme al Esquema Nacional de Interoperabilidad. La autenticación garantiza la integridad e inmutabilidad del expediente.',
    legal_basis: 'Art. 70 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-33',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El avance del procedimiento ya iniciado, por impulso de la Administración, con celeridad, transparencia y publicidad. El art. 71 LPAC somete la tramitación al principio de celeridad y dispone que se impulsará de oficio en todos sus trámites, respetando transparencia y publicidad. El impulso es distinto del inicio de oficio, que es una forma de comenzar el procedimiento.',
    legal_basis: 'Art. 71 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-34',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Solo por orden motivada del titular de la unidad, de la que quede constancia. El art. 71 LPAC exige el orden riguroso de incoación en asuntos de homogénea naturaleza y solo permite alterarlo por orden motivada del titular de la unidad, de la que quede constancia. Su incumplimiento puede generar responsabilidad disciplinaria y, en su caso, remoción del puesto.',
    legal_basis: 'Art. 71 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-35',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Hasta el mismo día en que se notifique la resolución de decaimiento. El art. 73.3 LPAC declara la posibilidad de declarar el decaimiento, pero admite la actuación del interesado si se produce antes o dentro del día en que se notifique la resolución en que se tenga por transcurrido el plazo.',
    legal_basis: 'Art. 73.3 LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-36',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No suspenden, salvo la recusación. El art. 74 LPAC dispone que las cuestiones incidentales, incluso las relativas a la nulidad de actuaciones, no suspenderán la tramitación, salvo la recusación. El art. 22.2.c confirma que la recusación sí produce esa suspensión.',
    legal_basis: 'Art. 74 LPAC; art. 22.2.c LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-37',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Suspende la tramitación mientras el superior jerárquico resuelve sobre la recusación. El art. 22.2.c LPAC atribuye efecto suspensivo a la recusación. Mientras el superior jerárquico determina si concurre la causa (amistad íntima, enemistad manifiesta, parentesco, etc.), el procedimiento queda suspendido.',
    legal_basis: 'Art. 22.2.c LPAC',
    cluster_id: 'cluster_t17g_ordenacion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-38',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No: pueden formularse en cualquier momento anterior al trámite de audiencia. El art. 76 LPAC permite a los interesados aducir alegaciones y aportar documentos en cualquier momento anterior al trámite de audiencia. No hay un plazo fijo de diez, quince días ni un mes; el límite es el trámite de audiencia.',
    legal_basis: 'Art. 76 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-39',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'En todo momento, incluso después de finalizada la instrucción. El segundo párrafo del art. 76 LPAC permite alegar en todo momento los defectos de tramitación, en especial la paralización, la infracción de plazos preceptivos o la omisión de trámites subsanables. Puede dar lugar a responsabilidad disciplinaria.',
    legal_basis: 'Art. 76 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-40',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'No inferior a diez ni superior a treinta días. El art. 77.1 LPAC establece que el período ordinario de prueba no será superior a treinta días ni inferior a diez cuando la Administración no tenga por ciertos los hechos o la naturaleza del procedimiento lo exija.',
    legal_basis: 'Art. 77.1 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t17g-41',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'No superior a diez días y solo a petición de los interesados. El art. 77.1 LPAC prevé que, cuando lo considere necesario y a petición de los interesados, el instructor pueda acordar un período extraordinario de prueba no superior a diez días.',
    legal_basis: 'Art. 77.1 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-42',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Solo si es manifiestamente improcedente o innecesaria, mediante resolución motivada. El art. 77.2 LPAC permite al instructor rechazar las pruebas propuestas únicamente cuando sean manifiestamente improcedentes o innecesarias, y exige que lo haga mediante resolución motivada.',
    legal_basis: 'Art. 77.2 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-43',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Aportar una justificación objetiva y razonable, suficientemente probada, de las medidas adoptadas. El art. 77.3 LPAC dispone que, aportados indicios fundados de discriminación, corresponde a la persona a quien se impute la situación discriminatoria aportar una justificación objetiva y razonable, suficientemente probada, de las medidas adoptadas y su proporcionalidad.',
    legal_basis: 'Art. 77.3 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t17g-44',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Hacen prueba de los hechos constatados, salvo que se acredite lo contrario. El art. 77.4 LPAC reconoce valor probatorio a los documentos formalizados por funcionarios a los que se reconoce la condición de autoridad y en los que, observando los requisitos legales, se recojan hechos constatados. La presunción cede si se acredita lo contrario.',
    legal_basis: 'Art. 77.4 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-45',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Sí, si constituye el fundamento básico de la decisión. El art. 77.5 LPAC exige incluir en la propuesta de resolución la valoración de las pruebas cuando constituya el fundamento básico de la decisión por ser pieza imprescindible para la correcta evaluación de los hechos.',
    legal_basis: 'Art. 77.5 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-46',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Comunicarlo con antelación suficiente, consignando lugar, fecha y hora, y advertir de la posibilidad de nombrar técnicos. El art. 78 LPAC exige comunicar a los interesados con antelación suficiente el inicio de las actuaciones, consignando lugar, fecha y hora, advirtiendo en su caso de que pueden nombrar técnicos que les asistan. Si hay gastos no soportados por la Administración, puede exigir anticipo a reserva de liquidación definitiva.',
    legal_basis: 'Art. 78 LPAC',
    cluster_id: 'cluster_t17g_instruccion',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-47',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Salvo disposición expresa en contrario, son facultativos y no vinculantes. El art. 80.1 LPAC dispone que los informes serán facultativos y no vinculantes salvo disposición expresa en contrario. Se solicitarán los preceptivos, citando el precepto que los exija, y los que se juzguen necesarios, fundamentando su conveniencia.',
    legal_basis: 'Art. 80.1 LPAC',
    cluster_id: 'cluster_t17g_garantias',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-48',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Inmediatamente antes de la propuesta de resolución, en un plazo de diez a quince días. El art. 82 LPAC sitúa el trámite de audiencia inmediatamente antes de redactar la propuesta de resolución y le asigna un plazo no inferior a diez ni superior a quince días. Es anterior al informe jurídico y al dictamen del Consejo de Estado.',
    legal_basis: 'Art. 82 LPAC',
    cluster_id: 'cluster_t17g_garantias',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-49',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'En ningún caso inferior a veinte días. El art. 83 LPAC dispone que el plazo para formular alegaciones en el trámite de información pública no será en ningún caso inferior a veinte días. La comparecencia no otorga por sí misma la condición de interesado, pero quien presente alegaciones tiene derecho a respuesta razonada.',
    legal_basis: 'Art. 83 LPAC',
    cluster_id: 'cluster_t17g_garantias',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t17g-50',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Cuando las indemnizaciones reclamadas sean de cuantía igual o superior a 50.000 euros. El art. 81.2 LPAC exige el dictamen preceptivo del Consejo de Estado o del órgano consultivo autonómico cuando las indemnizaciones reclamadas sean de cuantía igual o superior a 50.000 euros, además de los supuestos de la Ley Orgánica 3/1980. El dictamen se emite en dos meses.',
    legal_basis: 'Art. 81.2 LPAC',
    cluster_id: 'cluster_t17g_garantias',
    tags: ['tema17', 'lpac'],
    difficulty: 2,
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
    stem: '¿Qué formas de iniciación reconoce la Ley 39/2015 para los procedimientos administrativos?',
    prompt: 'Distingue el régimen general del art. 54 de las cuatro vías de promover el inicio de oficio.',
    key: 'A',
    correct: {
      text: 'De oficio o a solicitud del interesado.',
      rule: 'El art. 54 LPAC dispone que los procedimientos administrativos podrán iniciarse de oficio o a solicitud del interesado. Es la distinción básica que organiza todo el tema. En el Test 1 el profesor advirtió del doble nivel: propia iniciativa, orden superior, petición razonada de otros órganos y denuncia son formas de promover el inicio de oficio (arts. 58-62), no una tercera o cuarta forma general del art. 54.',
    },
    distractors: [
      {
        text: 'Únicamente a solicitud del interesado, salvo en materia sancionadora, que se inicia siempre de oficio con independencia de la norma aplicable.',
        trap: 'hyper_narrow_statement',
        why: 'La ley reconoce ambas formas con carácter general; la regla del sancionador es una especialidad posterior, no una restricción del art. 54.',
      },
      {
        text: 'De oficio, a solicitud del interesado o por decisión judicial, que se añade como tercera vía cuando hay un conflicto entre particulares.',
        trap: 'conceptual_merger',
        why: 'La decisión judicial no es una forma de iniciación del procedimiento administrativo común en el art. 54.',
      },
      {
        text: 'Solo de oficio, porque la Administración es la única titular de la potestad de incoar un expediente administrativo.',
        trap: 'overbroad_statement',
        why: 'El art. 54 reconoce expresamente la iniciación a solicitud del interesado, típica del reconocimiento de derechos.',
      },
    ],
    legal: 'Art. 54 LPAC',
    cluster: 'cluster_t17g_previas',
    difficulty: 1,
  },
  // 2
  {
    stem: '¿Con qué finalidad puede el órgano competente abrir un período de información o actuaciones previas con anterioridad a la incoación del expediente?',
    prompt: 'Piensa en lo que la Administración necesita saber antes de decidir si incoa o no el expediente.',
    key: 'A',
    correct: {
      text: 'Conocer las circunstancias del caso y la conveniencia de iniciar el procedimiento.',
      rule: 'El art. 55.1 LPAC permite abrir un período de información o actuaciones previas para conocer las circunstancias del caso concreto y la conveniencia o no de iniciar el procedimiento. Es una actuación anterior al inicio.',
    },
    distractors: [
      {
        text: 'Para dictar la resolución definitiva que ponga fin al procedimiento ya iniciado, sustituyendo la fase de instrucción.',
        trap: 'temporal_confusion',
        why: 'Las actuaciones previas son anteriores al inicio; la resolución final es posterior a la instrucción.',
      },
      {
        text: 'Para imponer una sanción inmediata sin necesidad de tramitar el oportuno procedimiento administrativo sancionador.',
        trap: 'factual_misapplication',
        why: 'La información previa no sanciona: solo recaba datos para decidir sobre la incoación.',
      },
      {
        text: 'Para notificar al interesado el acuerdo de iniciación y concederle el plazo de alegaciones previo a la audiencia.',
        trap: 'rule_exception_swap',
        why: 'La notificación del acuerdo de inicio y las alegaciones son actos posteriores a la incoación.',
      },
    ],
    legal: 'Art. 55.1 LPAC',
    cluster: 'cluster_t17g_previas',
    difficulty: 1,
  },
  // 3
  {
    stem: 'Si no existen órganos con funciones de investigación, averiguación e inspección en la materia, ¿quién realiza las actuaciones previas conforme al artículo 55 LPAC?',
    prompt: 'Distinguir entre realizar materialmente las actuaciones y designar a quien las realiza.',
    key: 'A',
    correct: {
      text: 'La persona u órgano que determine el órgano competente para iniciar o resolver.',
      rule: 'El art. 55 LPAC atribuye las actuaciones previas a los órganos con funciones de investigación, averiguación e inspección y, en su defecto, a la persona u órgano que determine el órgano competente para la iniciación o resolución. El profesor subrayó que el órgano que inicia o resuelve no las ejecuta por sí mismo.',
    },
    distractors: [
      {
        text: 'El propio órgano competente para iniciar o resolver, que las ejecuta directamente por ser quien decide sobre la incoación.',
        trap: 'wrong_competent_body',
        why: 'El precepto no dice que las realice ese órgano, sino que es quien determina quién las realiza.',
      },
      {
        text: 'Cualquier particular interesado que haya formulado la denuncia, que pasa a actuar como instructor de las actuaciones previas.',
        trap: 'conceptual_merger',
        why: 'El denunciante puede aportar datos, pero no tiene atribuida la función de investigar de oficio.',
      },
      {
        text: 'El órgano judicial competente por razón de la materia, previa autorización del Ministerio Fiscal.',
        trap: 'factual_misapplication',
        why: 'No interviene ningún órgano judicial en las actuaciones previas del art. 55 LPAC.',
      },
    ],
    legal: 'Art. 55 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_medidas_antes_despues',
    difficulty: 2,
  },
  // 4
  {
    stem: 'Una vez iniciado el procedimiento, ¿qué órgano es competente para adoptar las medidas provisionales conforme al artículo 56 LPAC?',
    prompt: 'Fíjate en el momento: antes de incoar y después de incoar no interviene el mismo órgano.',
    key: 'A',
    correct: {
      text: 'El órgano administrativo competente para resolver.',
      rule: 'El art. 56.1 LPAC atribuye al órgano competente para resolver la adopción de medidas provisionales una vez iniciado el procedimiento, de oficio o a instancia de parte y de forma motivada. En el Test 1 el profesor situó esta regla en una tríada: qué actuación se realiza, quién es el órgano competente y en qué momento; antes del inicio interviene el órgano que inicia o instruye, y después el que resuelve.',
    },
    distractors: [
      {
        text: 'El órgano competente para iniciar o instruir, que es el mismo que las adoptó antes del inicio del procedimiento.',
        trap: 'rule_exception_swap',
        why: 'Antes del inicio interviene el órgano que inicia o instruye; una vez iniciado, el competente es el que resuelve.',
      },
      {
        text: 'El instructor, con independencia de que exista un órgano distinto competente para dictar la resolución final.',
        trap: 'wrong_competent_body',
        why: 'El instructor tramita, pero la competencia para las medidas provisionales posteriores es del órgano que resuelve.',
      },
      {
        text: 'El denunciante o los terceros interesados, a instancia de los cuales se adoptan las medidas de forma motivada.',
        trap: 'conceptual_merger',
        why: 'Los interesados pueden instarlas, pero la competencia para adoptarlas es administrativa.',
      },
    ],
    legal: 'Art. 56.1 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_medidas_antes_despues',
    difficulty: 2,
  },
  // 5
  {
    stem: '¿Qué requisito distingue las medidas provisionales adoptadas antes del inicio del procedimiento de las adoptadas una vez iniciado?',
    prompt: 'Cada momento tiene su causa: antes del inicio se exige un plus de rigor.',
    key: 'A',
    correct: {
      text: 'La urgencia inaplazable y la protección provisional de los intereses implicados.',
      rule: 'El art. 56.2 LPAC exige casos de urgencia inaplazable y protección provisional de los intereses implicados solo para las medidas adoptadas antes de la iniciación. Iniciado el procedimiento, el art. 56.1 no exige ese presupuesto y basta la motivación. En el Test 1 el profesor contrastó además las causas de cada fase: urgencia y protección para adoptar antes; circunstancias sobrevenidas o no tenidas en cuenta para alzar o modificar después.',
    },
    distractors: [
      {
        text: 'La urgencia inaplazable se exige tanto antes como después del inicio, sin distinción entre ambos momentos.',
        trap: 'overbroad_statement',
        why: 'El requisito de urgencia es propio de las medidas provisionalísimas previas al inicio.',
      },
      {
        text: 'La motivación solo es necesaria cuando se adoptan antes del inicio; una vez iniciado el procedimiento no hay que motivarlas.',
        trap: 'rule_exception_swap',
        why: 'Ambos apartados exigen motivación; lo que cambia es la urgencia y el órgano competente.',
      },
      {
        text: 'La aprobación judicial previa, que sustituye a la motivación administrativa en cualquiera de los dos momentos.',
        trap: 'factual_misapplication',
        why: 'No se requiere autorización judicial para adoptar medidas provisionales en el procedimiento administrativo común.',
      },
    ],
    legal: 'Art. 56.2 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_medidas_antes_despues',
    difficulty: 2,
  },
  // 6
  {
    stem: '¿En qué plazo debe efectuarse el acuerdo de iniciación que confirma, modifica o levanta unas medidas provisionalísimas, y qué ocurre si no se pronuncia sobre ellas?',
    prompt: 'Quince días hábiles, con dos fallos posibles y un acuerdo de inicio recurrible.',
    key: 'A',
    correct: {
      text: 'Quince días; quedan sin efecto si no hay pronunciamiento expreso.',
      rule: 'El art. 56.2 LPAC dispone que las medidas deberán ser confirmadas, modificadas o levantadas en el acuerdo de iniciación, que debe efectuarse dentro de los quince días hábiles siguientes a su adopción. Quedan sin efecto si no se inicia en plazo o si el acuerdo no contiene pronunciamiento expreso. En el Test 1 el profesor insistió en los dos incumplimientos: no dictar el acuerdo en plazo o dictarlo sin pronunciarse sobre las medidas; además, el acuerdo de iniciación podrá ser objeto del recurso que proceda.',
    },
    distractors: [
      {
        text: 'Dentro de los 10 días hábiles, y las medidas se mantienen automáticamente hasta que recaiga la resolución final.',
        trap: 'numeric_substitution',
        why: 'El plazo es de 15 días y la falta de pronunciamiento exprés deja sin efecto las medidas.',
      },
      {
        text: 'Dentro de los 30 días naturales, con posibilidad de prórroga si la complejidad del expediente así lo aconseja.',
        trap: 'factual_misapplication',
        why: 'Ni el plazo de 30 días ni la prórroga aparecen en el art. 56.2.',
      },
      {
        text: 'Dentro de los 15 días, pero si no se dicta acuerdo en plazo las medidas se convierten en definitivas.',
        trap: 'exception_ignored',
        why: 'La consecuencia de no iniciar en plazo es que las medidas quedan sin efecto, no que se consoliden.',
      },
    ],
    legal: 'Art. 56.2 LPAC',
    cluster: 'cluster_t17g_previas',
    difficulty: 2,
  },
  // 7
  {
    stem: '¿Cabe algún recurso contra la decisión sobre unas provisionalísimas que se adopta al incoar el expediente?',
    prompt: 'Contrasta acto de trámite cualificado con la irrecurribilidad del acuerdo de acumulación.',
    key: 'A',
    correct: {
      text: 'Sí, el acuerdo de iniciación podrá ser objeto del recurso que proceda.',
      rule: 'El art. 56.2 LPAC termina señalando que el acuerdo de iniciación «podrá ser objeto del recurso que proceda». No se confunda con el acuerdo de acumulación del art. 57, contra el que no procede recurso alguno. El profesor lo explicó como acto de trámite cualificado: mantener una medida como el cierre de una planta puede causar daño irreparable o indefensión si luego no se sanciona; esa calificación es didáctica, la regla literal es la recurribilidad del acuerdo.',
    },
    distractors: [
      {
        text: 'No, porque se trata de un acto de trámite no cualificado cuya disconformidad debe reservarse para la resolución final.',
        trap: 'rule_exception_swap',
        why: 'La ley prevé expresamente recurso contra este acuerdo de iniciación; la irrecurribilidad es regla del art. 57.',
      },
      {
        text: 'Solo cabe recurso contencioso-administrativo, sin que pueda interponerse recurso administrativo previo.',
        trap: 'hyper_narrow_statement',
        why: 'La ley se refiere al recurso que proceda, sin limitarlo a la vía judicial.',
      },
      {
        text: 'Sí, pero únicamente si las medidas se han levantado, no cuando se confirman o modifican.',
        trap: 'factual_misapplication',
        why: 'El precepto no distingue entre confirmación, modificación o levantamiento.',
      },
    ],
    legal: 'Art. 56.2 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_acumulacion_vs_iniciacion',
    difficulty: 2,
  },
  // 8
  {
    stem: '¿Qué límite material impone el artículo 56.4 LPAC a la adopción de medidas provisionales?',
    prompt: 'Es un precepto que no aparece en las diapositivas y que se incorporó desde el BOE.',
    key: 'A',
    correct: {
      text: 'No pueden causar perjuicio de difícil o imposible reparación ni violar derechos amparados por las leyes.',
      rule: 'El art. 56.4 LPAC prohíbe adoptar medidas provisionales que puedan causar perjuicio de difícil o imposible reparación a los interesados o que impliquen violación de derechos amparados por las leyes. Es un límite material que se añade al principio de proporcionalidad.',
    },
    distractors: [
      {
        text: 'No hay límite material adicional: basta con que la medida sea proporcionada y necesaria para asegurar la eficacia de la resolución.',
        trap: 'exception_ignored',
        why: 'El art. 56.4 añade expresamente ese doble límite material.',
      },
      {
        text: 'Solo se prohíben las medidas que impliquen privación de libertad, con independencia del perjuicio patrimonial que puedan ocasionar.',
        trap: 'hyper_narrow_statement',
        why: 'La prohibición comprende también los perjuicios de difícil o imposible reparación.',
      },
      {
        text: 'Únicamente pueden adoptarse si el interesado afectado presta su consentimiento expreso por escrito.',
        trap: 'conceptual_merger',
        why: 'El consentimiento no es requisito del art. 56; las medidas son decisiones administrativas motivadas.',
      },
    ],
    legal: 'Art. 56.4 LPAC (BOE-A-2015-10565)',
    cluster: 'cluster_t17g_previas',
    difficulty: 3,
  },
  // 9
  {
    stem: '¿Qué órgano puede acordar la acumulación de varios procedimientos con identidad sustancial o íntima conexión?',
    prompt: 'El profesor insistió en que no es el órgano que resuelve.',
    key: 'A',
    correct: {
      text: 'El órgano que inicie o tramite el procedimiento.',
      rule: 'El art. 57 LPAC atribuye la acumulación al órgano administrativo que inicie o tramite, de oficio o a instancia de parte, siempre que sea el mismo órgano quien deba tramitar y resolver. El acuerdo de acumulación no es recurrible.',
    },
    distractors: [
      {
        text: 'El órgano competente para resolver, que es quien dictará la resolución única y por tanto debe decidir la acumulación.',
        trap: 'wrong_competent_body',
        why: 'El art. 57 dice expresamente que la acumulación la acuerda quien inicia o tramita.',
      },
      {
        text: 'Los propios interesados, mediante escrito conjunto, sin intervención de la Administración.',
        trap: 'conceptual_merger',
        why: 'Los interesados pueden instarla, pero el acuerdo lo dicta el órgano administrativo.',
      },
      {
        text: 'El superior jerárquico del órgano instructor, previa autorización motivada y notificación al Consejo de Estado.',
        trap: 'factual_misapplication',
        why: 'No se prevé intervención del superior jerárquico ni del Consejo de Estado en el art. 57.',
      },
    ],
    legal: 'Art. 57 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_acumulacion_vs_iniciacion',
    difficulty: 2,
  },
  // 10
  {
    stem: '¿Cabe recurso administrativo contra el acuerdo que acuerda la acumulación de procedimientos?',
    prompt: 'Es una de las preguntas de examen que el profesor señaló expresamente.',
    key: 'A',
    correct: {
      text: 'No, contra el acuerdo de acumulación no procederá recurso alguno.',
      rule: 'El art. 57 LPAC cierra el régimen de la acumulación con la regla de que contra el acuerdo no procederá recurso alguno. La disconformidad podrá manifestarse, en su caso, contra la resolución final.',
    },
    distractors: [
      {
        text: 'Sí, cabe recurso de alzada ante el superior jerárquico del órgano que acordó la acumulación.',
        trap: 'rule_exception_swap',
        why: 'La ley excluye expresamente todo recurso contra este acuerdo.',
      },
      {
        text: 'Sí, pero solo cuando la acumulación se haya acordado a instancia de parte y no de oficio.',
        trap: 'exception_ignored',
        why: 'La irrecurribilidad no depende de quien instó la acumulación.',
      },
      {
        text: 'No, pero únicamente mientras la resolución final no sea ejecutiva; después puede impugnarse la acumulación de forma autónoma.',
        trap: 'temporal_confusion',
        why: 'La regla es absoluta: contra el acuerdo de acumulación no cabe recurso en ningún momento.',
      },
    ],
    legal: 'Art. 57 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_acumulacion_vs_iniciacion',
    difficulty: 2,
  },
  // 11
  {
    stem: '¿Cuál de las siguientes NO es una medida provisional prevista en el artículo 56 LPAC?',
    prompt: 'La lista de letras de la a a la i es cerrada salvo la cláusula final.',
    key: 'A',
    correct: {
      text: 'La detención preventiva del presunto responsable.',
      rule: 'El art. 56.1 LPAC enumera medidas como la suspensión temporal de actividades, fianzas, retirada o intervención de bienes, embargo preventivo, depósito de cosa mueble, intervención de ingresos ilícitos, consignación de cantidades y retención de ingresos a cuenta, además de las previstas por leyes. La detención preventiva no está en esa lista.',
    },
    distractors: [
      {
        text: 'La prestación de fianzas, que figura como letra b) del listado de medidas provisionales.',
        trap: 'familiar_wording_trap',
        why: 'Las fianzas sí son una medida provisional expresamente prevista.',
      },
      {
        text: 'El embargo preventivo de bienes, rentas y cosas fungibles computables en metálico.',
        trap: 'true_but_irrelevant',
        why: 'El embargo preventivo es cierto que aparece en la letra d), pero por eso mismo no responde a la pregunta de cuál NO está prevista.',
      },
      {
        text: 'La retención de ingresos a cuenta que deban abonar las Administraciones Públicas.',
        trap: 'conceptual_merger',
        why: 'Esa retención es la letra h) de la lista legal y, por tanto, no es la opción que debe descartarse.',
      },
    ],
    legal: 'Art. 56.1 LPAC',
    cluster: 'cluster_t17g_previas',
    difficulty: 2,
  },
  // 12
  {
    stem: '¿Cuáles son las cuatro formas de iniciación de oficio de un procedimiento administrativo?',
    prompt: 'Son las cuatro vías de promover el inicio de oficio, no las formas generales del art. 54.',
    key: 'A',
    correct: {
      text: 'Propia iniciativa, orden superior, petición razonada y denuncia.',
      rule: 'El art. 58 LPAC enumera cuatro formas de promover la iniciación de oficio: propia iniciativa del órgano competente, orden superior, petición razonada de otros órganos y denuncia. La solicitud del interesado no es una forma de inicio de oficio. En el Test 1 el profesor insistió en que meter la petición razonada o la denuncia en la respuesta del art. 54 mezcla dos niveles de pregunta y repite indebidamente el inicio de oficio.',
    },
    distractors: [
      {
        text: 'Propia iniciativa, orden superior, denuncia y solicitud del interesado.',
        trap: 'conceptual_merger',
        why: 'La solicitud del interesado es la otra forma general de inicio, pero no es una forma de inicio de oficio.',
      },
      {
        text: 'Propia iniciativa, orden superior, petición razonada y resolución judicial firme.',
        trap: 'factual_misapplication',
        why: 'La resolución judicial no figura en el art. 58 como forma de inicio de oficio.',
      },
      {
        text: 'Orden superior, petición razonada, denuncia y acumulación de procedimientos conexos.',
        trap: 'true_but_irrelevant',
        why: 'La acumulación existe en el art. 57, pero es una actuación de ordenación, no una forma de inicio de oficio.',
      },
    ],
    legal: 'Art. 58 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 1,
  },
  // 13
  {
    stem: '¿Cuál es la consecuencia de que el órgano competente no comparta la petición razonada formulada por otro órgano para iniciar un procedimiento?',
    prompt: 'Distinguir la petición razonada de la denuncia.',
    key: 'A',
    correct: {
      text: 'Debe comunicar al órgano peticionario los motivos por los que no inicia.',
      rule: 'El art. 61 LPAC establece que la petición razonada no vincula al órgano competente, pero si decide no iniciar debe comunicar los motivos al órgano que la formuló. El profesor lo repitió como matiz fundamental.',
    },
    distractors: [
      {
        text: 'No tiene obligación alguna: la petición no vincula y, por tanto, tampoco obliga a dar explicaciones.',
        trap: 'exception_ignored',
        why: 'Aunque no vincula, la ley impone expresamente el deber de comunicar los motivos.',
      },
      {
        text: 'Debe iniciar el procedimiento necesariamente, porque la petición razonada de otro órgano es vinculante.',
        trap: 'rule_exception_swap',
        why: 'La petición razonada no vincula al órgano competente.',
      },
      {
        text: 'Debe elevar el expediente al superior jerárquico para que resuelva sobre la competencia controvertida.',
        trap: 'factual_misapplication',
        why: 'No hay elevación al superior: basta la comunicación de motivos al órgano peticionario.',
      },
    ],
    legal: 'Art. 61 LPAC',
    cluster: 'cluster_t17g_oficio',
    pair: 'pair_t17g_peticion_vs_denuncia',
    difficulty: 2,
  },
  // 14
  {
    stem: '¿Qué elementos debe expresar la denuncia para que pueda tenerse por válida a efectos del artículo 62 LPAC?',
    prompt: 'El profesor lo marcó como superimportante y conectó la fecha con la prescripción.',
    key: 'A',
    correct: {
      text: 'La identidad del denunciante y el relato de los hechos, con la fecha de comisión si son infracción.',
      rule: 'El art. 62.2 LPAC exige expresar la identidad de la persona o personas que presentan la denuncia y el relato de los hechos. Si pudieran constituir infracción, deben recoger la fecha de comisión y, cuando sea posible, la identificación de los presuntos responsables.',
    },
    distractors: [
      {
        text: 'Solo el relato de los hechos: la identidad del denunciante es un dato facultativo que puede omitirse en las denuncias anónimas.',
        trap: 'exception_ignored',
        why: 'El art. 62.2 exige expresamente la identidad del denunciante.',
      },
      {
        text: 'La identidad del denunciante, los hechos y la calificación jurídica de la infracción, que debe formular el denunciante.',
        trap: 'overbroad_statement',
        why: 'La calificación jurídica no es un contenido exigido al denunciante.',
      },
      {
        text: 'La identidad del presunto responsable en todo caso, aunque no sea posible conocerlo en el momento de denunciar.',
        trap: 'hyper_narrow_statement',
        why: 'La ley exige esa identificación solo «cuando sea posible».',
      },
    ],
    legal: 'Art. 62.2 LPAC',
    cluster: 'cluster_t17g_oficio',
    pair: 'pair_t17g_peticion_vs_denuncia',
    difficulty: 2,
  },
  // 15
  {
    stem: '¿En qué supuesto está la Administración obligada a motivar la no iniciación y a notificar al denunciante si ha iniciado o no el procedimiento?',
    prompt: 'Contrasta el ruido de una discoteca con los daños en un parque nacional.',
    key: 'A',
    correct: {
      text: 'Cuando la denuncia invoca un perjuicio en el patrimonio de las Administraciones Públicas.',
      rule: 'El art. 62.3 LPAC limita esas obligaciones a las denuncias que invoquen un perjuicio en el patrimonio de las Administraciones Públicas. En los demás casos no existe obligación de información frente al denunciante.',
    },
    distractors: [
      {
        text: 'En todas las denuncias, con independencia de su objeto, porque el denunciante tiene siempre derecho a conocer el resultado.',
        trap: 'overbroad_statement',
        why: 'La ley limita la obligación al perjuicio patrimonial de las AAPP.',
      },
      {
        text: 'Solo cuando la denuncia se presenta en cumplimiento de una obligación legal, como la de los notarios y registradores.',
        trap: 'wrong_legal_object',
        why: 'El criterio es el perjuicio patrimonial, no la existencia de obligación legal de denunciar.',
      },
      {
        text: 'Cuando el denunciante sea además interesado en el procedimiento por defender intereses legítimos colectivos.',
        trap: 'conceptual_merger',
        why: 'La condición de interesado es relevante en el art. 62.5, pero no activa la obligación del art. 62.3.',
      },
    ],
    legal: 'Art. 62.3 LPAC',
    cluster: 'cluster_t17g_oficio',
    pair: 'pair_t17g_peticion_vs_denuncia',
    difficulty: 3,
  },
  // 16
  {
    stem: '¿Qué condiciones comunes deben concurrir para que un denunciante que participó en la infracción pueda acceder a la exención o a la reducción de la sanción del artículo 62 LPAC?',
    prompt: 'Separa las condiciones específicas de la exención de las comunes a ambos beneficios.',
    key: 'A',
    correct: {
      text: 'Cesar en la infracción y no haber destruido elementos de prueba.',
      rule: 'El art. 62.4 LPAC exige en todo caso que el denunciante cese en la participación en la infracción y no haya destruido elementos de prueba relacionados con el objeto de la denuncia. La exención añade ser el primero en aportar pruebas y reparar el perjuicio; la reducción exige valor añadido significativo.',
    },
    distractors: [
      {
        text: 'Reparar el perjuicio y ser el primero en aportar las pruebas que permitan iniciar el procedimiento.',
        trap: 'exception_ignored',
        why: 'Esas son condiciones propias de la exención, no comunes con la reducción.',
      },
      {
        text: 'Aportar un valor añadido significativo y no haber sido sancionado anteriormente por la misma infracción.',
        trap: 'rule_exception_swap',
        why: 'El valor añadido es propio de la reducción, no una condición común; la ausencia de sanciones previas no aparece en el precepto.',
      },
      {
        text: 'Obtener autorización judicial y notificar la denuncia en el plazo de diez días hábiles.',
        trap: 'factual_misapplication',
        why: 'Ni la autorización judicial ni ese plazo figuran en el art. 62.4.',
      },
    ],
    legal: 'Art. 62.4 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 17
  {
    stem: '¿La presentación de una denuncia convierte a quien la formula en interesado del procedimiento?',
    prompt: 'Piensa en el senderista y en la asociación ecologista del ejemplo de clase.',
    key: 'A',
    correct: {
      text: 'No, la denuncia no confiere por sí sola la condición de interesado.',
      rule: 'El art. 62.5 LPAC dispone que la presentación de una denuncia no confiere por sí sola la condición de interesado. Quien denuncia puede serlo además si defiende intereses legítimos propios o colectivos, pero no por el mero hecho de denunciar.',
    },
    distractors: [
      {
        text: 'Sí, siempre: el denunciante pasa a ser parte interesada con todas las facultades de audiencia y recurso.',
        trap: 'overbroad_statement',
        why: 'La ley niega expresamente que la denuncia confiera por sí sola esa condición.',
      },
      {
        text: 'Sí, pero solo cuando la denuncia invoque un perjuicio en el patrimonio de las Administraciones Públicas.',
        trap: 'rule_exception_swap',
        why: 'El perjuicio patrimonial regula la obligación de información del art. 62.3, no la condición de interesado.',
      },
      {
        text: 'No, salvo que el denunciante sea funcionario público con funciones de inspección en la materia.',
        trap: 'hyper_narrow_statement',
        why: 'Puede ser interesado cualquier denunciante con intereses legítimos, no solo un funcionario inspector.',
      },
    ],
    legal: 'Art. 62.5 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 1,
  },
  // 18
  {
    stem: '¿Qué se exige en el procedimiento sancionador en relación con los órganos que instruyen y que resuelven?',
    prompt: 'El profesor vinculó esta regla con la nulidad de pleno derecho del art. 47.',
    key: 'A',
    correct: {
      text: 'Deben ser órganos distintos: el instructor y el que resuelve nunca pueden coincidir.',
      rule: 'En el procedimiento sancionador se debe establecer la debida separación entre la fase instructora y la sancionadora; el instructor y el órgano que resuelve son siempre distintos. Sin procedimiento previo, la sanción sería nula de pleno derecho.',
    },
    distractors: [
      {
        text: 'El mismo órgano puede instruir y resolver si la sanción es de carácter leve y así lo prevé la norma sectorial.',
        trap: 'exception_ignored',
        why: 'La separación es una regla esencial del procedimiento sancionador, sin esa excepción general.',
      },
      {
        text: 'El secretario del procedimiento, cuando exista, puede sustituir al instructor y dictar la resolución.',
        trap: 'conceptual_merger',
        why: 'El secretario es una figura potestativa de apoyo, no el órgano decisorio.',
      },
      {
        text: 'Basta con que la resolución sea posterior a la propuesta, aunque la dicte el propio instructor.',
        trap: 'rule_exception_swap',
        why: 'La identidad de instructor y resolutor está prohibida aunque la resolución sea cronológicamente posterior.',
      },
    ],
    legal: 'Arts. 63 y 64 LPAC; art. 47 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 2,
  },
  // 19
  {
    stem: '¿Cuándo pueden iniciarse nuevos procedimientos sancionadores por hechos continuados en los que el infractor persiste?',
    prompt: 'El profesor lo explicó con una cronología de marzo a julio.',
    key: 'A',
    correct: {
      text: 'Cuando haya recaído una primera resolución sancionadora con carácter ejecutivo.',
      rule: 'La ley impide iniciar nuevos procedimientos por conductas tipificadas en cuya comisión el infractor persista de forma continuada hasta que no haya recaído una primera resolución sancionadora con carácter ejecutivo. No basta con que la resolución esté notificada si aún cabe recurso.',
    },
    distractors: [
      {
        text: 'En cuanto se dicte la resolución sancionadora, aunque contra ella quepa todavía recurso en vía administrativa.',
        trap: 'temporal_confusion',
        why: 'La ejecutividad, no la mera dicción de la resolución, es el hito que desbloquea el nuevo procedimiento.',
      },
      {
        text: 'Inmediatamente después de dictar el acuerdo de inicio del primer procedimiento.',
        trap: 'wrong_start_date',
        why: 'El acuerdo de inicio no pone fin al procedimiento ni permite iniciar otro por la misma conducta continuada.',
      },
      {
        text: 'Solo cuando la resolución haya ganado firmeza en vía judicial, con independencia de la ejecutividad administrativa.',
        trap: 'hyper_narrow_statement',
        why: 'La ley se refiere a la ejecutividad de la resolución sancionadora, no a la firmeza judicial.',
      },
    ],
    legal: 'Art. 63 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 20
  {
    stem: '¿Qué ocurre si el instructor no ha podido calificar los hechos al dictar el acuerdo de iniciación por falta de elementos suficientes?',
    prompt: 'La excepcionalidad forma parte de la regla y el pliego de cargos va antes de la propuesta.',
    key: 'A',
    correct: {
      text: 'Puede realizarse excepcionalmente una calificación posterior mediante pliego de cargos.',
      rule: 'El art. 64.3 LPAC permite excepcionalmente, cuando no existan elementos suficientes para la calificación inicial, realizarla en fase posterior mediante pliego de cargos notificado a los interesados. No es un modo habitual de actuar. En el Test 1 el profesor subrayó que sin la palabra «excepcionalmente» la pregunta sería falsa, que sirve para dictar el acuerdo de inicio antes de la prescripción y que no cabe sustituirlo por un acuerdo de inicio complementario ni dejar que la propuesta de resolución sea el primer momento en que el inculpado conozca la acusación.',
    },
    distractors: [
      {
        text: 'Debe archivarse el procedimiento y esperar a reunir elementos para dictar un nuevo acuerdo de iniciación.',
        trap: 'exception_ignored',
        why: 'El pliego de cargos existe precisamente para evitar el archivo y la pérdida de la acción por prescripción.',
      },
      {
        text: 'Puede calificar los hechos en la resolución final sin comunicación alguna a los interesados.',
        trap: 'rule_exception_swap',
        why: 'La calificación se hace en pliego de cargos, que debe notificarse a los interesados.',
      },
      {
        text: 'Debe solicitar autorización al órgano competente para resolver antes de dictar el acuerdo de iniciación.',
        trap: 'factual_misapplication',
        why: 'No se prevé esa autorización: el acuerdo se dicta y la calificación se completa después.',
      },
    ],
    legal: 'Art. 64.3 LPAC (BOE-A-2015-10565)',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 21
  {
    stem: 'Si se inicia de oficio un procedimiento de responsabilidad patrimonial, ¿qué plazo tienen los particulares presuntamente lesionados para aportar alegaciones y pruebas y qué ocurre si no se personan?',
    prompt: 'Diez días exactos, sin archivo por incomparecencia y con prescripción igual en ambas vías.',
    key: 'A',
    correct: {
      text: 'Diez días; el procedimiento se instruye aunque no se personen.',
      rule: 'El art. 65.2 LPAC concede diez días a los presuntos lesionados para aportar alegaciones, documentos o información y proponer pruebas. El procedimiento se instruirá aunque no se personen en el plazo establecido. El Test 1 corrigió la opción que decía quince días y la que proponía archivar por incomparecencia; el profesor añadió que el plazo de prescripción de un año se cuenta igual si el procedimiento se inicia de oficio o a solicitud del interesado.',
    },
    distractors: [
      {
        text: 'Un plazo no superior a diez días, que puede ser inferior según la complejidad del expediente.',
        trap: 'numeric_precision',
        why: 'El precepto fija diez días sin la cláusula «no superior a».',
      },
      {
        text: 'Quince días, y el procedimiento se archiva si los lesionados no se personan en ese plazo.',
        trap: 'numeric_substitution',
        why: 'Ni el plazo ni la consecuencia son los del art. 65.2.',
      },
      {
        text: 'Diez días, pero solo si el procedimiento se inicia a solicitud del interesado lesionado.',
        trap: 'rule_exception_swap',
        why: 'La regla se aplica al inicio de oficio, que es precisamente el supuesto planteado.',
      },
    ],
    legal: 'Art. 65.2 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 2,
  },
  // 22
  {
    stem: 'Un interesado no obligado a relacionarse electrónicamente aporta una dirección de correo electrónico y un teléfono en su solicitud. ¿Qué efecto tienen esos datos?',
    prompt: 'Distinguir aviso de notificación.',
    key: 'A',
    correct: {
      text: 'Sirven únicamente para avisar de que hay una notificación puesta a disposición.',
      rule: 'El art. 66.1.b LPAC permite aportar correo electrónico o dispositivos para que las Administraciones avisen del envío o puesta a disposición de la notificación. El aviso no sustituye a la notificación en papel ni a la puesta a disposición en la sede electrónica.',
    },
    distractors: [
      {
        text: 'Sustituyen la notificación en papel, de modo que la comunicación por SMS o correo produce la notificación plena.',
        trap: 'conceptual_merger',
        why: 'El profesor subrayó que el aviso nunca es notificación.',
      },
      {
        text: 'Obligan a la Administración a notificar exclusivamente por correo electrónico, con independencia del lugar físico indicado.',
        trap: 'rule_exception_swap',
        why: 'El lugar físico indicado sigue siendo el domicilio de notificación para quien no está obligado electrónicamente.',
      },
      {
        text: 'No producen efecto alguno, porque la ley no permite designar medios de aviso distintos del domicilio.',
        trap: 'hyper_narrow_statement',
        why: 'El art. 66.1.b admite expresamente esos medios para avisos.',
      },
    ],
    legal: 'Art. 66.1.b LPAC',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 2,
  },
  // 23
  {
    stem: '¿Cómo se formula correctamente la regla del artículo 66.2 LPAC sobre las solicitudes de una pluralidad de personas con pretensiones idénticas?',
    prompt: 'Subraya el verbo: «podrán» es facultad; «serán» convertiría la agrupación en obligación.',
    key: 'A',
    correct: {
      text: 'Podrán formularse en una única solicitud, salvo que la norma reguladora disponga otra cosa.',
      rule: 'El art. 66.2 LPAC dice «podrán formularse en una única solicitud», no «serán». Por tanto es una facultad, no una obligación, y la norma reguladora del procedimiento específico puede disponer otra cosa. En el Test 1 esta era la respuesta incorrecta buscada: el profesor puso el ejemplo de varios damnificados por un mismo daño, que pueden unificar pretensiones con una resolución común e indemnización individualizada, pero a quienes no se les puede obligar.',
    },
    distractors: [
      {
        text: 'Serán formuladas en una única solicitud, sin que la norma reguladora pueda establecer lo contrario.',
        trap: 'familiar_wording_trap',
        why: 'El verbo legal es «podrán»; cambiarlo por «serán» invierte una facultad en obligación.',
      },
      {
        text: 'Podrán formularse en una única solicitud solo cuando las pretensiones sean idénticas, nunca cuando sean sustancialmente similares.',
        trap: 'hyper_narrow_statement',
        why: 'La ley admite contenido y fundamento idénticos o sustancialmente similares.',
      },
      {
        text: 'Deberán presentarse tantas solicitudes como interesados, sin posibilidad de agrupación en ningún procedimiento.',
        trap: 'absolute_relative_confusion',
        why: 'La ley prevé expresamente la solicitud única colectiva como facultad.',
      },
    ],
    legal: 'Art. 66.2 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 2,
  },
  // 24
  {
    stem: '¿Desde qué momento se computa el plazo de un año para reclamar responsabilidad patrimonial en los daños de carácter físico o psíquico?',
    prompt: 'No mezcles el inicio del año de reclamación con la fecha de referencia para valorar la cuantía.',
    key: 'A',
    correct: {
      text: 'Desde la curación o la determinación del alcance de las secuelas.',
      rule: 'El art. 67.1 LPAC fija el plazo de un año desde que se produjo el hecho o se manifestó el efecto lesivo, y en daños físicos o psíquicos desde la curación o la determinación del alcance de las secuelas. El momento del daño debe indicarse igualmente porque la indemnización se calcula con referencia al día de la lesión y se actualiza conforme al Índice de Garantía de la Competitividad, más los intereses de demora que procedan (art. 34 LRJSP): una fecha sirve para computar el año y otra para valorar la cuantía.',
    },
    distractors: [
      {
        text: 'Desde la actuación administrativa que causó el daño, aunque la curación o las secuelas se determinen mucho después.',
        trap: 'wrong_start_date',
        why: 'En los daños a la persona el cómputo se desplaza a la curación o a la determinación de secuelas.',
      },
      {
        text: 'Desde la resolución que reconoce la responsabilidad de la Administración, que es el acto que fija la indemnización.',
        trap: 'temporal_confusion',
        why: 'La resolución es posterior al ejercicio de la acción, que debe iniciarse dentro del año.',
      },
      {
        text: 'Desde la notificación de la reclamación a la Administración, que es cuando se entiende ejercitada la acción.',
        trap: 'conceptual_merger',
        why: 'La notificación de la reclamación no es el dies a quo del plazo de prescripción.',
      },
    ],
    legal: 'Art. 67.1 LPAC',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 2,
  },
  // 25
  {
    stem: '¿Qué plazo tiene el interesado para subsanar una solicitud incompleta y qué consecuencia tiene no hacerlo?',
    prompt: 'Art. 68 para la solicitud inicial: diez días hábiles, con desistimiento previa resolución.',
    key: 'A',
    correct: {
      text: 'Diez días; si no subsana se le tendrá por desistido previa resolución.',
      rule: 'El art. 68.1 LPAC concede diez días hábiles para subsanar o acompañar los documentos preceptivos, con indicación de que, de no hacerlo, se tendrá por desistido de la petición previa resolución dictada en los términos del art. 21. En el Test 1 el profesor lo llamó una de las preguntas más repetidas y distinguió este trámite inicial del art. 73, que rige los trámites posteriores durante la instrucción.',
    },
    distractors: [
      {
        text: 'Un plazo no superior a diez días, que la Administración puede reducir atendiendo a la dificultad de la subsanación.',
        trap: 'numeric_precision',
        why: 'La ley fija diez días; la cláusula «hasta» aparece solo en la ampliación de cinco días.',
      },
      {
        text: 'Quince días, y transcurridos se tiene por desistido sin necesidad de dictar resolución alguna.',
        trap: 'numeric_substitution',
        why: 'El plazo es de diez días y el desistimiento exige resolución previa.',
      },
      {
        text: 'Cinco días, ampliables hasta diez si la aportación de documentos presenta dificultades especiales.',
        trap: 'rule_exception_swap',
        why: 'Invierte la regla: diez días de base y hasta cinco de ampliación.',
      },
    ],
    legal: 'Art. 68.1 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 1,
  },
  // 26
  {
    stem: '¿En qué procedimientos queda excluida la ampliación del plazo de subsanación de diez días y cuál es el máximo de ampliación en los demás?',
    prompt: 'Selectivos y concurrencia competitiva quedan fuera de la ampliación; en los BOE no se prorroga.',
    key: 'A',
    correct: {
      text: 'No cabe ampliar en procedimientos selectivos o de concurrencia competitiva; en los demás, hasta cinco días.',
      rule: 'El art. 68.2 LPAC permite ampliar prudencialmente el plazo hasta cinco días cuando la aportación de documentos presente dificultades especiales, pero excluye los procedimientos selectivos y los de concurrencia competitiva. En el Test 1 el profesor recordó que, una vez publicada la convocatoria, la relación de admitidos y excluidos se publica en el BOE con un plazo de subsanación de diez días que no puede prorrogarse de ninguna manera.',
    },
    distractors: [
      {
        text: 'La ampliación es de diez días más en todos los procedimientos, incluidas las oposiciones.',
        trap: 'numeric_substitution',
        why: 'La ampliación es de hasta cinco días y está excluida en selectivos y concurrencia competitiva.',
      },
      {
        text: 'Solo cabe ampliación en los procedimientos selectivos, por ser los que mayores garantías exigen.',
        trap: 'rule_exception_swap',
        why: 'La exclusión afecta precisamente a los selectivos y de concurrencia competitiva.',
      },
      {
        text: 'La ampliación es siempre de cinco días exactos, sin que pueda ser inferior.',
        trap: 'numeric_precision',
        why: 'La ley dice «hasta cinco días», por lo que pueden ser menos.',
      },
    ],
    legal: 'Art. 68.1 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 2,
  },
  // 27
  {
    stem: 'Un sujeto obligado a relacionarse electrónicamente presenta su solicitud en papel el 20 de marzo y la subsana electrónicamente el 28 de marzo. ¿Qué fecha se considera de presentación?',
    prompt: 'El art. 68.4 no admite retrotraer la fecha: manda la de la subsanación electrónica.',
    key: 'A',
    correct: {
      text: 'La fecha de la subsanación electrónica.',
      rule: 'El art. 68.4 LPAC dispone que, si los obligados a relacionarse electrónicamente presentan la solicitud presencialmente, se les requerirá su subsanación y se considerará fecha de presentación aquella en que se haya realizado la subsanación electrónica. El art. 14.1 del Real Decreto 203/2021 da diez días para esa subsanación y mantiene la misma regla de fecha. El profesor criticó el resultado por posible indefensión cuando el plazo original vence antes, pero el Test 1 exige aplicar la regla literal sin excepciones.',
    },
    distractors: [
      {
        text: 'El 20 de marzo, porque es cuando la solicitud entró por primera vez en el registro de la Administración.',
        trap: 'wrong_start_date',
        why: 'La fecha de presentación se traslada a la de la subsanación electrónica.',
      },
      {
        text: 'El día en que la Administración dicte la resolución sobre la solicitud, por ser el acto que declara la fecha eficaz.',
        trap: 'temporal_confusion',
        why: 'No se espera a la resolución: se atiende a la subsanación.',
      },
      {
        text: 'El 28 de marzo solo si la subsanación se presenta antes de que transcurran diez días desde el requerimiento.',
        trap: 'exception_ignored',
        why: 'La regla del art. 68.4 no se condiciona a ese plazo adicional.',
      },
    ],
    legal: 'Art. 68.4 LPAC',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 2,
  },
  // 28
  {
    stem: '¿Puede una declaración responsable presentarse con posterioridad al inicio de la actividad?',
    prompt: 'La diferencia sustantiva es el compromiso de cumplir requisitos; solo la comunicación puede ir después si la ley lo prevé.',
    key: 'A',
    correct: {
      text: 'No, esa posibilidad excepcional solo se reconoce a la comunicación.',
      rule: 'El art. 69 LPAC permite el reconocimiento o ejercicio del derecho o el inicio de la actividad desde el día de la presentación y añade que, excepcionalmente y solo respecto de las comunicaciones, puede comunicarse después si la legislación lo prevé expresamente. Las declaraciones responsables se presentan siempre antes. En el Test 1 el profesor marcó la diferencia esencial: la declaración responsable manifiesta bajo responsabilidad que se cumplen requisitos previstos en la normativa; la comunicación solo pone en conocimiento datos identificativos o relevantes.',
    },
    distractors: [
      {
        text: 'Sí, en los mismos términos que la comunicación, siempre que la actividad no requiera autorización previa.',
        trap: 'rule_exception_swap',
        why: 'La excepción se refiere exclusivamente a las comunicaciones.',
      },
      {
        text: 'Sí, pero únicamente cuando la Administración no haya requerido la documentación acreditativa en el plazo de diez días.',
        trap: 'factual_misapplication',
        why: 'El requerimiento de documentación no habilita la presentación tardía de la declaración.',
      },
      {
        text: 'No, pero la comunicación tampoco puede presentarse después en ningún supuesto.',
        trap: 'overbroad_statement',
        why: 'La comunicación sí puede presentarse después si la legislación lo prevé expresamente.',
      },
    ],
    legal: 'Art. 69 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_declaracion_vs_comunicacion',
    difficulty: 2,
  },
  // 29
  {
    stem: '¿Qué consecuencias se derivan de la inexactitud, falsedad u omisión esencial en una declaración responsable?',
    prompt: 'La paralización es automática; la restitución y la prohibición temporal son potestativas.',
    key: 'A',
    correct: {
      text: 'Imposibilidad de continuar; la resolución puede añadir restitución y prohibición temporal.',
      rule: 'El art. 69 LPAC determina la imposibilidad de continuar con el ejercicio del derecho o actividad desde que se tenga constancia de los hechos, sin perjuicio de responsabilidades. La resolución puede además disponer la restitución de la situación jurídica y la imposibilidad de instar un nuevo procedimiento durante un tiempo. El profesor lo resumió en clase: la paralización es «sí o sí», mientras que las otras dos consecuencias dependen de lo que acuerde la resolución; rige tanto para la declaración responsable como para la comunicación.',
    },
    distractors: [
      {
        text: 'Solo una sanción pecuniaria, sin que la actividad pueda verse afectada en ningún caso.',
        trap: 'hyper_narrow_statement',
        why: 'La consecuencia esencial es la imposibilidad de continuar la actividad.',
      },
      {
        text: 'La imposibilidad de continuar es potestativa, mientras que la prohibición de instar un nuevo procedimiento es automática.',
        trap: 'rule_exception_swap',
        why: 'Es al revés: la interrupción es automática y la prohibición de instar un nuevo procedimiento es potestativa.',
      },
      {
        text: 'La nulidad de pleno derecho de la declaración, sin efecto sobre la actividad ya iniciada.',
        trap: 'conceptual_merger',
        why: 'La ley no declara la nulidad automática, sino la imposibilidad de continuar.',
      },
    ],
    legal: 'Art. 69 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_declaracion_vs_comunicacion',
    difficulty: 3,
  },
  // 30
  {
    stem: '¿Qué se entiende por expediente administrativo a efectos del artículo 70 LPAC?',
    prompt: 'El profesor lo definió como conjunto ordenado de documentos y actuaciones.',
    key: 'A',
    correct: {
      text: 'El conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento de la resolución.',
      rule: 'El art. 70 LPAC define el expediente como el conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento a la resolución administrativa, así como las diligencias encaminadas a ejecutarla, y le asigna formato electrónico.',
    },
    distractors: [
      {
        text: 'El conjunto de resoluciones judiciales y dictámenes que consolidan la actuación de la Administración.',
        trap: 'wrong_legal_object',
        why: 'El expediente se forma con documentos y actuaciones administrativas, no con resoluciones judiciales.',
      },
      {
        text: 'La carpeta física donde se archivan las notificaciones y los recursos interpuestos contra el acto.',
        trap: 'factual_misapplication',
        why: 'El expediente es electrónico y comprende mucho más que notificaciones y recursos.',
      },
      {
        text: 'El informe final del instructor que resume la instrucción y propone la resolución.',
        trap: 'conceptual_merger',
        why: 'La propuesta de resolución es un documento del expediente, no el expediente mismo.',
      },
    ],
    legal: 'Art. 70 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 1,
  },
  // 31
  {
    stem: '¿Qué documentación NO forma parte del expediente administrativo electrónico conforme al artículo 70 LPAC?',
    prompt: 'El profesor lo resumió con una expresión muy gráfica.',
    key: 'A',
    correct: {
      text: 'Las notas, borradores y juicios de valor, salvo los informes solicitados antes de la resolución.',
      rule: 'El art. 70 LPAC excluye la información auxiliar o de apoyo: notas, borradores, opiniones, resúmenes, comunicaciones e informes internos y juicios de valor, salvo los informes preceptivos y facultativos solicitados antes de la resolución que ponga fin al procedimiento.',
    },
    distractors: [
      {
        text: 'Los informes preceptivos solicitados antes de la resolución final, que deben excluirse por ser internos.',
        trap: 'exception_ignored',
        why: 'La ley salva expresamente esos informes de la exclusión.',
      },
      {
        text: 'Las pruebas y dictámenes incorporados al procedimiento, que no deben formar parte del expediente.',
        trap: 'conceptual_merger',
        why: 'Las pruebas y dictámenes sí se agregan al expediente ordenado.',
      },
      {
        text: 'La copia electrónica certificada de la resolución, que se remite separadamente sin incorporarse al expediente.',
        trap: 'rule_exception_swap',
        why: 'La copia certificada de la resolución se añade al expediente.',
      },
    ],
    legal: 'Art. 70 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 32
  {
    stem: '¿En qué forma debe remitirse el expediente electrónico conforme al artículo 70 LPAC?',
    prompt: 'Cuatro adjetivos que el profesor hizo repetir.',
    key: 'A',
    correct: {
      text: 'Completo, foliado, autentificado y acompañado de un índice autentificado.',
      rule: 'El art. 70 LPAC exige remitir el expediente completo, foliado, autentificado y acompañado de un índice asimismo autentificado, conforme al Esquema Nacional de Interoperabilidad. La autenticación garantiza la integridad e inmutabilidad del expediente.',
    },
    distractors: [
      {
        text: 'Completo y foliado, pero sin índice, porque la numeración de los documentos sustituye al índice.',
        trap: 'exception_ignored',
        why: 'El índice es exigible y debe estar autentificado.',
      },
      {
        text: 'En soporte papel, con firma manuscrita del instructor, aunque se haya tramitado electrónicamente.',
        trap: 'factual_misapplication',
        why: 'El expediente es electrónico y se remite por medios telemáticos.',
      },
      {
        text: 'Solo con los documentos esenciales, debiendo excluirse los informes y las notificaciones.',
        trap: 'hyper_narrow_statement',
        why: 'El expediente se remite completo, con todos los documentos que lo integran.',
      },
    ],
    legal: 'Art. 70 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 33
  {
    stem: '¿Qué se entiende por impulso de oficio en el procedimiento administrativo y con qué principios debe respetarse?',
    prompt: 'Impulso de oficio ≠ inicio de oficio; principios exactos: celeridad, transparencia y publicidad.',
    key: 'A',
    correct: {
      text: 'La Administración impulsa de oficio todos los trámites, con celeridad, transparencia y publicidad.',
      rule: 'El art. 71 LPAC somete la tramitación al principio de celeridad y dispone que se impulsará de oficio en todos sus trámites, respetando transparencia y publicidad. El impulso es distinto del inicio de oficio, que es una forma de comenzar el procedimiento. En el Test 1 el profesor advirtió de que las preguntas de principios se confunden con facilidad y pidió memorizar el par literal del art. 71: transparencia y publicidad, no eficacia ni oportunidad.',
    },
    distractors: [
      {
        text: 'La forma de comenzar el procedimiento por decisión de la Administración, sin intervención del interesado.',
        trap: 'conceptual_merger',
        why: 'Eso es el inicio de oficio, no el impulso de oficio.',
      },
      {
        text: 'La facultad del interesado para acelerar la tramitación mediante escrito dirigido al órgano instructor.',
        trap: 'wrong_competent_body',
        why: 'El impulso es una obligación de la Administración, no una facultad del interesado.',
      },
      {
        text: 'La potestad del instructor para alterar el orden de despacho sin necesidad de motivación.',
        trap: 'rule_exception_swap',
        why: 'Alterar el orden exige orden motivada del titular de la unidad.',
      },
    ],
    legal: 'Art. 71 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 34
  {
    stem: '¿Puede alterarse el orden riguroso de incoación en asuntos de homogénea naturaleza y con qué consecuencias?',
    prompt: 'El profesor reconoció que en la práctica no se ve, pero advirtió que es preguntable.',
    key: 'A',
    correct: {
      text: 'Solo por orden motivada del titular de la unidad, de la que quede constancia.',
      rule: 'El art. 71 LPAC exige el orden riguroso de incoación en asuntos de homogénea naturaleza y solo permite alterarlo por orden motivada del titular de la unidad, de la que quede constancia. Su incumplimiento puede generar responsabilidad disciplinaria y, en su caso, remoción del puesto.',
    },
    distractors: [
      {
        text: 'No puede alterarse en ningún caso, aunque existan razones de urgencia debidamente acreditadas.',
        trap: 'overbroad_statement',
        why: 'La ley prevé expresamente la alteración por orden motivada.',
      },
      {
        text: 'Puede alterarlo libremente cualquier funcionario adscrito a la unidad, sin dejar constancia.',
        trap: 'wrong_competent_body',
        why: 'La orden debe dictarla el titular de la unidad y quedar constancia de ella.',
      },
      {
        text: 'Puede alterarse por acuerdo motivado del interesado más afectado, previa audiencia del resto.',
        trap: 'factual_misapplication',
        why: 'No es el interesado quien altera el orden de despacho.',
      },
    ],
    legal: 'Art. 71 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 35
  {
    stem: 'Cumplido el plazo de diez días para un trámite, ¿hasta cuándo se admite la actuación del interesado aunque la Administración ya haya declarado el transcurso del plazo?',
    prompt: 'Decaimiento facultativo («podrá»), con admisión hasta el mismo día de la notificación inclusive.',
    key: 'A',
    correct: {
      text: 'Hasta o dentro del día en que se notifique la resolución de decaimiento.',
      rule: 'El art. 73.3 LPAC declara la posibilidad de declarar el decaimiento, pero admite la actuación del interesado si se produce antes o dentro del día en que se notifique la resolución en que se tenga por transcurrido el plazo. En el Test 1 el profesor corrigió en directo su propia frase «está obligada»: la resolución es facultativa («se les podrá declarar decaídos»), y si se dicta y se notifica el día 30, la documentación se admite también durante ese mismo día 30, pero ya no el día 1.',
    },
    distractors: [
      {
        text: 'Solo antes de la notificación de la resolución, quedando excluida la actuación el propio día de la notificación.',
        trap: 'hyper_narrow_statement',
        why: 'La ley admite la actuación también dentro del día de la notificación.',
      },
      {
        text: 'Hasta cinco días después de la notificación, como plazo de gracia establecido con carácter general.',
        trap: 'numeric_substitution',
        why: 'No existe ese plazo de gracia en el art. 73.',
      },
      {
        text: 'En cualquier momento posterior, porque la resolución de decaimiento no produce efectos hasta la firmeza.',
        trap: 'overbroad_statement',
        why: 'La actuación tardía se admite solo en el día de la notificación de la resolución.',
      },
    ],
    legal: 'Art. 73.3 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 2,
  },
  // 36
  {
    stem: '¿Suspenden la tramitación del procedimiento las cuestiones incidentales, incluidas las relativas a la nulidad de actuaciones?',
    prompt: 'Conecta la respuesta con el artículo 22.2.c LPAC.',
    key: 'A',
    correct: {
      text: 'No suspenden, salvo la recusación.',
      rule: 'El art. 74 LPAC dispone que las cuestiones incidentales, incluso las relativas a la nulidad de actuaciones, no suspenderán la tramitación, salvo la recusación. El art. 22.2.c confirma que la recusación sí produce esa suspensión.',
    },
    distractors: [
      {
        text: 'Sí, todas ellas suspenden la tramitación hasta que se resuelva la cuestión incidental planteada.',
        trap: 'overbroad_statement',
        why: 'La regla general es la no suspensión; solo se exceptúa la recusación.',
      },
      {
        text: 'Solo suspenden las cuestiones relativas a la nulidad, no las demás cuestiones incidentales.',
        trap: 'rule_exception_swap',
        why: 'La nulidad se menciona para subrayar que tampoco ella suspende.',
      },
      {
        text: 'No suspenden ninguna, incluida la recusación, que se resuelve sin detener el procedimiento.',
        trap: 'exception_ignored',
        why: 'La recusación es la única excepción legal que suspende.',
      },
    ],
    legal: 'Art. 74 LPAC; art. 22.2.c LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 37
  {
    stem: '¿Cuál es el efecto de la recusación del titular del órgano sobre la tramitación del procedimiento?',
    prompt: 'El profesor lo vinculó con la única excepción del artículo 74.',
    key: 'A',
    correct: {
      text: 'Suspende la tramitación mientras el superior jerárquico resuelve sobre la recusación.',
      rule: 'El art. 22.2.c LPAC atribuye efecto suspensivo a la recusación. Mientras el superior jerárquico determina si concurre la causa (amistad íntima, enemistad manifiesta, parentesco, etc.), el procedimiento queda suspendido.',
    },
    distractors: [
      {
        text: 'No produce efecto suspensivo: la recusación se resuelve sin detener la tramitación del procedimiento.',
        trap: 'exception_ignored',
        why: 'La recusación es la única cuestión incidental que suspende.',
      },
      {
        text: 'Produce la nulidad de pleno derecho de todas las actuaciones anteriores a la recusación.',
        trap: 'factual_misapplication',
        why: 'La recusación suspende, pero no anula automáticamente lo actuado.',
      },
      {
        text: 'Traslada la competencia al órgano que formula la recusación, que continúa la tramitación.',
        trap: 'wrong_competent_body',
        why: 'Es el superior jerárquico quien resuelve sobre la recusación.',
      },
    ],
    legal: 'Art. 22.2.c LPAC',
    cluster: 'cluster_t17g_ordenacion',
    difficulty: 2,
  },
  // 38
  {
    stem: '¿Tiene el trámite de alegaciones del artículo 76 LPAC un plazo fijo de diez o quince días?',
    prompt: 'El profesor distinguió las alegaciones de la «queja» sobre defectos de tramitación.',
    key: 'A',
    correct: {
      text: 'No: pueden formularse en cualquier momento anterior al trámite de audiencia.',
      rule: 'El art. 76 LPAC permite a los interesados aducir alegaciones y aportar documentos en cualquier momento anterior al trámite de audiencia. No hay un plazo fijo de diez, quince días ni un mes; el límite es el trámite de audiencia.',
    },
    distractors: [
      {
        text: 'Sí, diez días desde la notificación del acuerdo de inicio, como en la subsanación.',
        trap: 'numeric_substitution',
        why: 'El art. 76 no fija plazo de diez días; ese es el del art. 68.',
      },
      {
        text: 'Sí, quince días, porque es el mismo plazo que el trámite de audiencia.',
        trap: 'rule_exception_swap',
        why: 'Los quince días son el máximo del trámite de audiencia del art. 82, no de las alegaciones.',
      },
      {
        text: 'Sí, pero solo cuando la Administración lo acuerde motivadamente en cada procedimiento.',
        trap: 'factual_misapplication',
        why: 'La regla legal no depende de un acuerdo motivado de la Administración.',
      },
    ],
    legal: 'Art. 76 LPAC',
    cluster: 'cluster_t17g_instruccion',
    pair: 'pair_t17g_alegaciones_vs_audiencia',
    difficulty: 2,
  },
  // 39
  {
    stem: '¿Cuándo pueden alegarse los defectos de tramitación, como la paralización o el incumplimiento de plazos?',
    prompt: 'El profesor los denominaba coloquialmente la «alegación-queja».',
    key: 'A',
    correct: {
      text: 'En todo momento, incluso después de finalizada la instrucción.',
      rule: 'El segundo párrafo del art. 76 LPAC permite alegar en todo momento los defectos de tramitación, en especial la paralización, la infracción de plazos preceptivos o la omisión de trámites subsanables. Puede dar lugar a responsabilidad disciplinaria.',
    },
    distractors: [
      {
        text: 'Solo antes del trámite de audiencia, igual que las alegaciones sobre el fondo del asunto.',
        trap: 'rule_exception_swap',
        why: 'Los defectos de tramitación tienen un régimen más amplio: en todo momento.',
      },
      {
        text: 'Exclusivamente durante la tramitación simplificada y dentro de los cinco días de alegaciones.',
        trap: 'hyper_narrow_statement',
        why: 'La regla no se limita a la tramitación simplificada.',
      },
      {
        text: 'Solo si se interpone recurso contencioso-administrativo contra la resolución final.',
        trap: 'factual_misapplication',
        why: 'La queja puede formularse en vía administrativa en cualquier momento.',
      },
    ],
    legal: 'Art. 76 LPAC',
    cluster: 'cluster_t17g_instruccion',
    pair: 'pair_t17g_alegaciones_vs_audiencia',
    difficulty: 2,
  },
  // 40
  {
    stem: '¿Cuál es el plazo del período ordinario de prueba cuando la Administración no tiene por ciertos los hechos?',
    prompt: 'Fue la «superpregunta de examen» del profesor.',
    key: 'A',
    correct: {
      text: 'No inferior a diez ni superior a treinta días.',
      rule: 'El art. 77.1 LPAC establece que el período ordinario de prueba no será superior a treinta días ni inferior a diez cuando la Administración no tenga por ciertos los hechos o la naturaleza del procedimiento lo exija.',
    },
    distractors: [
      {
        text: 'Entre diez y quince días, como el trámite de audiencia.',
        trap: 'numeric_substitution',
        why: 'El máximo es treinta días; quince es el máximo de la audiencia.',
      },
      {
        text: 'Un plazo no superior a treinta días, sin mínimo legal alguno.',
        trap: 'exception_ignored',
        why: 'La ley fija también un mínimo de diez días.',
      },
      {
        text: 'Hasta diez días, que es el plazo del período extraordinario de prueba.',
        trap: 'rule_exception_swap',
        why: 'El período extraordinario es el de hasta diez días, no el ordinario.',
      },
    ],
    legal: 'Art. 77.1 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 1,
  },
  // 41
  {
    stem: '¿En qué condiciones puede acordarse el período extraordinario de prueba?',
    prompt: 'El profesor advirtió que solo es a petición de los interesados.',
    key: 'A',
    correct: {
      text: 'No superior a diez días y solo a petición de los interesados.',
      rule: 'El art. 77.1 LPAC prevé que, cuando lo considere necesario y a petición de los interesados, el instructor pueda acordar un período extraordinario de prueba no superior a diez días.',
    },
    distractors: [
      {
        text: 'De oficio por la Administración, por un plazo de hasta treinta días.',
        trap: 'rule_exception_swap',
        why: 'El extraordinario es a petición de los interesados y de hasta diez días.',
      },
      {
        text: 'A petición de los interesados, por un plazo no inferior a diez ni superior a treinta días.',
        trap: 'numeric_substitution',
        why: 'Esos son los límites del período ordinario.',
      },
      {
        text: 'A petición del instructor, con autorización del órgano que resuelve y plazo de quince días.',
        trap: 'wrong_competent_body',
        why: 'La petición parte de los interesados y el plazo máximo es de diez días.',
      },
    ],
    legal: 'Art. 77.1 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 2,
  },
  // 42
  {
    stem: '¿Puede el instructor rechazar la práctica de una prueba propuesta por los interesados y en qué forma?',
    prompt: 'Recuerda la exigencia de motivación del artículo 35 LPAC.',
    key: 'A',
    correct: {
      text: 'Solo si es manifiestamente improcedente o innecesaria, mediante resolución motivada.',
      rule: 'El art. 77.2 LPAC permite al instructor rechazar las pruebas propuestas únicamente cuando sean manifiestamente improcedentes o innecesarias, y exige que lo haga mediante resolución motivada.',
    },
    distractors: [
      {
        text: 'Sí, discrecionalmente y sin necesidad de motivación, por economía procedimental.',
        trap: 'exception_ignored',
        why: 'La ley exige resolución motivada y limita los motivos de rechazo.',
      },
      {
        text: 'No, porque la proposición de prueba de los interesados vincula siempre al instructor.',
        trap: 'overbroad_statement',
        why: 'El instructor puede rechazar las pruebas manifiestamente improcedentes o innecesarias.',
      },
      {
        text: 'Solo si la prueba propuesta implica gastos que la Administración no desea soportar.',
        trap: 'factual_misapplication',
        why: 'Los gastos se regulan en el art. 78 mediante el anticipo, no en el art. 77.2.',
      },
    ],
    legal: 'Art. 77.2 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 2,
  },
  // 43
  {
    stem: '¿Qué cargo recae sobre quien es imputado por una situación discriminatoria cuando el interesado aporta indicios fundados?',
    prompt: 'Es una inversión de la carga probatoria.',
    key: 'A',
    correct: {
      text: 'Aportar una justificación objetiva y razonable, suficientemente probada, de las medidas adoptadas.',
      rule: 'El art. 77.3 LPAC dispone que, aportados indicios fundados de discriminación, corresponde a la persona a quien se impute la situación discriminatoria aportar una justificación objetiva y razonable, suficientemente probada, de las medidas adoptadas y su proporcionalidad.',
    },
    distractors: [
      {
        text: 'El interesado debe probar concluyentemente la discriminación antes de que se invierta la carga.',
        trap: 'factual_misapplication',
        why: 'Basta con aportar indicios fundados para que se produzca la inversión.',
      },
      {
        text: 'La Administración debe acreditar la inexistencia de discriminación mediante un informe del Ministerio Fiscal.',
        trap: 'rule_exception_swap',
        why: 'La carga se impone a quien se impute la situación, no a la Administración; y el informe puede ser de organismos de igualdad, no del Ministerio Fiscal.',
      },
      {
        text: 'Ninguno: la carga se reparte por mitad y el órgano instructor decide libremente.',
        trap: 'conceptual_merger',
        why: 'La ley impone expresamente la carga a quien se impute la situación.',
      },
    ],
    legal: 'Art. 77.3 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 3,
  },
  // 44
  {
    stem: '¿Qué valor probatorio tienen los documentos formalizados por funcionarios con condición de autoridad que recojan hechos constatados?',
    prompt: 'El profesor puso el ejemplo del subinspector de trabajo.',
    key: 'A',
    correct: {
      text: 'Hacen prueba de los hechos constatados, salvo que se acredite lo contrario.',
      rule: 'El art. 77.4 LPAC reconoce valor probatorio a los documentos formalizados por funcionarios a los que se reconoce la condición de autoridad y en los que, observando los requisitos legales, se recojan hechos constatados. La presunción cede si se acredita lo contrario.',
    },
    distractors: [
      {
        text: 'Hacen prueba plena e inimpugnable de los hechos, sin que pueda practicarse prueba en contrario.',
        trap: 'absolute_relative_confusion',
        why: 'La ley admite expresamente la prueba en contrario.',
      },
      {
        text: 'Carecen de valor probatorio en el procedimiento administrativo, salvo que se ratifiquen judicialmente.',
        trap: 'factual_misapplication',
        why: 'El precepto les reconoce expresamente valor probatorio.',
      },
      {
        text: 'Solo hacen prueba si los formaliza un funcionario de la Tesorería o del INSS en el ejercicio de sus funciones.',
        trap: 'hyper_narrow_statement',
        why: 'Esos funcionarios no tienen condición de autoridad; el ejemplo seguro es el subinspector de trabajo.',
      },
    ],
    legal: 'Art. 77.4 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 2,
  },
  // 45
  {
    stem: '¿Debe reflejarse la valoración de las pruebas en la propuesta de resolución?',
    prompt: 'El profesor lo explicó con el informe médico contradictorio.',
    key: 'A',
    correct: {
      text: 'Sí, si constituye el fundamento básico de la decisión.',
      rule: 'El art. 77.5 LPAC exige incluir en la propuesta de resolución la valoración de las pruebas cuando constituya el fundamento básico de la decisión por ser pieza imprescindible para la correcta evaluación de los hechos.',
    },
    distractors: [
      {
        text: 'No, porque la valoración de la prueba corresponde exclusivamente a la resolución final.',
        trap: 'rule_exception_swap',
        why: 'Cuando es fundamento básico debe constar ya en la propuesta.',
      },
      {
        text: 'Sí, pero únicamente cuando la prueba haya sido propuesta por el instructor y no por los interesados.',
        trap: 'exception_ignored',
        why: 'El criterio es el carácter esencial de la prueba, no quien la propuso.',
      },
      {
        text: 'Solo si la prueba consiste en un informe preceptivo de otro órgano administrativo.',
        trap: 'hyper_narrow_statement',
        why: 'La regla se aplica a cualquier prueba que sea fundamento básico.',
      },
    ],
    legal: 'Art. 77.5 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 2,
  },
  // 46
  {
    stem: '¿Qué debe hacer la Administración al comunicar a los interesados el inicio de la práctica de la prueba?',
    prompt: 'Última diapositiva con clase; el profesor lo ligó al peritaje médico.',
    key: 'A',
    correct: {
      text: 'Comunicarlo con antelación suficiente, consignando lugar, fecha y hora, y advertir de la posibilidad de nombrar técnicos.',
      rule: 'El art. 78 LPAC exige comunicar a los interesados con antelación suficiente el inicio de las actuaciones, consignando lugar, fecha y hora, advirtiendo en su caso de que pueden nombrar técnicos que les asistan. Si hay gastos no soportados por la Administración, puede exigir anticipo a reserva de liquidación definitiva.',
    },
    distractors: [
      {
        text: 'Basta con citar al interesado el día de la práctica, sin indicar lugar ni hora ni advertirle de la posibilidad de nombrar técnicos.',
        trap: 'exception_ignored',
        why: 'La ley exige consignar lugar, fecha y hora y advertir sobre los técnicos.',
      },
      {
        text: 'Debe abonar siempre la totalidad de los gastos de la prueba propuesta por el interesado, sin posibilidad de exigir anticipo ni de regularizar después.',
        trap: 'rule_exception_swap',
        why: 'Puede exigir anticipo cuando no deba soportar esos gastos, a reserva de liquidación definitiva.',
      },
      {
        text: 'Debe obtener autorización judicial previa para practicar cualquier prueba que implique algún gasto, aunque sea de escasa cuantía.',
        trap: 'factual_misapplication',
        why: 'No se requiere autorización judicial; basta la comunicación con antelación suficiente.',
      },
    ],
    legal: 'Art. 78 LPAC',
    cluster: 'cluster_t17g_instruccion',
    difficulty: 2,
  },
  // 47
  {
    stem: '¿Cuál es la regla general sobre el carácter de los informes solicitados en el procedimiento administrativo?',
    prompt: 'Sin comentario de clase: solo PDF y BOE.',
    key: 'A',
    correct: {
      text: 'Salvo disposición expresa en contrario, son facultativos y no vinculantes.',
      rule: 'El art. 80.1 LPAC dispone que los informes serán facultativos y no vinculantes salvo disposición expresa en contrario. Se solicitarán los preceptivos, citando el precepto que los exija, y los que se juzguen necesarios, fundamentando su conveniencia.',
    },
    distractors: [
      {
        text: 'Todos los informes son preceptivos y vinculantes para el órgano que resuelve, sin que pueda apartarse de su contenido.',
        trap: 'overbroad_statement',
        why: 'La regla general es la facultatividad y la no vinculación.',
      },
      {
        text: 'Emitidos en el plazo de veinte días, salvo que una disposición expresa establezca un plazo mayor o menor.',
        trap: 'numeric_substitution',
        why: 'El plazo general de emisión es de diez días.',
      },
      {
        text: 'Si el informe preceptivo se emite fuera de plazo, el procedimiento debe suspenderse necesariamente en todos los casos.',
        trap: 'exception_ignored',
        why: 'Se pueden proseguir las actuaciones; solo cabe la suspensión del plazo máximo conforme al art. 22.1.d.',
      },
    ],
    legal: 'Art. 80.1 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 48
  {
    stem: '¿En qué momento se practica el trámite de audiencia y cuál es su plazo?',
    prompt: 'Sin comentario de clase: solo PDF y BOE. El profesor anunció un esquema comparativo para la siguiente sesión.',
    key: 'A',
    correct: {
      text: 'Inmediatamente antes de la propuesta de resolución, en un plazo de diez a quince días.',
      rule: 'El art. 82 LPAC sitúa el trámite de audiencia inmediatamente antes de redactar la propuesta de resolución y le asigna un plazo no inferior a diez ni superior a quince días. Es anterior al informe jurídico y al dictamen del Consejo de Estado.',
    },
    distractors: [
      {
        text: 'Después de la propuesta de resolución y del dictamen del Consejo de Estado, con plazo de cinco días.',
        trap: 'temporal_confusion',
        why: 'La audiencia es anterior a la propuesta y al dictamen.',
      },
      {
        text: 'Al inicio del procedimiento, junto con la notificación del acuerdo de iniciación.',
        trap: 'wrong_start_date',
        why: 'La audiencia es un trámite final de la instrucción, no inicial.',
      },
      {
        text: 'En un plazo de veinte días, coincidente con el de la información pública.',
        trap: 'numeric_substitution',
        why: 'El plazo de audiencia es de diez a quince días; veinte es el mínimo de información pública.',
      },
    ],
    legal: 'Art. 82 LPAC',
    cluster: 'cluster_t17g_garantias',
    pair: 'pair_t17g_alegaciones_vs_audiencia',
    difficulty: 2,
  },
  // 49
  {
    stem: '¿Cuál es el plazo mínimo para formular alegaciones en un trámite de información pública?',
    prompt: 'Sin comentario de clase: solo PDF y BOE.',
    key: 'A',
    correct: {
      text: 'En ningún caso inferior a veinte días.',
      rule: 'El art. 83 LPAC dispone que el plazo para formular alegaciones en el trámite de información pública no será en ningún caso inferior a veinte días. La comparecencia no otorga por sí misma la condición de interesado, pero quien presente alegaciones tiene derecho a respuesta razonada.',
    },
    distractors: [
      {
        text: 'Diez días, como el plazo general de cumplimiento de trámites del art. 73.',
        trap: 'numeric_substitution',
        why: 'El mínimo en información pública es de veinte días.',
      },
      {
        text: 'Quince días, coincidiendo con el trámite de audiencia.',
        trap: 'rule_exception_swap',
        why: 'Quince es el máximo de la audiencia, no el mínimo de información pública.',
      },
      {
        text: 'Treinta días, ampliables otros treinta si la Administración lo acuerda motivadamente.',
        trap: 'factual_misapplication',
        why: 'La ley fija un mínimo de veinte días sin esa ampliación.',
      },
    ],
    legal: 'Art. 83 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 50
  {
    stem: '¿Cuándo es preceptivo el dictamen del Consejo de Estado en un procedimiento de responsabilidad patrimonial?',
    prompt: 'Sin comentario de clase: solo PDF y BOE. Cifra clave de la tabla maestra.',
    key: 'A',
    correct: {
      text: 'Cuando las indemnizaciones reclamadas sean de cuantía igual o superior a 50.000 euros.',
      rule: 'El art. 81.2 LPAC exige el dictamen preceptivo del Consejo de Estado o del órgano consultivo autonómico cuando las indemnizaciones reclamadas sean de cuantía igual o superior a 50.000 euros, además de los supuestos de la Ley Orgánica 3/1980. El dictamen se emite en dos meses.',
    },
    distractors: [
      {
        text: 'Cuando la indemnización supere los 100.000 euros, sin incluir el caso de igualdad a esa cifra.',
        trap: 'numeric_substitution',
        why: 'El umbral es 50.000 euros y se incluye expresamente la igualdad a esa cuantía.',
      },
      {
        text: 'En todos los procedimientos de responsabilidad patrimonial, con independencia de la cuantía.',
        trap: 'overbroad_statement',
        why: 'El dictamen es preceptivo solo a partir del umbral legal o en los supuestos de la LO 3/1980.',
      },
      {
        text: 'Cuando el informe del servicio haya sido desfavorable, aunque la cuantía sea inferior a 50.000 euros.',
        trap: 'rule_exception_swap',
        why: 'El informe desfavorable no sustituye al criterio cuantitativo del art. 81.2.',
      },
    ],
    legal: 'Art. 81.2 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 51
  {
    stem: 'Durante la tramitación de un expediente con medidas provisionales ya adoptadas, ¿qué permite modificarlas o dejarlas sin efecto?',
    prompt: 'Separa la causa de adopción de la causa de alzamiento o modificación.',
    key: 'A',
    correct: {
      text: 'De oficio o a instancia de parte, por circunstancias sobrevenidas.',
      rule: 'El art. 56.5 LPAC permite alzar o modificar las medidas provisionales durante la tramitación, de oficio o a instancia de parte, en virtud de circunstancias sobrevenidas o que no pudieron ser tenidas en cuenta en el momento de su adopción. La protección provisional de los intereses implicados es la causa de las medidas previas al inicio, no la que justifica su alzamiento posterior.',
    },
    distractors: [
      {
        text: 'Solo de oficio, porque la Administración conserva la titularidad exclusiva de las medidas cautelares ya acordadas.',
        trap: 'exception_ignored',
        why: 'La ley admite expresamente también la instancia de parte; limitarlo a la actuación de oficio deja la regla incompleta.',
      },
      {
        text: 'La protección provisional de los intereses implicados, que es la causa exigida para adoptar medidas antes de la incoación.',
        trap: 'factual_misapplication',
        why: 'Esa causa pertenece al art. 56.2, no al alzamiento o modificación del art. 56.5; el profesor advirtió de este cruce de causas.',
      },
      {
        text: 'El transcurso de quince días sin acuerdo de iniciación, que mantiene automáticamente las medidas hasta la resolución final.',
        trap: 'temporal_confusion',
        why: 'Ese escenario corresponde a las medidas provisionalísimas: si no se dicta acuerdo en plazo, quedan sin efecto, no se consolidan.',
      },
    ],
    legal: 'Art. 56.5 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_medidas_antes_despues',
    difficulty: 2,
  },
  // 52
  {
    stem: 'Cuando una Administración aprueba modelos específicos para un procedimiento concreto, ¿qué régimen de uso tienen?',
    prompt: 'Distingue modelos específicos de los sistemas de presentación masiva.',
    key: 'A',
    correct: {
      text: 'Son de uso obligatorio para los interesados.',
      rule: 'El art. 66.6 LPAC dispone que, cuando la Administración establece expresamente modelos específicos de presentación de solicitudes en un procedimiento concreto, estos serán de uso obligatorio. Los modelos y sistemas de presentación masiva del art. 66.4 son, en cambio, voluntarios. El profesor puso los ejemplos de los modelos normalizados del INSS y del impreso o formato electrónico del SEPE.',
    },
    distractors: [
      {
        text: 'Son voluntarios; solo los modelos de presentación masiva pueden imponerse con carácter general a todos los solicitantes.',
        trap: 'rule_exception_swap',
        why: 'Invierte el régimen: los modelos específicos son obligatorios y los de presentación masiva son de uso voluntario.',
      },
      {
        text: 'Solo obligan si la solicitud se presenta en papel, pero no cuando se tramita a través de la sede electrónica.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto no distingue por canal de presentación; el modelo específico obliga en el procedimiento para el que se establece.',
      },
      {
        text: 'Pueden sustituirse por cualquier escrito del interesado siempre que contenga los datos esenciales de la petición.',
        trap: 'overbroad_statement',
        why: 'La obligatoriedad del modelo específico impide sustituirlo por un escrito libre, aunque incluya los datos esenciales.',
      },
    ],
    legal: 'Art. 66.6 LPAC',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 1,
  },
  // 53
  {
    stem: 'Un interesado desconoce el código de identificación del órgano al que dirige su solicitud. ¿Qué obligaciones existen al respecto?',
    prompt: 'El deber es doble: asistencia presencial y publicación electrónica.',
    key: 'A',
    correct: {
      text: 'Facilitarlo en la oficina de asistencia y publicarlo en la sede electrónica.',
      rule: 'El art. 66.1.f LPAC exige consignar el órgano, centro o unidad y su código de identificación. Las oficinas de asistencia en materia de registros están obligadas a facilitar ese código si el interesado lo desconoce, y las Administraciones Públicas deben mantener y actualizar en su sede electrónica el listado de códigos vigentes. No hay exención para quien presenta por vía electrónica.',
    },
    distractors: [
      {
        text: 'El solicitante debe averiguarlo por sus propios medios; la Administración solo lo comprueba al registrar el escrito.',
        trap: 'factual_misapplication',
        why: 'La ley impone a las oficinas de asistencia la obligación activa de comunicar el código cuando el interesado lo desconoce.',
      },
      {
        text: 'Basta con que el funcionario del registro lo busque; no hay deber de mantener una relación pública de códigos vigentes.',
        trap: 'exception_ignored',
        why: 'La práctica descrita en clase no elimina el deber legal de publicar y actualizar el listado en la sede electrónica.',
      },
      {
        text: 'Solo existe ese deber cuando la solicitud se presenta presencialmente; las electrónicas quedan exentas del código.',
        trap: 'hyper_narrow_statement',
        why: 'El art. 66.1.f no condiciona el código al canal; toda solicitud debe indicar órgano, centro o unidad y su código.',
      },
    ],
    legal: 'Art. 66.1.f LPAC',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 2,
  },
  // 54
  {
    stem: 'Un requerimiento para aportar documentación se notifica hoy a un interesado dentro de un procedimiento administrativo. ¿Cómo se cuenta el plazo de diez días?',
    prompt: 'El día de la notificación no cuenta y los plazos por días son hábiles por defecto.',
    key: 'A',
    correct: {
      text: 'Desde el día siguiente a la notificación y en días hábiles.',
      rule: 'El art. 73.1 LPAC fija diez días a partir del siguiente al de la notificación del acto, salvo que la norma correspondiente fije otro plazo distinto. El art. 30.2 LPAC añade que, cuando los plazos se señalen por días, se entienden hábiles: no computan sábados, domingos ni festivos. El profesor lo resumió como regla de lectura: si el interesado actúa porque le han notificado algo, empieza el día siguiente.',
    },
    distractors: [
      {
        text: 'Desde el mismo día en que se dicta el acto, porque así lo conoce la Administración desde el primer momento.',
        trap: 'wrong_start_date',
        why: 'Computar desde que se dicta recortaría el plazo del interesado, que aún no conoce el acto hasta su notificación.',
      },
      {
        text: 'Desde el día de la notificación, incluyendo sábados, domingos y festivos salvo norma sectorial expresa.',
        trap: 'numeric_precision',
        why: 'El art. 30.2 LPAC hace hábiles los plazos por días salvo que la ley o el Derecho de la UE dispongan otro cómputo.',
      },
      {
        text: 'Desde la fecha de publicación en el diario oficial, que sustituye a la notificación cuando hay varios interesados.',
        trap: 'factual_misapplication',
        why: 'La publicación no sustituye aquí a la notificación; el art. 73.1 se refiere expresamente al día siguiente al de la notificación.',
      },
    ],
    legal: 'Arts. 73.1 y 30.2 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 2,
  },
  // 55
  {
    stem: 'Si una norma sectorial fija para un trámite un plazo distinto del general del artículo 73.1, ¿qué alcance tiene esa salvedad?',
    prompt: '«distinto» no es lo mismo que «superior».',
    key: 'A',
    correct: {
      text: 'Admite un plazo inferior o superior al general.',
      rule: 'El art. 73.1 LPAC concede diez días salvo que la norma correspondiente fije un plazo distinto. «Distinto» autoriza tanto un plazo inferior como uno superior. En el Test 1 el profesor advirtió de que cambiar esa palabra por «superior» altera por completo el sentido de la pregunta: una respuesta que dijera «plazo superior» impediría los plazos menores.',
    },
    distractors: [
      {
        text: 'Solo permite ampliar el plazo, porque una reducción recortaría la defensa del interesado de forma injustificada.',
        trap: 'familiar_wording_trap',
        why: 'Suena protector, pero convierte «distinto» en «superior» y excluye los plazos inferiores que la ley admite.',
      },
      {
        text: 'Solo permite reducirlo, ya que el plazo general opera como techo y no como mínimo en materia de trámites.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto no limita la salvedad a la reducción; el plazo distinto puede ser mayor o menor.',
      },
      {
        text: 'No altera el plazo de diez días; únicamente cambia el órgano competente para conceder ampliaciones.',
        trap: 'overbroad_statement',
        why: 'La salvedad del art. 73.1 se refiere precisamente al plazo aplicable, no a una competencia administrativa distinta.',
      },
    ],
    legal: 'Art. 73.1 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 3,
  },
  // 56
  {
    stem: 'Durante la instrucción, un interesado ha presentado un escrito incompleto. ¿Qué apartado del artículo 73 regula ese requerimiento y qué régimen temporal le corresponde?',
    prompt: 'No es lo mismo un trámite pendiente que un acto ya realizado y defectuoso.',
    key: 'A',
    correct: {
      text: 'El 73.2: diez días, sin salvedad de otro plazo.',
      rule: 'El art. 73.1 LPAC regula los trámites que el interesado debe cumplir: diez días desde el siguiente a la notificación, salvo que la norma fije otro plazo distinto. El art. 73.2 regula el acto del interesado que no reúne los requisitos necesarios: la Administración se lo comunica y concede diez días para cumplimentarlo, sin la salvedad de otro plazo. El art. 68 queda reservado a la solicitud de inicio.',
    },
    distractors: [
      {
        text: 'El 73.1: diez días, con la misma salvedad de plazo distinto que para los trámites pendientes de cumplir.',
        trap: 'rule_exception_swap',
        why: 'El 73.1 admite otro plazo distinto; el 73.2 no. Asignar el escrito incompleto al 73.1 intercambia los regímenes.',
      },
      {
        text: 'El art. 68: igual que la solicitud inicial, con ampliación prudencial de hasta cinco días.',
        trap: 'conceptual_merger',
        why: 'El art. 68 se aplica solo a la subsanación de la solicitud de inicio, no a un acto realizado durante la instrucción.',
      },
      {
        text: 'El 73.3: se declara decaído de oficio y ya no cabe aportar el documento en ningún momento.',
        trap: 'factual_misapplication',
        why: 'El 73.3 regula el decaimiento, es facultativo y admite la actuación hasta el día de notificación de esa resolución.',
      },
    ],
    legal: 'Arts. 73.1 y 73.2 LPAC',
    cluster: 'cluster_t17g_ordenacion',
    pair: 'pair_t17g_subsanacion_vs_tramites',
    difficulty: 3,
  },
  // 57
  {
    stem: 'En un procedimiento sancionador con sanción únicamente pecuniaria, el infractor reconoce su responsabilidad. ¿Qué reducción debe aplicar el órgano competente?',
    prompt: 'No memorices solo la cifra: mira el mínimo y la posibilidad de incremento reglamentario.',
    key: 'A',
    correct: {
      text: 'Al menos el 20 %, acumulable y ampliable por reglamento.',
      rule: 'El art. 85.3 LPAC obliga a aplicar reducciones de, al menos, el 20 % sobre el importe de la sanción propuesta cuando la sanción tenga únicamente carácter pecuniario, tanto por reconocimiento de responsabilidad como por pago voluntario. Son acumulables entre sí y el porcentaje puede incrementarse reglamentariamente; el profesor puso el ejemplo del 50 % por pronto pago en sanciones de tráfico.',
    },
    distractors: [
      {
        text: 'Exactamente el 20 %, porque la ley fija un porcentaje cerrado que no puede incrementarse por vía reglamentaria.',
        trap: 'numeric_precision',
        why: 'La ley fija un suelo mínimo, no un porcentaje cerrado; además prevé expresamente el incremento reglamentario.',
      },
      {
        text: 'Un 20 % solo si además se impone otra sanción no pecuniaria accesoria a la principal.',
        trap: 'rule_exception_swap',
        why: 'Las reducciones se aplican cuando la sanción tiene únicamente carácter pecuniario; añadir una sanción no pecuniaria invierte el supuesto.',
      },
      {
        text: 'Un máximo del 20 %, de modo que la Administración puede elegir libremente un porcentaje inferior.',
        trap: 'absolute_relative_confusion',
        why: 'El 20 % es un mínimo garantizado, no un techo discrecional; la Administración no puede rebajarlo por debajo de esa cifra.',
      },
    ],
    legal: 'Art. 85.3 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 2,
  },
  // 58
  {
    stem: 'Para conservar la reducción del artículo 85.3 LPAC, ¿qué conducta se exige al infractor respecto de la vía administrativa?',
    prompt: 'No mezcles la condición del art. 85 con la clemencia del denunciante del art. 62.',
    key: 'A',
    correct: {
      text: 'Desistir o renunciar a cualquier acción o recurso.',
      rule: 'El art. 85.3 LPAC condiciona la efectividad de las reducciones al desistimiento o renuncia de cualquier acción o recurso en vía administrativa contra la sanción. Si se aplica la reducción y luego se interpone recurso administrativo, se pierde y debe abonarse el 100 %. El art. 62.4 LPAC, en cambio, exige al denunciante infractor cesar en la participación y no haber destruido pruebas; la reparación del perjuicio se añade en la exención.',
    },
    distractors: [
      {
        text: 'Cesar en la infracción y no destruir pruebas, como exige la clemencia del denunciante del art. 62.4.',
        trap: 'conceptual_merger',
        why: 'Esas condiciones pertenecen al art. 62; el profesor corrigió expresamente esta confusión en el Test 1.',
      },
      {
        text: 'No interponer recurso contencioso-administrativo, porque la vía administrativa ya quedó agotada al pagar.',
        trap: 'wrong_legal_object',
        why: 'La condición legal se refiere a la vía administrativa; el pago voluntario no agota por sí solo esa vía.',
      },
      {
        text: 'Abonar la sanción completa antes de la resolución, sin necesidad de renunciar a acciones posteriores.',
        trap: 'true_but_irrelevant',
        why: 'El pago voluntario es el desencadenante del beneficio, pero no sustituye la condición de no recurrir en vía administrativa.',
      },
    ],
    legal: 'Art. 85.3 LPAC; art. 62.4 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 59
  {
    stem: '¿Cómo se denomina el documento mediante el que se ponen en conocimiento de la Administración datos identificativos o relevantes para iniciar una actividad?',
    prompt: 'La diferencia con la declaración responsable está en el compromiso de cumplir requisitos.',
    key: 'A',
    correct: {
      text: 'Comunicación.',
      rule: 'El art. 69.2 LPAC define la comunicación como el documento mediante el que los interesados ponen en conocimiento de la Administración Pública competente sus datos identificativos o cualquier otro dato relevante para el inicio de una actividad o el ejercicio de un derecho. A diferencia de la declaración responsable del art. 69.1, no manifiesta bajo responsabilidad el cumplimiento de requisitos normativos previos.',
    },
    distractors: [
      {
        text: 'Declaración responsable, porque exige manifestar bajo responsabilidad el cumplimiento de requisitos previos.',
        trap: 'conceptual_merger',
        why: 'Esa es precisamente la figura que sí compromete el cumplimiento de requisitos; no es el simple traslado de datos.',
      },
      {
        text: 'Declaración previa, figura equivalente a la declaración responsable pero de menor rango normativo.',
        trap: 'familiar_wording_trap',
        why: 'El art. 69 LPAC no regula una «declaración previa»; el nombre se parece, pero no es la definición legal.',
      },
      {
        text: 'Declaración jurada, que acredita por sí misma los datos comunicados sin comprobación posterior.',
        trap: 'wrong_legal_object',
        why: 'La ley no denomina así a esta figura y siempre quedan a salvo las facultades de comprobación, control e inspección.',
      },
    ],
    legal: 'Art. 69.2 LPAC',
    cluster: 'cluster_t17g_solicitud',
    pair: 'pair_t17g_declaracion_vs_comunicacion',
    difficulty: 2,
  },
  // 60
  {
    stem: 'En un accidente con curación meses después, ¿qué fecha se toma para calcular la indemnización y cuál para iniciar el año de reclamación?',
    prompt: 'Una fecha sirve para valorar el daño y otra para computar la prescripción.',
    key: 'A',
    correct: {
      text: 'La del hecho para la cuantía; la de curación para el año.',
      rule: 'El art. 67.1 LPAC fija el año de reclamación desde la curación o la determinación del alcance de las secuelas en los daños físicos o psíquicos. El art. 34 LRJSP calcula la cuantía con referencia al día en que la lesión se produjo, sin perjuicio de su actualización al fin del procedimiento conforme al Índice de Garantía de la Competitividad y de los intereses de demora que procedan. La fecha del hecho no inicia el año cuando la curación es posterior.',
    },
    distractors: [
      {
        text: 'La de curación para la cuantía y la del accidente para el plazo, porque ambas fechas se intercambian.',
        trap: 'temporal_confusion',
        why: 'Invierte las funciones: la curación inicia el plazo y el hecho fija la referencia de valoración.',
      },
      {
        text: 'La de resolución para la cuantía y la de notificación para el plazo, sin actualización intermedia.',
        trap: 'wrong_start_date',
        why: 'Ni la resolución ni su notificación son el dies a quo del año ni la referencia de la indemnización.',
      },
      {
        text: 'La del hecho para todo, sin actualizar conforme al índice de garantía de la competitividad.',
        trap: 'factual_misapplication',
        why: 'El art. 34 LRJSP ordena actualizar la cuantía referida al día de la lesión hasta que se ponga fin al procedimiento.',
      },
    ],
    legal: 'Arts. 67.1 LPAC y 34 LRJSP',
    cluster: 'cluster_t17g_solicitud',
    difficulty: 3,
  },
  // 61
  {
    stem: 'Antes de incoar un expediente sancionador por vertidos, una asociación interesada pide suspender la actividad. ¿Qué presupuesto y legitimación exige el artículo 56.2?',
    prompt: 'Antes del inicio hay un plus de rigor y cabe la instancia de parte.',
    key: 'A',
    correct: {
      text: 'Urgencia inaplazable, protección de intereses y de oficio o a instancia de parte.',
      rule: 'El art. 56.2 LPAC permite adoptar medidas provisionales antes del inicio del procedimiento, de oficio o a instancia de parte, de forma motivada, en casos de urgencia inaplazable y para la protección provisional de los intereses implicados. El profesor puso el ejemplo de una organización ecologista personada que pide suspender los vertidos de una empresa; una vez iniciado el procedimiento, en cambio, basta la motivación.',
    },
    distractors: [
      {
        text: 'Basta una resolución motivada; la urgencia solo se exige cuando el procedimiento ya está iniciado.',
        trap: 'rule_exception_swap',
        why: 'Invierte los momentos: la urgencia inaplazable se exige precisamente antes del inicio, no después.',
      },
      {
        text: 'Solo de oficio: los particulares carecen de legitimación para instar medidas antes de la incoación.',
        trap: 'exception_ignored',
        why: 'El art. 56.2 admite de oficio o a instancia de parte; la asociación interesada del ejemplo puede instarlas.',
      },
      {
        text: 'Cualquier riesgo para la actividad económica, aunque no haya urgencia ni intereses implicados que proteger.',
        trap: 'overbroad_statement',
        why: 'La ley exige urgencia inaplazable y protección provisional de intereses, no un riesgo económico cualquiera.',
      },
    ],
    legal: 'Art. 56.2 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_medidas_antes_despues',
    difficulty: 3,
  },
  // 62
  {
    stem: 'Al responder a una pregunta sobre las formas generales de iniciación del artículo 54, ¿qué opción introduce indebidamente una subcategoría del inicio de oficio?',
    prompt: 'El art. 54 tiene dos formas; el art. 58 desarrolla cuatro vías de promoción.',
    key: 'A',
    correct: {
      text: 'La vía promovida por otro órgano sin competencia para incoar.',
      rule: 'El art. 54 LPAC solo distingue de oficio o a solicitud del interesado. La petición razonada de otros órganos es una de las cuatro formas de promover el inicio de oficio del art. 58 (junto a propia iniciativa, orden superior y denuncia), no una tercera forma general. En el Test 1 el profesor explicó que incluir esa vía en la respuesta del art. 54 repite indebidamente una subcategoría del inicio de oficio.',
    },
    distractors: [
      {
        text: 'La solicitud del interesado, porque el artículo 54 solo reconoce la iniciación de oficio.',
        trap: 'overbroad_statement',
        why: 'El art. 54 reconoce expresamente la solicitud del interesado como una de las dos formas generales de iniciación.',
      },
      {
        text: 'La resolución judicial firme, que la ley equipara a la denuncia en el artículo 58.',
        trap: 'factual_misapplication',
        why: 'Ni el art. 54 ni el art. 58 incluyen la resolución judicial como forma de iniciación; es un distractor inventado.',
      },
      {
        text: 'La propia iniciativa del órgano competente, que pertenece al artículo 55 y no al 58.',
        trap: 'conceptual_merger',
        why: 'La propia iniciativa es una de las cuatro vías del art. 58; el art. 55 regula las actuaciones previas, no las formas de inicio.',
      },
    ],
    legal: 'Arts. 54 y 58 LPAC',
    cluster: 'cluster_t17g_previas',
    pair: 'pair_t17g_peticion_vs_denuncia',
    difficulty: 3,
  },
  // 63 — art. 85.2 pago voluntario (sanción pecuniaria)
  {
    stem: 'En un procedimiento sancionador con sanción de carácter únicamente pecuniario, el presunto responsable abona voluntariamente el importe antes de que recaiga resolución. ¿Qué efecto produce ese pago?',
    prompt: 'El pago voluntario extingue el procedimiento, pero no borra la reposición ni la indemnización.',
    key: 'A',
    correct: {
      text: 'Extingue el procedimiento, salvo reposición de la situación e indemnización de daños.',
      rule: 'El art. 85.2 LPAC dispone que, cuando la sanción tenga únicamente carácter pecuniario, el pago voluntario por el presunto responsable, en cualquier momento anterior a la resolución, implicará la terminación del procedimiento, salvo en lo relativo a la reposición de la situación alterada o a la determinación de la indemnización por los daños y perjuicios causados. No suspende el procedimiento ni impone la sanción máxima: lo extingue con esas dos salvedades.',
    },
    distractors: [
      {
        text: 'Suspende el procedimiento hasta que se dicte la resolución definitiva sobre la sanción propuesta.',
        trap: 'temporal_confusion',
        why: 'El pago voluntario no suspende: extingue el procedimiento, salvo reposición e indemnización.',
      },
      {
        text: 'Convierte el pago en reconocimiento de responsabilidad y obliga a imponer la sanción máxima prevista.',
        trap: 'conceptual_merger',
        why: 'Confunde el pago con el reconocimiento de responsabilidad y añade una sanción máxima que la ley no impone.',
      },
      {
        text: 'Cierra el procedimiento sin excepción, aunque queden daños pendientes de reparar.',
        trap: 'exception_ignored',
        why: 'Ignora la salvedad legal de reposición de la situación alterada e indemnización de daños.',
      },
    ],
    legal: 'Art. 85.2 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 2,
  },
  // 64 — art. 87 actuaciones complementarias
  {
    stem: 'Antes de dictar resolución, el órgano competente decide practicar unas actuaciones que considera indispensables para resolver. ¿Cómo debe acordarlas y con qué plazos?',
    prompt: 'Acuerdo motivado, plazo tasado y alegaciones breves; el plazo para resolver se suspende.',
    key: 'A',
    correct: {
      text: 'Acuerdo motivado, con plazo máximo de quince días y alegaciones de siete días.',
      rule: 'El art. 87 LPAC permite al órgano competente para resolver decidir, mediante acuerdo motivado, actuaciones complementarias indispensables para resolver (no lo son los informes que preceden inmediatamente a la resolución final). Deben practicarse en un plazo no superior a quince días; notificado el acuerdo, se conceden siete días para formular alegaciones tras finalizar las actuaciones, y el plazo para resolver queda suspendido hasta su terminación.',
    },
    distractors: [
      {
        text: 'Basta una simple comunicación al interesado, sin acuerdo motivado ni plazo tasado para practicarlas.',
        trap: 'factual_misapplication',
        why: 'La ley exige acuerdo motivado y plazos tasados; no basta una comunicación ordinaria.',
      },
      {
        text: 'Se practican en diez días, con cinco días de alegaciones y sin suspender el plazo para resolver.',
        trap: 'numeric_substitution',
        why: 'Sustituye los plazos legales (quince y siete días) y omite la suspensión del plazo para resolver.',
      },
      {
        text: 'No requieren motivación y pueden prolongarse hasta treinta días, prorrogando el plazo para resolver.',
        trap: 'rule_exception_swap',
        why: 'Invierte el régimen: exigen motivación, tienen tope de quince días y suspenden, no prororgan, el plazo.',
      },
    ],
    legal: 'Art. 87 LPAC',
    cluster: 'cluster_t17g_garantias',
    pair: 'pair_t17g_alegaciones_vs_audiencia',
    difficulty: 3,
  },
  // 65 — art. 88.3 congruencia y prohibición de agravar
  {
    stem: 'En un procedimiento iniciado a solicitud del interesado, la resolución debe respetar ciertos límites frente a lo que este pidió. ¿Cuál es la regla correcta?',
    prompt: 'La Administración no puede empeorar la posición del solicitante.',
    key: 'A',
    correct: {
      text: 'Congruente con las peticiones y sin agravar la situación inicial del interesado.',
      rule: 'El art. 88.3 LPAC exige que, en los procedimientos iniciados a solicitud del interesado, la resolución sea congruente con sus peticiones, sin que en ningún caso pueda agravar su situación inicial, y sin perjuicio de la potestad de la Administración de incoar de oficio un nuevo procedimiento si procede. Las cuestiones conexas no planteadas se ponen antes de manifiesto a los interesados por un plazo no superior a quince días.',
    },
    distractors: [
      {
        text: 'Puede agravar la situación del interesado siempre que motive expresamente el cambio de criterio.',
        trap: 'factual_misapplication',
        why: 'La prohibición de agravar es imperativa; la motivación no habilita a empeorar la situación inicial.',
      },
      {
        text: 'Solo es congruente con los hechos probados, aunque exceda o modifique las peticiones del solicitante.',
        trap: 'conceptual_merger',
        why: 'La congruencia se mide frente a las peticiones del interesado, no solo frente a los hechos probados.',
      },
      {
        text: 'Debe resolver todas las cuestiones conexas aunque no se hayan planteado, sin trámite previo de alegaciones.',
        trap: 'exception_ignored',
        why: 'Las cuestiones conexas no planteadas exigen ponerlas antes de manifiesto a los interesados con alegaciones.',
      },
    ],
    legal: 'Art. 88.3 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 66 — art. 90.1 inalterabilidad de hechos + mayor gravedad
  {
    stem: 'En la resolución de un procedimiento sancionador, ¿qué margen existe para alterar los hechos fijados durante la tramitación y qué sucede si la sanción resulta más grave de lo previsto?',
    prompt: 'Los hechos no se cambian; la mayor gravedad se notifica para alegar.',
    key: 'A',
    correct: {
      text: 'Hechos inalterables; mayor gravedad notificada para alegar en quince días.',
      rule: 'El art. 90.1 LPAC prohíbe aceptar hechos distintos de los determinados en el curso del procedimiento, con independencia de su diferente valoración jurídica. Si el órgano competente para resolver considera que la infracción o la sanción revisten mayor gravedad que la determinada en la propuesta, lo notificará al inculpado para que aporte alegaciones en quince días.',
    },
    distractors: [
      {
        text: 'Los hechos pueden modificarse si la valoración jurídica cambia, sin necesidad de nuevo trámite de alegaciones.',
        trap: 'conceptual_merger',
        why: 'La valoración jurídica puede cambiar, pero los hechos determinados no se admiten distintos.',
      },
      {
        text: 'Cualquier hecho nuevo se incorpora directamente a la resolución, con audiencia posterior de diez días.',
        trap: 'temporal_confusion',
        why: 'No caben hechos nuevos, y la reacción ante la mayor gravedad es notificación previa con quince días.',
      },
      {
        text: 'La mayor gravedad se impone sin notificar al inculpado, salvo que este lo solicite expresamente.',
        trap: 'exception_ignored',
        why: 'La notificación al inculpado con alegaciones es obligatoria, no depende de que la solicite.',
      },
    ],
    legal: 'Art. 90.1 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 67 — art. 90.2–3 ejecutividad y suspensión cautelar
  {
    stem: 'Una resolución sancionadora ya dictada, ¿cuándo adquiere carácter ejecutivo y qué mecanismo cautelar la afecta?',
    prompt: 'No es ejecutiva mientras quepa recurso ordinario; cabe suspensión cautelar.',
    key: 'A',
    correct: {
      text: 'Ejecutiva si no cabe recurso ordinario administrativo; cabe suspensión cautelar.',
      rule: 'El art. 90.2 LPAC declara que la resolución sancionadora será ejecutiva cuando no quepa contra ella ningún recurso ordinario en vía administrativa; hasta entonces pueden adoptarse disposiciones cautelares, incluido el mantenimiento de las medidas provisionales. El art. 90.3 añade que, cuando sea ejecutiva, podrá suspenderse cautelarmente si el interesado manifiesta su intención de interponer recurso contencioso-administrativo, con los supuestos de terminación legalmente previstos.',
    },
    distractors: [
      {
        text: 'Es ejecutiva desde su notificación, sin que quepa acordar ninguna suspensión por la vía contencioso-administrativa.',
        trap: 'factual_misapplication',
        why: 'La ejecutividad exige que no quepa recurso ordinario; sí cabe la suspensión cautelar contenciosa.',
      },
      {
        text: 'Solo deviene ejecutiva una vez resuelto el recurso contencioso-administrativo que llegue a interponerse.',
        trap: 'temporal_confusion',
        why: 'La ejecutividad depende de la vía administrativa, no de que se resuelva el contencioso posterior.',
      },
      {
        text: 'No llega a ser ejecutiva hasta que el interesado desista de forma expresa de todo recurso administrativo.',
        trap: 'rule_exception_swap',
        why: 'La regla es que no quepa recurso ordinario, no que el interesado desista expresamente.',
      },
    ],
    legal: 'Art. 90.2 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 68 — art. 90.4 daños a las AAPP
  {
    stem: 'Cuando no se fijó en el expediente la cuantía de los daños causados a las Administraciones Públicas, ¿cómo se determina y qué recursos caben?',
    prompt: 'Procedimiento complementario, inmediatamente ejecutivo y que agota la vía administrativa.',
    key: 'A',
    correct: {
      text: 'Procedimiento complementario, ejecutiva y pone fin a la vía administrativa.',
      rule: 'El art. 90.4 LPAC dispone que, si no hubiera quedado determinada en el expediente la cuantía de los daños y perjuicios causados a las Administraciones Públicas, se fijará mediante procedimiento complementario, cuya resolución será inmediatamente ejecutiva y pondrá fin a la vía administrativa. Será susceptible de terminación convencional, sin que ésta ni la aceptación por el infractor impliquen reconocimiento voluntario de su responsabilidad.',
    },
    distractors: [
      {
        text: 'Se determina en el mismo expediente sancionador y queda pendiente de recurso administrativo ordinario.',
        trap: 'factual_misapplication',
        why: 'No se resuelve en el expediente sancionador: requiere procedimiento complementario que agota la vía administrativa.',
      },
      {
        text: 'Se difiere a un procedimiento posterior que no agota la vía administrativa y admite recurso de alzada.',
        trap: 'rule_exception_swap',
        why: 'El procedimiento complementario es inmediatamente ejecutivo y pone fin a la vía administrativa.',
      },
      {
        text: 'Se resuelve de oficio con valoración provisional, sin que quepa terminación convencional alguna.',
        trap: 'exception_ignored',
        why: 'La resolución sí admite terminación convencional, que no implica reconocimiento de responsabilidad.',
      },
    ],
    legal: 'Art. 90.4 LPAC',
    cluster: 'cluster_t17g_oficio',
    difficulty: 3,
  },
  // 69 — art. 91 responsabilidad patrimonial y silencio
  {
    stem: 'Iniciado un procedimiento de responsabilidad patrimonial, ¿qué sentido tiene que transcurra el plazo legal sin resolución expresa ni acuerdo convencional?',
    prompt: 'El silencio en responsabilidad patrimonial es negativo.',
    key: 'A',
    correct: {
      text: 'Transcurridos seis meses sin resolución ni acuerdo, el silencio es negativo.',
      rule: 'El art. 91 LPAC ordena que la resolución se pronuncie sobre relación de causalidad, valoración del daño, cuantía y modo de indemnización conforme al art. 34 LRJSP. Transcurridos seis meses desde que se inició el procedimiento sin que haya recaído y se notifique resolución expresa ni se haya formalizado el acuerdo convencional, podrá entenderse que la resolución es contraria a la indemnización del particular (silencio negativo).',
    },
    distractors: [
      {
        text: 'Transcurridos seis meses sin resolución, el silencio es positivo y obliga a indemnizar al particular.',
        trap: 'factual_misapplication',
        why: 'El silencio es negativo (contrario a la indemnización), no positivo.',
      },
      {
        text: 'El plazo es de un año y, transcurrido, se entiende estimada la indemnización reclamada.',
        trap: 'numeric_substitution',
        why: 'El plazo es de seis meses, no de un año, y el sentido es desestimatorio.',
      },
      {
        text: 'No existe silencio: la falta de resolución en plazo archiva de forma automática el expediente.',
        trap: 'exception_ignored',
        why: 'Sí existe silencio negativo; la falta de resolución no archiva automáticamente.',
      },
    ],
    legal: 'Art. 91 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 70 — art. 95 caducidad
  {
    stem: 'En un procedimiento iniciado a solicitud del interesado que queda paralizado por causa a él imputable, ¿qué consecuencia se produce y cómo afecta a la prescripción?',
    prompt: 'La caducidad no interrumpe la prescripción y no se declara por trámites no indispensables.',
    key: 'A',
    correct: {
      text: 'Procede por paralización imputable al interesado y no interrumpe la prescripción.',
      rule: 'El art. 95 LPAC regula la caducidad en procedimientos iniciados a solicitud del interesado cuando su paralización sea imputable al mismo: advertida, transcurridos tres meses sin realizar las actividades necesarias, se acuerda el archivo. No cabe por inactividad en trámites no indispensables. La caducidad no produce por sí sola la prescripción de las acciones, pero los procedimientos caducados no interrumpirán el plazo de prescripción.',
    },
    distractors: [
      {
        text: 'Procede por cualquier inactividad del interesado e interrumpe el plazo de prescripción de las acciones.',
        trap: 'overbroad_statement',
        why: 'No basta cualquier inactividad (excluidos trámites no indispensables) y la caducidad no interrumpe la prescripción.',
      },
      {
        text: 'Se declara por paralización del órgano instructor, con un plazo de seis meses de advertencia previa.',
        trap: 'factual_misapplication',
        why: 'La paralización debe ser imputable al interesado, no al órgano, y el plazo de advertencia es de tres meses.',
      },
      {
        text: 'Solo cabe en procedimientos iniciados de oficio y produce la prescripción automática de la pretensión.',
        trap: 'rule_exception_swap',
        why: 'La caducidad se aplica a procedimientos a solicitud del interesado y no produce prescripción automática.',
      },
    ],
    legal: 'Art. 95 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 71 — arts. 96.1–3 tramitación simplificada
  {
    stem: 'Acordada de oficio la tramitación simplificada, un interesado se opone; y si se solicitó y no concurren los presupuestos, ¿qué régimen de desestimación y recursos rige?',
    prompt: 'Oposición expresa → ordinaria; desestimación en cinco días sin recurso.',
    key: 'A',
    correct: {
      text: 'La oposición expresa obliga a la ordinaria; desestimación en cinco días sin recurso.',
      rule: 'El art. 96 LPAC permite la tramitación simplificada por razones de interés público o falta de complejidad, de oficio o a solicitud del interesado. Acordada de oficio, si algún interesado manifiesta su oposición expresa se sigue la tramitación ordinaria. Si se solicita y no concurren los presupuestos, el órgano competente puede desestimarla en cinco días desde su presentación sin posibilidad de recurso; transcurridos cinco días se entiende desestimada.',
    },
    distractors: [
      {
        text: 'La oposición expresa no impide la simplificada; la desestimación es recurrible en alzada ante el superior.',
        trap: 'factual_misapplication',
        why: 'La oposición expresa obliga a la ordinaria y la desestimación se dicta sin posibilidad de recurso.',
      },
      {
        text: 'Cualquier interesado puede oponerse y la petición se desestima en quince días con recurso ordinario.',
        trap: 'numeric_substitution',
        why: 'La desestimación es en cinco días y sin recurso, no en quince con recurso.',
      },
      {
        text: 'La desestimación se produce en cinco días con recurso, y el silencio equivale a estimación de la solicitud.',
        trap: 'rule_exception_swap',
        why: 'La desestimación es sin recurso y el silencio tras cinco días equivale a desestimación, no a estimación.',
      },
    ],
    legal: 'Arts. 96.1 a 96.3 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 72 — arts. 96.4–5 especialidades de la simplificada
  {
    stem: '¿Quién puede acordar la tramitación simplificada en responsabilidad patrimonial y en el procedimiento sancionador por infracción leve?',
    prompt: 'Patrimonial: quien tramita; sancionador leve: quien inicia, sin oposición expresa.',
    key: 'A',
    correct: {
      text: 'Patrimonial: quien tramita; sancionador leve: quien inicia, sin oposición.',
      rule: 'El art. 96.4 LPAC atribuye la tramitación simplificada en responsabilidad patrimonial al órgano competente para su tramitación, cuando resulten inequívocas la relación de causalidad, la valoración del daño y el cálculo de la cuantía. El art. 96.5 la atribuye en el sancionador al órgano competente para iniciar, cuando existan elementos suficientes para calificar la infracción como leve, sin que quepa oposición expresa del interesado.',
    },
    distractors: [
      {
        text: 'En ambos casos decide el órgano que resuelve, y el interesado siempre puede oponerse expresamente.',
        trap: 'conceptual_merger',
        why: 'No decide el órgano que resuelve, y en el sancionador leve no cabe oposición expresa.',
      },
      {
        text: 'Patrimonial: quien inicia; sancionador leve: quien tramita, con oposición expresa del interesado.',
        trap: 'wrong_competent_body',
        why: 'Invierte los órganos: patrimonial corresponde a quien tramita y sancionador leve a quien inicia.',
      },
      {
        text: 'La simplificada solo cabe a solicitud del interesado, nunca de oficio en el sancionador leve.',
        trap: 'overbroad_statement',
        why: 'Cabe de oficio; en el sancionador leve la acuerda el órgano que inicia sin oposición del interesado.',
      },
    ],
    legal: 'Arts. 96.4 y 96.5 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 73 — art. 96.6 trámites de la simplificada
  {
    stem: '¿De qué trámites consta la tramitación simplificada y en qué plazos se resuelve?',
    prompt: 'Alegaciones breves, audiencia solo si es desfavorable y resolución en treinta días.',
    key: 'A',
    correct: {
      text: 'Alegaciones en cinco días; audiencia si es desfavorable; resolución en treinta días.',
      rule: 'El art. 96.6 LPAC enumera los trámites de la tramitación simplificada: inicio, subsanación en su caso, alegaciones al inicio en cinco días, trámite de audiencia únicamente cuando la resolución vaya a ser desfavorable, informes preceptivos del servicio jurídico y del CGPJ, dictamen preceptivo del Consejo de Estado y resolución. Debe resolverse en treinta días desde el siguiente a la notificación del acuerdo, salvo que reste menos para la tramitación ordinaria.',
    },
    distractors: [
      {
        text: 'Alegaciones en diez días, audiencia siempre preceptiva y resolución en el plazo de quince días.',
        trap: 'numeric_substitution',
        why: 'Los plazos son cinco y treinta días, y la audiencia no es siempre preceptiva.',
      },
      {
        text: 'Alegaciones en quince días, audiencia únicamente tras el dictamen y resolución en el plazo de dos meses.',
        trap: 'temporal_confusion',
        why: 'La audiencia va unida a resolución desfavorable, no al dictamen, y el plazo es de treinta días.',
      },
      {
        text: 'No existe trámite de audiencia y la resolución se dicta en cinco días desde la iniciación.',
        trap: 'exception_ignored',
        why: 'Sí hay audiencia cuando la resolución es desfavorable, y el plazo de resolución es de treinta días.',
      },
    ],
    legal: 'Art. 96.6 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 74 — art. 96.6.g dictamen en la simplificada
  {
    stem: 'En la tramitación simplificada se solicita el dictamen del Consejo de Estado. ¿Qué efecto tiene sobre el plazo y qué ocurre si lo resuelto no coincide con el fondo de la propuesta?',
    prompt: 'Suspensión automática; dictamen contrario al fondo → ordinaria convalidando lo actuado.',
    key: 'A',
    correct: {
      text: 'Suspensión automática; si es contrario al fondo, pasa a ordinaria convalidando lo actuado.',
      rule: 'El art. 96.6.g LPAC dispone que, cuando sea preceptivo el dictamen del Consejo de Estado u órgano consultivo equivalente, se suspende automáticamente el plazo para resolver desde la solicitud hasta la emisión del dictamen; éste puede emitirse en quince días si lo solicita el órgano competente. Si el dictamen es contrario al fondo de la propuesta, se continúa por tramitación ordinaria, convalidando lo actuado salvo el propio dictamen.',
    },
    distractors: [
      {
        text: 'Suspensión potestativa del plazo; si es contrario al fondo, se anula todo lo actuado y se archiva.',
        trap: 'rule_exception_swap',
        why: 'La suspensión es automática y, si es contrario al fondo, se convalida lo actuado, no se anula ni se archiva.',
      },
      {
        text: 'No suspende el plazo; si es contrario al fondo, se dicta resolución desestimatoria sin más trámite.',
        trap: 'factual_misapplication',
        why: 'La suspensión es automática y el dictamen contrario al fondo obliga a continuar por la ordinaria.',
      },
      {
        text: 'Suspensión automática; si es contrario al fondo, se convalida el dictamen y se mantiene la simplificada.',
        trap: 'conceptual_merger',
        why: 'Lo que se convalida es lo actuado salvo el dictamen, y se continúa por la ordinaria, no por la simplificada.',
      },
    ],
    legal: 'Art. 96.6.g LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 75 — art. 98 ejecutoriedad
  {
    stem: '¿Qué impide que una resolución sancionadora sea inmediatamente ejecutiva por la vía administrativa?',
    prompt: 'La excepción incluye el recurso potestativo de reposición.',
    key: 'A',
    correct: {
      text: 'No es ejecutiva si cabe recurso administrativo, ni siquiera el potestativo de reposición.',
      rule: 'El art. 98 LPAC declara que los actos sujetos al Derecho Administrativo son inmediatamente ejecutivos, salvo que se produzca la suspensión de la ejecución, que se trate de una resolución de un procedimiento sancionador contra la que quepa algún recurso en vía administrativa —incluido el potestativo de reposición—, que una disposición establezca lo contrario o que se necesite aprobación o autorización superior.',
    },
    distractors: [
      {
        text: 'Es ejecutiva salvo que se haya interpuesto ya un recurso administrativo concreto y debidamente formalizado.',
        trap: 'hyper_narrow_statement',
        why: 'Basta con que quepa el recurso, aunque no se haya interpuesto; no se exige un recurso ya formalizado.',
      },
      {
        text: 'La reposición potestativa nunca impide la ejecución; solo la suspende el recurso contencioso-administrativo.',
        trap: 'factual_misapplication',
        why: 'El propio recurso potestativo de reposición impide la ejecutividad; no solo el contencioso.',
      },
      {
        text: 'Es siempre ejecutiva desde la notificación, salvo que una disposición exija autorización superior.',
        trap: 'overbroad_statement',
        why: 'No es siempre ejecutiva: la existencia de recurso administrativo, incluido el potestativo, la impide.',
      },
    ],
    legal: 'Art. 98 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 76 — art. 100 proporcionalidad y domicilio
  {
    stem: 'Al proceder a la ejecución forzosa, ¿qué principio rige la elección del medio y qué se exige para entrar en el domicilio del obligado?',
    prompt: 'Proporcionalidad y medio menos restrictivo; el domicilio exige consentimiento o autorización judicial.',
    key: 'A',
    correct: {
      text: 'El menos restrictivo de la libertad; el domicilio, con consentimiento o autorización judicial.',
      rule: 'El art. 100 LPAC somete la ejecución forzosa al principio de proporcionalidad y, si fueran varios los medios admisibles, ordena elegir el menos restrictivo de la libertad individual. Para entrar en el domicilio u otros lugares que requieran autorización de su titular se exige obtener su consentimiento o, en su defecto, la oportuna autorización judicial.',
    },
    distractors: [
      {
        text: 'Se elige siempre el medio más eficaz aunque sea más gravoso para la libertad, y el domicilio se abre con simple aviso previo.',
        trap: 'factual_misapplication',
        why: 'Rige el medio menos restrictivo, no el más eficaz, y el domicilio exige consentimiento o autorización judicial.',
      },
      {
        text: 'No rige principio de proporcionalidad alguno y basta el consentimiento del titular para imponer cualquier medida restrictiva.',
        trap: 'overbroad_statement',
        why: 'La proporcionalidad es el principio rector y el consentimiento no basta para medidas que exijan autorización judicial.',
      },
      {
        text: 'Se prioriza la celeridad sobre la libertad individual y la entrada en domicilio requiere solo orden verbal del instructor.',
        trap: 'hyper_narrow_statement',
        why: 'Prioriza la libertad individual (medio menos restrictivo) y el domicilio exige consentimiento o autorización judicial.',
      },
    ],
    legal: 'Art. 100 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 77 — art. 103 multa coercitiva
  {
    stem: '¿Cuándo puede imponerse una multa coercitiva y cómo se relaciona con la sanción administrativa?',
    prompt: 'Solo con autorización legal, reiterable y compatible con las sanciones.',
    key: 'A',
    correct: {
      text: 'Solo si la ley lo autoriza, reiterable por lapsos y compatible con las sanciones.',
      rule: 'El art. 103 LPAC permite imponer multas coercitivas solo cuando lo autoricen las leyes y en la forma y cuantía que éstas determinen, reiteradas por lapsos de tiempo suficientes, en los supuestos legales (actos personalísimos sin compulsión directa, actos en que procediendo la compulsión no se estima conveniente, y actos encargables a tercero). Son independientes de las sanciones que puedan imponerse y compatibles con ellas.',
    },
    distractors: [
      {
        text: 'La impone la Administración sin habilitación legal, por una sola vez y sin relación con la sanción.',
        trap: 'overbroad_statement',
        why: 'Exige habilitación legal, es reiterable y es compatible e independiente de la sanción.',
      },
      {
        text: 'Requiere autorización judicial previa, se impone una única vez y es incompatible con la sanción.',
        trap: 'rule_exception_swap',
        why: 'Basta la autorización legal (no judicial), es reiterable y es compatible con la sanción.',
      },
      {
        text: 'Basta una disposición reglamentaria, es reiterable y sustituye a la sanción administrativa.',
        trap: 'wrong_legal_object',
        why: 'La habilitación debe ser legal, no reglamentaria, y la multa no sustituye a la sanción: es compatible con ella.',
      },
    ],
    legal: 'Art. 103 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 2,
  },
  // 78 — art. 104 compulsión sobre las personas
  {
    stem: '¿Sobre qué obligaciones personalísimas cabe la compulsión sobre las personas y qué sucede con las de hacer que no se realizan?',
    prompt: 'Compulsión solo en no hacer o soportar con ley expresa; en hacer no cumplida, resarcimiento.',
    key: 'A',
    correct: {
      text: 'Solo en no hacer o soportar con ley expresa; en hacer no cumplida, resarcimiento.',
      rule: 'El art. 104 LPAC admite la compulsión sobre las personas solo para obligaciones personalísimas de no hacer o soportar, en los casos en que la ley expresamente lo autorice y con respeto a la dignidad y a los derechos reconocidos en la Constitución. Si se trata de obligaciones personalísimas de hacer que no se realizan, el obligado debe resarcir los daños y perjuicios, liquidándose y cobrándose en vía administrativa.',
    },
    distractors: [
      {
        text: 'Cabe compulsión en toda obligación personalísima, incluidas las de hacer, sin necesidad de ley expresa.',
        trap: 'conceptual_merger',
        why: 'La compulsión se limita a no hacer o soportar con ley expresa; las de hacer no cumplidas se resarcen.',
      },
      {
        text: 'Solo cabe en obligaciones de hacer no realizadas, que se resuelven con multa coercitiva reiterada.',
        trap: 'rule_exception_swap',
        why: 'Invierte el supuesto: la compulsión es para no hacer o soportar, y las de hacer no cumplidas dan resarcimiento.',
      },
      {
        text: 'La compulsión sustituye a la indemnización y procede aun sin autorización legal expresa.',
        trap: 'exception_ignored',
        why: 'Exige ley expresa y no sustituye a la indemnización: las de hacer no cumplidas se resarcen.',
      },
    ],
    legal: 'Art. 104 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 79 — art. 80.4 informe de otra Administración sobre competencias (Test II, 9-12)
  {
    stem: 'Una Administración pide a otra que se pronuncie sobre si una competencia discutida es suya, pero vence el plazo sin contestación. ¿Qué puede hacer la solicitante?',
    prompt: 'Podrán proseguirse: facultad, no obligación.',
    key: 'A',
    correct: {
      text: 'Continuar libremente sin esa respuesta.',
      rule: 'El art. 80.4 LPAC dispone que, si el informe debe ser emitido por una Administración Pública distinta para expresar el punto de vista correspondiente a sus competencias y transcurre el plazo sin emitirse, se podrán proseguir las actuaciones. Es una facultad: la solicitante puede continuar entendiendo que la otra Administración declina opinar o esperar a que el informe llegue fuera de plazo.',
    },
    distractors: [
      {
        text: 'Debe continuar en todo caso, aunque la otra Administración advierta después que el informe está en camino.',
        trap: 'absolute_relative_confusion',
        why: '«Se podrán proseguir» es una facultad, no una obligación de continuar en todo caso.',
      },
      {
        text: 'Ha de suspender el cómputo para resolver hasta que un juez determine qué Administración es competente.',
        trap: 'wrong_legal_object',
        why: 'La ley no impone esa suspensión judicial: vencido el plazo, se podrán proseguir las actuaciones.',
      },
      {
        text: 'Tiene que requerir formalmente a la otra Administración para que informe en un nuevo plazo improrrogable de diez días.',
        trap: 'factual_misapplication',
        why: 'No existe ese requerimiento formal como paso necesario; la administración solicitante puede proseguir libremente.',
      },
    ],
    legal: 'Art. 80.4 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 80 — art. 80 informes fuera de plazo (Test II, 9-12)
  {
    stem: 'Un informe facultativo llega cuando ya expiró el plazo general para emitirlo. Al decidir el fondo, ¿qué puede hacer con ese documento el órgano solicitante?',
    prompt: 'Fuera de plazo, su incorporación al expediente es discrecional.',
    key: 'A',
    correct: {
      text: 'Puede prescindirse de ese informe tardío.',
      rule: 'El plazo general de emisión de los informes es de diez días, salvo que una disposición o el cumplimiento del resto de plazos permita o exija otro mayor o menor (art. 80 LPAC). El informe emitido fuera de plazo podrá no ser tenido en cuenta al adoptar la resolución: la administración solicitante decide libremente si lo incorpora al expediente.',
    },
    distractors: [
      {
        text: 'Debe incorporarlo siempre y seguir su contenido aunque discrepe de él al resolver el expediente.',
        trap: 'overbroad_statement',
        why: 'El informe fuera de plazo podrá no ser tenido en cuenta; no hay incorporación obligatoria.',
      },
      {
        text: 'Debe esperar en todo caso hasta que otro informe posterior sustituya al recibido fuera de plazo.',
        trap: 'factual_misapplication',
        why: 'La ley permite resolver sin tener en cuenta el informe tardío; no exige esperar a un informe sustitutivo.',
      },
      {
        text: 'Debe suspender obligatoriamente el plazo máximo para resolver hasta recibir un nuevo informe en plazo.',
        trap: 'exception_ignored',
        why: 'La demora permite proseguir las actuaciones; la suspensión del art. 22.1.d se reserva al informe preceptivo.',
      },
    ],
    legal: 'Art. 80 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 81 — art. 81.3 informe del CGPJ (Test II P3, 9-12)
  {
    stem: 'Se reclama una indemnización por el modo anormal de funcionar la Justicia. ¿Qué informe corresponde pedir y qué efecto tiene sobre el cómputo para resolver?',
    prompt: 'En la Justicia no pide el Consejo de Estado: pide siempre el CGPJ y detiene el plazo.',
    key: 'A',
    correct: {
      text: 'El del CGPJ, siempre pedido; el plazo se detiene.',
      rule: 'El art. 81.3 LPAC exige, en las reclamaciones por funcionamiento anormal de la Administración de Justicia (procedimiento especial de la LOPJ), el informe preceptivo del Consejo General del Poder Judicial, evacuado en el plazo máximo de dos meses, y el plazo para dictar resolución queda suspendido entre la solicitud y su recepción sin exceder de ese plazo. En la responsabilidad patrimonial ordinaria, el dictamen del Consejo de Estado (art. 81.2) solo es preceptivo si la indemnización reclamada es igual o superior a 50.000 euros, sin que el art. 81 le atribuya esa suspensión.',
    },
    distractors: [
      {
        text: 'El dictamen del Consejo de Estado en dos meses, solo si la indemnización alcanza el umbral legal.',
        trap: 'partial_rule_accuracy',
        why: 'Ese es el dictamen de la responsabilidad patrimonial ordinaria (art. 81.2), no el informe de la Justicia (art. 81.3).',
      },
      {
        text: 'El informe del Consejo de Ministros en dos meses, sin detener el plazo para resolver.',
        trap: 'wrong_competent_body',
        why: 'El órgano informante en este supuesto especial es el Consejo General del Poder Judicial, no el Consejo de Ministros.',
      },
      {
        text: 'El informe del CGPJ solo si se alcanza el umbral de 50.000 euros y sin detener el plazo para resolver.',
        trap: 'rule_exception_swap',
        why: 'El informe del CGPJ es preceptivo siempre en este procedimiento y suspende el plazo; el umbral de 50.000 euros es del dictamen del art. 81.2.',
      },
    ],
    legal: 'Art. 81.3 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 82 — art. 84 formas de terminación (Test II P4, 9-12)
  {
    stem: 'Además de la decisión ordinaria, el procedimiento puede cerrarse por otras vías tasadas. ¿Cuál de estos conjuntos coincide con la ley?',
    prompt: 'Cinco formas tasadas de terminación, incluida la imposibilidad sobrevenida motivada.',
    key: 'A',
    correct: {
      text: 'Resolución, desistimiento, renuncia, caducidad e imposibilidad sobrevenida.',
      rule: 'El art. 84 LPAC enumera cinco formas de terminación: la resolución; el desistimiento; la renuncia al derecho en que se funde la solicitud, cuando tal renuncia no esté prohibida por el ordenamiento jurídico; la declaración de caducidad; y la imposibilidad material de continuarlo por causas sobrevenidas, cuya resolución deberá ser motivada en todo caso. Ejemplo clásico: en un sancionador, el fallecimiento del interesado impide continuar («las sanciones no se heredan»).',
    },
    distractors: [
      {
        text: 'Resolución, desistimiento, caducidad y estimación por silencio al vencer el plazo para resolver.',
        trap: 'factual_misapplication',
        why: 'El silencio estimatorio no es una de las formas de terminación del art. 84 y faltan la renuncia y la imposibilidad sobrevenida.',
      },
      {
        text: 'Resolución, renuncia siempre permitida, caducidad e imposibilidad sobrevenida sin necesidad de motivar.',
        trap: 'exception_ignored',
        why: 'La renuncia cabe solo cuando no está prohibida y la resolución por imposibilidad sobrevenida debe ser motivada en todo caso.',
      },
      {
        text: 'Desistimiento, renuncia, prescripción e imposibilidad sobrevenida, quedando fuera la resolución.',
        trap: 'conceptual_merger',
        why: 'La prescripción no es una forma de terminación del art. 84 y la resolución es la forma ordinaria, que no puede omitirse.',
      },
    ],
    legal: 'Art. 84 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 83 — art. 87 qué plazo suspende (Test II P5, 9-12)
  {
    stem: 'Han concluido las diligencias adicionales acordadas y se notifica a los interesados para que aleguen sobre ellas. ¿Qué efecto tiene ese turno sobre el cómputo para resolver y notificar?',
    prompt: 'La suspensión va unida a practicarlas, no al turno posterior de alegaciones.',
    key: 'A',
    correct: {
      text: 'Ninguno: no lo paraliza.',
      rule: 'El art. 87 LPAC exige practicar las actuaciones complementarias en un plazo no superior a quince días y concede siete días para alegaciones tras finalizarlas. El plazo para resolver queda suspendido durante la realización de las actuaciones, pero el turno posterior de alegaciones no lo paraliza.',
    },
    distractors: [
      {
        text: 'Lo detiene durante el turno de alegaciones, igual que durante la práctica de las diligencias adicionales.',
        trap: 'rule_exception_swap',
        why: 'Solo la realización de las actuaciones suspende el plazo para resolver; las alegaciones posteriores no lo paralizan.',
      },
      {
        text: 'Lo prorroga quince días hábiles contados desde la notificación del acuerdo inicial.',
        trap: 'numeric_substitution',
        why: 'Quince días es el tope para practicar las actuaciones, no una prórroga del plazo para resolver.',
      },
      {
        text: 'Lo suspende solo si el interesado pide expresamente que se detenga el cómputo para resolver.',
        trap: 'factual_misapplication',
        why: 'La suspensión nace de la realización de las actuaciones complementarias, no de una petición del interesado.',
      },
    ],
    legal: 'Art. 87 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 84 — art. 92 competencia en responsabilidad patrimonial (Test II P9, 9-12)
  {
    stem: 'Una reclamación patrimonial se dirige contra un departamento ministerial y ninguna ley atribuye el conocimiento al Consejo de Ministros. ¿Quién resuelve en principio?',
    prompt: 'Regla general ministerial, con dos supuestos tasados de Consejo de Ministros.',
    key: 'A',
    correct: {
      text: 'Al ministro del departamento respectivo.',
      rule: 'El art. 92 LPAC atribuye la resolución en la AGE al ministro respectivo, salvo los casos del art. 32.3 LRJSP (responsabilidad del Estado legislador) o cuando una ley disponga que resuelva el Consejo de Ministros. Para las entidades de Derecho Público mandan las normas que determinen su régimen jurídico y, en su defecto, las normas del propio art. 92.',
    },
    distractors: [
      {
        text: 'Al Consejo de Ministros en todos los casos, aunque ninguna norma especial lo atribuya.',
        trap: 'overbroad_statement',
        why: 'Con carácter general resuelve el ministro; el Consejo de Ministros solo interviene en los casos tasados del art. 92.',
      },
      {
        text: 'Al secretario de Estado del departamento, salvo que una ley lo atribuya al ministro.',
        trap: 'wrong_competent_body',
        why: 'El art. 92 designa al ministro respectivo (o al Consejo de Ministros en sus dos supuestos), no al secretario de Estado.',
      },
      {
        text: 'Al presidente del organismo público, aunque el caso afecte a un departamento ministerial.',
        trap: 'true_but_irrelevant',
        why: 'Las reglas de creación de un organismo solo gobiernan a ese organismo; un departamento ministerial sigue la regla ministerial del art. 92.',
      },
    ],
    legal: 'Art. 92 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 85 — art. 94.4 desistimiento y terceros personados (Test II P10, 9-12)
  {
    stem: 'Quien inició un expediente desiste de su solicitud y hay terceros personados que, en plazo, piden seguir adelante. ¿Qué debe hacer la Administración?',
    prompt: 'Aceptación de plano, salvo que terceros personados insten la continuación en diez días.',
    key: 'A',
    correct: {
      text: 'No concluir todavía: continúan en el procedimiento.',
      rule: 'El art. 94.4 LPAC ordena aceptar de plano el desistimiento o la renuncia y declarar concluso el procedimiento, salvo que, habiéndose personado terceros interesados, insten su continuación en el plazo de diez días desde que fueron notificados. La aceptación se formaliza con resolución expresa y archivo; en pluralidad de interesados, el desistimiento solo afecta a quienes lo formularon.',
    },
    distractors: [
      {
        text: 'Archivar siempre el expediente en cuanto conste el desistimiento, aunque los terceros pidan seguir.',
        trap: 'exception_ignored',
        why: 'La aceptación de plano cede si terceros personados insten la continuación en diez días (art. 94.4).',
      },
      {
        text: 'Mantener la continuación solo si los terceros la piden en quince días desde la publicación de la solicitud.',
        trap: 'numeric_substitution',
        why: 'El plazo es de diez días desde la notificación del desistimiento o la renuncia, no de quince desde la publicación.',
      },
      {
        text: 'Continuar de oficio en todo caso, aunque nadie personado lo inste y la cuestión no revista interés general.',
        trap: 'overbroad_statement',
        why: 'Sin terceros que insten la continuación solo cabe proseguir en el supuesto tasado de interés general del art. 94.5.',
      },
    ],
    legal: 'Art. 94.4 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 86 — art. 94.5 interés general (Test II P11, 9-12)
  {
    stem: 'No hay terceros personados, pero la cuestión iniciada reviste interés público claro y conviene sustanciarla para aclararla. La persona promotora abandona el procedimiento. ¿Qué puede acordarse?',
    prompt: 'Interés general o conveniencia de sustanciar: la Administración puede limitar efectos y seguir.',
    key: 'A',
    correct: {
      text: 'Limitar efectos a quien desiste y proseguir.',
      rule: 'El art. 94.5 LPAC permite a la Administración, si la cuestión entraña interés general o fuera conveniente sustanciarla para su definición y esclarecimiento, limitar los efectos del desistimiento o la renuncia al interesado y seguir el procedimiento, aun sin terceros personados. Es una excepción distinta de la del art. 94.4 (terceros personados en diez días).',
    },
    distractors: [
      {
        text: 'Archivar el procedimiento siempre, aunque la cuestión revista interés público y convenga aclararla.',
        trap: 'exception_ignored',
        why: 'El art. 94.5 permite precisamente limitar los efectos y seguir cuando concurre interés general o conveniencia de sustanciar.',
      },
      {
        text: 'Continuar solo si se suman terceros personados que lo pidan dentro del plazo de diez días.',
        trap: 'rule_exception_swap',
        why: 'Esa es la excepción del art. 94.4; el art. 94.5 no exige terceros personados.',
      },
      {
        text: 'Obligar al promotor a mantener su solicitud hasta la resolución definitiva del expediente.',
        trap: 'factual_misapplication',
        why: 'Nadie puede ser obligado a mantener su solicitud: la Administración limita los efectos del desistimiento y continúa ella.',
      },
    ],
    legal: 'Art. 94.5 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 87 — art. 96.6 cómputo del plazo en simplificada (Test II P15, 9-12)
  {
    stem: 'Al acordarse la vía abreviada, al cauce ordinario le queda menos tiempo del que dure esa vía abreviada. ¿Qué límite gobierna entonces la resolución?',
    prompt: 'Treinta días desde el día siguiente, salvo que reste menos de tramitación ordinaria.',
    key: 'A',
    correct: {
      text: 'El resto ordinario, que es menor.',
      rule: 'El art. 96.6 LPAC ordena resolver los procedimientos tramitados de manera simplificada en treinta días a contar desde el siguiente a la notificación del acuerdo, salvo que reste menos para su tramitación ordinaria. Si al acordar la simplificación quedaran, por ejemplo, quince días de plazo ordinario, no cabe irse a treinta: el límite es el tiempo que reste.',
    },
    distractors: [
      {
        text: 'Treinta días exactos desde la misma notificación, aunque el cauce ordinario venza antes.',
        trap: 'temporal_confusion',
        why: 'El cómputo va desde el día siguiente a la notificación y cede si resta menos de tramitación ordinaria.',
      },
      {
        text: 'Un mes desde el día siguiente a la notificación, sin atender al tiempo ordinario restante.',
        trap: 'numeric_substitution',
        why: 'El plazo es de treinta días, no de un mes, y además opera la salvedad del tiempo ordinario restante.',
      },
      {
        text: 'El plazo ordinario inicial completo, contado desde la incoación del expediente de origen.',
        trap: 'wrong_start_date',
        why: 'El cómputo de la simplificada arranca del día siguiente a notificar el acuerdo, no de la incoación.',
      },
    ],
    legal: 'Art. 96.6 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 88 — art. 96.7 conversión obligatoria (Test II P16, 9-12)
  {
    stem: 'Acordada la tramitación abreviada, aparece la necesidad de practicar una prueba que su articulado no regula. ¿Qué corresponde hacer?',
    prompt: 'Trámite no previsto en el art. 96: vuelta obligatoria a la ordinaria.',
    key: 'A',
    correct: {
      text: 'Volver al cauce común de forma obligada.',
      rule: 'El art. 96.7 LPAC dispone que, si el procedimiento exigiera un trámite no previsto en el art. 96.6 (como la práctica de prueba, que la simplificada no regula), deberá tramitarse de manera ordinaria. Distinto es el regreso discrecional del art. 96.1 in fine: solo el órgano competente para la tramitación puede acordarlo, en cualquier momento anterior a la resolución.',
    },
    distractors: [
      {
        text: 'Seguir en la vía abreviada omitiendo esa prueba para no alterar el plazo de resolución.',
        trap: 'exception_ignored',
        why: 'Ante un trámite no previsto la vuelta a la ordinaria es obligatoria; no cabe omitir la prueba para seguir en simplificada.',
      },
      {
        text: 'Permitir que el interesado decida si se practica la prueba dentro de la vía abreviada.',
        trap: 'wrong_competent_body',
        why: 'Ni practicarla en simplificada ni volver a la ordinaria queda al arbitrio del interesado: decide la Administración.',
      },
      {
        text: 'Suspender la abreviada hasta practicar la prueba y seguir después por esa misma vía.',
        trap: 'factual_misapplication',
        why: 'La ley no prevé esa suspensión con retorno a la simplificada: exige tramitar de manera ordinaria.',
      },
    ],
    legal: 'Art. 96.7 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 89 — art. 99 ejecución forzosa (Test II P17, 9-12)
  {
    stem: 'La Administración va a compeler el cumplimiento de un acto sin que conste suspensión vigente ni exigencia de acudir a un juez. ¿Qué paso debe preceder y qué excepciones prevé la ley?',
    prompt: 'Siempre previo apercibimiento, salvo suspensión o intervención judicial exigida.',
    key: 'A',
    correct: {
      text: 'Apercibimiento previo, salvo esos dos supuestos.',
      rule: 'El art. 99 LPAC permite a las Administraciones Públicas, a través de sus órganos competentes, proceder previo apercibimiento a la ejecución forzosa de los actos administrativos, salvo en los supuestos en que se suspenda la ejecución de acuerdo con la Ley, o cuando la Constitución o la Ley exijan la intervención de un órgano judicial.',
    },
    distractors: [
      {
        text: 'Ejecución inmediata sin aviso, salvo que exista ya un recurso contencioso-administrativo presentado.',
        trap: 'factual_misapplication',
        why: 'La regla exige apercibimiento previo y las salvedades son la suspensión legal y la intervención judicial exigida, no la mera presentación de un recurso.',
      },
      {
        text: 'Apercibimiento solo en procedimientos sancionadores, sin excepciones de suspensión ni judiciales.',
        trap: 'hyper_narrow_statement',
        why: 'El apercibimiento previo rige para la ejecución forzosa en general, con las dos salvedades legales.',
      },
      {
        text: 'Autorización judicial siempre previa, aunque no exista suspensión ni la Constitución o una ley la exijan.',
        trap: 'overbroad_statement',
        why: 'La intervención judicial solo se exige donde la Constitución o la ley la requieren; la regla general es el apercibimiento previo.',
      },
    ],
    legal: 'Art. 99 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 90 — art. 102 ejecución subsidiaria (Test II P18, 9-12)
  {
    stem: 'El obligado no derriba un inmueble ilegal y la Administración encarga el trabajo a una empresa a su costa, valorando exigirle antes una cantidad a cuenta. ¿Qué régimen sigue esa ejecución?',
    prompt: 'Actos no personalísimos a costa del obligado; el cobro anticipado es potestativo.',
    key: 'A',
    correct: {
      text: 'Encargo a tercero; cobro anticipado potestativo por apremio.',
      rule: 'El art. 102 LPAC admite la ejecución subsidiaria en actos que, por no ser personalísimos, puedan realizarse por sujeto distinto del obligado, a costa de este, por sí o a través de las personas que determinen las Administraciones. Los gastos, daños y perjuicios se exigirán conforme al art. 101 (apremio sobre el patrimonio), pudiendo liquidarse provisionalmente antes de la ejecución, a reserva de la definitiva: la liquidación previa es potestativa, no obligatoria.',
    },
    distractors: [
      {
        text: 'Solo el obligado puede derribarlo por ser un acto personalísimo y la cantidad se liquida siempre después por vía administrativa.',
        trap: 'rule_exception_swap',
        why: 'La subsidiaria cabe justo en actos no personalísimos realizables por otro, y el cobro sigue el apremio del art. 101.',
      },
      {
        text: 'Debe fijarse siempre una liquidación definitiva antes de encargar el derribo, sin posibilidad de cobro por apremio posterior.',
        trap: 'exception_ignored',
        why: 'La liquidación provisional previa es potestativa y el importe se exige conforme al art. 101, no en vía administrativa.',
      },
      {
        text: 'La Administración asume el coste si encarga el trabajo a una empresa, aunque el obligado sea quien incumplió.',
        trap: 'factual_misapplication',
        why: 'La ejecución subsidiaria se realiza a costa del obligado; el gasto se repercute y se exige por apremio.',
      },
    ],
    legal: 'Art. 102 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 91 — art. 90.2/90.3 ejecutividad sancionadora: aplicación por fechas (Test II P6, variante enriquecida)
  {
    stem: 'Una resolución sancionadora se notifica el 5 de junio y nadie interpone recurso. ¿Desde cuándo puede la Administración ejecutarla por la vía administrativa?',
    prompt: 'Día siguiente al fin del mes de recurso administrativo.',
    key: 'A',
    correct: {
      text: 'Desde el 6 de julio siguiente.',
      rule: 'La resolución sancionadora será ejecutiva cuando no quepa contra ella ningún recurso ordinario en vía administrativa (art. 90 LPAC): el plazo de recurso es de un mes desde el día siguiente a la notificación, de modo que, notificada el 5 de junio, el recurso cabe del 6 de junio al 5 de julio y la ejecutividad —con la firmeza— llega el 6 de julio. No hay que esperar a un eventual recurso contencioso-administrativo posterior.',
    },
    distractors: [
      {
        text: 'Desde la misma notificación del 5 de junio, porque la resolución ya ha sido dictada.',
        trap: 'temporal_confusion',
        why: 'Mientras quepa recurso ordinario en vía administrativa la resolución no es ejecutiva, aunque esté notificada.',
      },
      {
        text: 'Solo cuando se resuelva el recurso contencioso-administrativo que llegue a interponerse contra ella.',
        trap: 'factual_misapplication',
        why: 'La ejecutividad depende de que no quepa recurso ordinario administrativo, no de un contencioso posterior.',
      },
      {
        text: 'Desde el día siguiente a que el interesado desista expresamente de todo recurso administrativo.',
        trap: 'rule_exception_swap',
        why: 'Basta con que el plazo de recurso transcurra sin que quepa ya interponerlo; no se exige desistimiento expreso.',
      },
    ],
    legal: 'Art. 90.2 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 92 — art. 96.1 regreso discrecional a la ordinaria (Test II P16, variante enriquecida)
  {
    stem: 'La tramitación abreviada ya está acordada y el órgano que tramita estima oportuno seguir por el cauce ordinario, sin que falte ningún trámite previsto. El interesado prefiere mantener la abreviada. ¿Quién puede acordar el cambio de cauce?',
    prompt: 'Solo la Administración decide el regreso, en cualquier momento previo a resolver.',
    key: 'A',
    correct: {
      text: 'Solo la Administración, en cualquier momento previo a resolver.',
      rule: 'El art. 96.1 in fine LPAC permite al órgano competente para la tramitación acordar, en cualquier momento del procedimiento anterior a la resolución, continuar con arreglo a la tramitación ordinaria: acordada la simplificada no hay obligación de seguir por ella y el interesado no puede imponer ni vetar el regreso. Es distinto de la oposición expresa del art. 96.2 (acordada de oficio, si un interesado se opone se sigue la ordinaria) y de la conversión obligatoria del art. 96.7.',
    },
    distractors: [
      {
        text: 'El interesado, si lo solicita expresamente y la Administración accede a su petición de cambio.',
        trap: 'wrong_competent_body',
        why: 'El interesado no puede pedir ni imponer la vuelta: solo el órgano competente para la tramitación puede acordarla.',
      },
      {
        text: 'Ambas partes de común acuerdo, de modo que sin consenso debe mantenerse la vía abreviada hasta resolver.',
        trap: 'conceptual_merger',
        why: 'El regreso discrecional no exige acuerdo del interesado, y acordada la simplificada no hay obligación de continuar por ella.',
      },
      {
        text: 'Nadie una vez acordada la vía abreviada, porque debe tramitarse así hasta la resolución.',
        trap: 'overbroad_statement',
        why: 'El art. 96.1 permite volver a la ordinaria en cualquier momento anterior a la resolución por decisión del órgano de tramitación.',
      },
    ],
    legal: 'Art. 96.1 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 4,
  },
  // 93 — art. 96.5 ámbito negativo sancionador (Test II P12, variante enriquecida)
  {
    stem: 'En vía sancionadora se plantea abrir el cauce abreviado para una infracción ya calificada como grave. ¿Qué cabe decidir sobre esa apertura?',
    prompt: 'En sancionador, la simplificada solo cabe para infracciones leves.',
    key: 'A',
    correct: {
      text: 'Nada: no cabe en graves ni muy graves.',
      rule: 'El art. 96.5 LPAC solo permite la tramitación simplificada sancionadora cuando el órgano competente para iniciar considere que existen elementos de juicio suficientes para calificar la infracción como leve, sin que quepa oposición expresa del interesado. En infracciones graves o muy graves nunca cabe, aunque el interesado preste conformidad.',
    },
    distractors: [
      {
        text: 'Abrirla si el interesado presta su conformidad expresa a la tramitación abreviada del expediente.',
        trap: 'factual_misapplication',
        why: 'La conformidad no habilita la simplificada en infracciones graves: en sancionador solo cabe para leves y sin oposición expresa.',
      },
      {
        text: 'Abrirla sin oposición si el órgano que tramita aprecia falta de complejidad en el expediente.',
        trap: 'wrong_competent_body',
        why: 'Decide el órgano competente para iniciar y solo ante elementos para calificar como leve; la falta de complejidad no basta en graves.',
      },
      {
        text: 'Abrirla solo por el plazo breve si la sanción grave prevista fuera únicamente pecuniaria.',
        trap: 'overbroad_statement',
        why: 'El límite es la calificación de la infracción (leve), no el tipo o la cuantía de la sanción prevista.',
      },
    ],
    legal: 'Art. 96.5 LPAC',
    cluster: 'cluster_t17g_garantias',
    difficulty: 3,
  },
  // 94 — art. 104.2 vía de liquidación en compulsión (Test II P20, variante enriquecida)
  {
    stem: 'Una obligación personalísima de hacer no se realiza y el obligado debe resarcir los daños y perjuicios causados. ¿Por qué cauce se liquidan y cobran esos daños?',
    prompt: 'En compulsión, la liquidación es administrativa; en subsidiaria, el gasto va por apremio.',
    key: 'A',
    correct: {
      text: 'Por vía administrativa previa.',
      rule: 'El art. 104.2 LPAC dispone que, si tratándose de obligaciones personalísimas de hacer no se realizase la prestación, el obligado deberá resarcir los daños y perjuicios, a cuya liquidación y cobro se procederá en vía administrativa. Es la vía inversa a la ejecución subsidiaria (art. 102), cuyos gastos se exigen conforme al art. 101 por apremio sobre el patrimonio.',
    },
    distractors: [
      {
        text: 'Por vía ejecutiva directa mediante apremio, igual que los gastos de la ejecución subsidiaria.',
        trap: 'rule_exception_swap',
        why: 'El apremio rige para los gastos de la subsidiaria (art. 102.3); los daños por compulsión incumplida se liquidan en vía administrativa (art. 104.2).',
      },
      {
        text: 'Solo cuando esa falta de realización perjudique al patrimonio público, y también por vía ejecutiva.',
        trap: 'factual_misapplication',
        why: 'El art. 104.2 no condiciona el resarcimiento a un perjuicio patrimonial ni lo remite a la vía ejecutiva.',
      },
      {
        text: 'Podrá exigirse el resarcimiento si la Administración lo estima conveniente, sin liquidación previa alguna.',
        trap: 'absolute_relative_confusion',
        why: 'El literal es «deberá resarcir»: es obligación del obligado, con liquidación y cobro en vía administrativa.',
      },
    ],
    legal: 'Art. 104.2 LPAC',
    cluster: 'cluster_t17g_garantias',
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
    id: `item-t17g-${index + 1}`,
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

export const seedItemsTema17General: Item[] = questionBank.map(makeItem);
