/**
 * Seed data for Temario General - Tema 2:
 * "Derechos y deberes fundamentales" (Título I CE, arts. 10 a 55) —
 * lote único SOLO-DEL-PDF (sin clase impartida).
 *
 * FUENTE DE VERDAD:
 *  - Carpeta del tema `GENERAL/Tema 2 general/`: diapositivas `TEMA 2.pdf`
 *    (18 pp., MAM) y `TEST 2.1.pdf` (10 preguntas con clave), vía su resumen
 *    `resumen T2G (SOLO del pdf).txt` (§§1-8 + §9 test comentado, con §7
 *    «avisos de rigor»).
 *  - Constitución consolidada BOE-A-1978-31229 (arts. 10 a 55, consultada el
 *    2026-12-15 según el resumen) y Reforma del art. 49 CE de 15-02-2024
 *    (BOE-A-2024-3099).
 *
 * ALCANCE: 28 ítems sobre la estructura del Título I, los arts. 10-14, la
 * Sección 1ª nuclear (arts. 15, 17, 18, 20, 21, 22, 24, 25, 27 y 28 en dos
 * ítems separados), la Sección 2ª nuclear (arts. 30, 31, 33 y 37), los
 * principios rectores del TEST 2.1 (arts. 41, 49 en su redacción vigente y
 * 50) y las garantías/suspensión de los arts. 53 y 55. Deduplicado, no
 * re-autorizado: el desarrollo del Defensor del Pueblo (art. 54) ya está en
 * Tema 5 General parte 2; el procedimiento de reforma del art. 33 y la
 * cronología de reformas ya están en Tema 1; la regulación procesal del
 * amparo (legitimación, plazos, LOTC) ya está en Tema 3 General.
 *
 * AVISOS DE RIGOR (§7 del resumen), NO codificados como clave:
 *  - Art. 49: el deck y el TEST 2.1 conservan la redacción derogada; el
 *    único ítem de discapacidad sigue el texto consolidado de la Reforma de
 *    15-02-2024 (BOE-A-2024-3099), con la redacción antigua solo como
 *    distractor de trampa léxica.
 *  - Art. 55.2 CE: el «+48 horas» de la diapositiva NO es tenor del precepto
 *    (es desarrollo de su ley orgánica); ningún ítem lo codifica como regla
 *    del art. 55, y aparece únicamente como distractor rechazado.
 *  - TEST 2.1 P4 (stem negativo sobre el art. 24 cuya clave era en realidad
 *    legalidad penal del art. 25) y P6 («todas son correctas» mezclando
 *    sindicación y huelga en el art. 28): reescritos en positivo y en dos
 *    ítems separados (24 vs. 25; 28.1 vs. 28.2). Ningún stem de este lote es
 *    negativo.
 *  - Art. 20.4 CE: los límites incluyen «los preceptos de las leyes que lo
 *    desarrollen», omitidos en el extracto del deck; manda el BOE.
 *  - Diferidos por alcance (sin ítem propio): arts. 16 (ideología/religión),
 *    19 (circulación), 23 como contenido (sí citado como titularidad en el
 *    ítem del art. 13), 26 (Tribunales de Honor), 29 (petición), 32
 *    (matrimonio), 34 (fundación), 35 (trabajo), 36 (Colegios Profesionales),
 *    38 (empresa), 39, 40, 42 a 48 (salud, cultura, medio ambiente,
 *    patrimonio, vivienda, juventud), 51 (consumidores) y 52
 *    (organizaciones profesionales), y el detalle procesal del amparo.
 *
 * Autoría: 28 ítems MCQ estándar, añadidos al final de `seedItems` para que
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

const TOPIC = 'topic_constitucion_tema_2';
const now = '2026-12-15T00:00:00Z';

export const seedTopicTema2General: Topic = {
  id: TOPIC,
  name: 'Constitución Española - Tema 2: Bloque General - Derechos y deberes fundamentales',
  description:
    'BLOQUE GENERAL (CE), lote único solo-del-PDF: Título I (arts. 10 a 55) — fundamento e igualdad (arts. 10 a 14), Sección 1ª de derechos fundamentales y libertades públicas (arts. 15 a 29 nucleares: vida, libertad, domicilio, expresión, reunión, asociación, tutela judicial, legalidad penal, educación, sindicación y huelga), Sección 2ª de derechos y deberes de los ciudadanos (arts. 30, 31, 33 y 37), principios rectores (arts. 41, 49 en redacción de la Reforma de 2024 y 50) y garantías y suspensión (arts. 53 y 55). El Defensor del Pueblo (art. 54) se desarrolla en Tema 5 General.',
  source_file: 'resumen T2G (SOLO del pdf).txt',
  status: 'active',
  created_at: now,
  updated_at: now,
};

export const seedSourceChunksTema2General: SourceChunk[] = [
  {
    id: 'chunk_t2g_1',
    topic_id: TOPIC,
    page_number: 1,
    article_reference: 'Arts. 10 a 14 CE · BOE-A-1978-31229',
    raw_text: 'El Título I se abre con la dignidad de la persona, los derechos inviolables inherentes, el libre desarrollo de la personalidad, el respeto a la ley y a los derechos de los demás como fundamento del orden político y de la paz social, con interpretación conforme a la Declaración Universal y a los tratados ratificados. La nacionalidad se adquiere, conserva y pierde según la ley, sin que ningún español de origen pueda ser privado de ella, con doble nacionalidad para países iberoamericanos o de particular vinculación. La mayoría de edad es a los 18 años. Los extranjeros gozan de las libertades del Título en los términos de tratados y ley, y solo los españoles son titulares de los derechos del art. 23, salvo reciprocidad por tratado o ley para el sufragio activo y pasivo municipal. El art. 14 proclama la igualdad ante la ley sin discriminación por nacimiento, raza, sexo, religión, opinión o cualquier otra condición o circunstancia personal o social.',
    summary: 'Fundamento del Título I, nacionalidad, mayoría de edad, extranjeros e igualdad (arts. 10 a 14).',
    order_index: 1,
  },
  {
    id: 'chunk_t2g_2',
    topic_id: TOPIC,
    page_number: 4,
    article_reference: 'Arts. 15 a 22 CE · BOE-A-1978-31229',
    raw_text: 'La Sección 1ª reconoce el derecho a la vida y a la integridad física y moral, con prohibición de tortura y tratos inhumanos o degradantes y abolición de la pena de muerte salvo leyes penales militares en tiempo de guerra. La detención preventiva solo cabe en los casos y forma de la ley, por el tiempo estrictamente necesario y con un máximo de 72 horas para la libertad o la puesta a disposición judicial, con información inmediata y comprensible de derechos y razones, sin obligación de declarar y con asistencia de abogado; existe habeas corpus y plazo máximo de prisión provisional por ley. El domicilio es inviolable y solo puede entrarse con consentimiento, resolución judicial o flagrante delito; el secreto de las comunicaciones cede solo ante resolución judicial. La expresión de pensamientos e información veraz no admite censura previa y el secuestro de publicaciones exige resolución judicial. La reunión pacífica y sin armas no necesita autorización previa, con comunicación previa en lugares de tránsito público. Las asociaciones con fines o medios delictivos son ilegales, el registro solo tiene efectos de publicidad y la disolución o suspensión exigen resolución judicial motivada.',
    summary: 'Libertades de la Sección 1ª: vida, detención, domicilio, expresión, reunión y asociación.',
    order_index: 2,
  },
  {
    id: 'chunk_t2g_3',
    topic_id: TOPIC,
    page_number: 8,
    article_reference: 'Arts. 24, 25, 27 y 28 CE · BOE-A-1978-31229',
    raw_text: 'El art. 24 garantiza la tutela judicial efectiva sin indefensión en ningún caso: juez ordinario predeterminado por la ley, defensa y asistencia de letrado, información de la acusación, proceso público sin dilaciones indebidas, uso de los medios de prueba pertinentes, no declarar contra sí mismos ni confesarse culpables y presunción de inocencia. El art. 25 prohíbe condenar por acciones u omisiones que entonces no constituyeran delito, falta o infracción administrativa, orienta las penas a la reeducación y reinserción sin trabajos forzados, conserva al penado sus derechos del Capítulo salvo los limitados por el fallo, la pena y la ley penitenciaria, le reconoce trabajo remunerado y beneficios de la Seguridad Social, y veda a la Administración civil imponer sanciones con privación de libertad. El art. 27 reconoce la educación y la libertad de enseñanza, con enseñanza básica obligatoria y gratuita y autonomía universitaria en los términos de la ley. El art. 28 reconoce la sindicación libre sin obligación de afiliarse y el derecho a la huelga para la defensa de los intereses de los trabajadores, con garantías de los servicios esenciales.',
    summary: 'Tutela judicial, legalidad penal y derechos del penado, educación, sindicación y huelga.',
    order_index: 3,
  },
  {
    id: 'chunk_t2g_4',
    topic_id: TOPIC,
    page_number: 11,
    article_reference: 'Arts. 30, 31, 33 y 37 CE · BOE-A-1978-31229',
    raw_text: 'Son derechos y deberes de los ciudadanos defender a España según la ley, que fija las obligaciones militares, regula la objeción de conciencia y las exenciones y puede imponer una prestación social sustitutoria. Todos contribuyen a los gastos públicos según su capacidad económica mediante un sistema tributario justo, igualitario y progresivo, nunca confiscatorio, y las prestaciones personales o patrimoniales solo pueden imponerse por ley. El derecho de propiedad privada y la herencia se reconocen con función social como límite de su contenido según las leyes, y solo cabe privación por utilidad pública o interés social mediante la correspondiente indemnización y de conformidad con las leyes. La ley garantiza la negociación colectiva entre representantes de trabajadores y empresarios y la fuerza vinculante de los convenios, así como las medidas de conflicto colectivo con garantías de los servicios esenciales.',
    summary: 'Sección 2ª nuclear: defensa y objeción, tributos, propiedad e indemnización y negociación colectiva.',
    order_index: 4,
  },
  {
    id: 'chunk_t2g_5',
    topic_id: TOPIC,
    page_number: 14,
    article_reference: 'Arts. 41, 49 y 50 CE · BOE-A-1978-31229; BOE-A-2024-3099',
    raw_text: 'Los poderes públicos mantendrán un régimen público de Seguridad Social para todos los ciudadanos que garantice la asistencia y las prestaciones sociales suficientes ante situaciones de necesidad, especialmente en caso de desempleo, siendo libres la asistencia y prestaciones complementarias. En la redacción vigente desde la Reforma de 15-02-2024, las personas con discapacidad ejercen los derechos del Título I en condiciones de libertad e igualdad reales y efectivas, con la protección especial que regule la ley, políticas de plena autonomía personal e inclusión social y entornos universalmente accesibles. Los poderes públicos garantizarán a los ciudadanos durante la tercera edad pensiones adecuadas y periódicamente actualizadas que garanticen su suficiencia económica, así como servicios sociales de salud, vivienda, cultura y ocio, con independencia de las obligaciones familiares de los hijos.',
    summary: 'Principios rectores nucleares: Seguridad Social, discapacidad en redacción de 2024 y tercera edad.',
    order_index: 5,
  },
  {
    id: 'chunk_t2g_6',
    topic_id: TOPIC,
    page_number: 17,
    article_reference: 'Arts. 53 a 55 CE · BOE-A-1978-31229',
    raw_text: 'Los derechos y libertades del Capítulo II vinculan a todos los poderes públicos y solo por ley, que respetará su contenido esencial, puede regularse su ejercicio. Para el art. 14, la Sección 1ª y la objeción de conciencia del art. 30.2 existe tutela ante los tribunales ordinarios por un procedimiento basado en la preferencia y la sumariedad y, en su caso, recurso de amparo ante el Tribunal Constitucional. Los principios del Capítulo III informan la legislación, la práctica judicial y la actuación pública, pero solo pueden alegarse ante la Jurisdicción ordinaria de acuerdo con las leyes que los desarrollen. Declarados los estados de excepción o de sitio pueden suspenderse los derechos de los arts. 17, 18.2 y 18.3, 19, 20.1.a y d y 20.5, 21, 28.2 y 37.2, exceptuándose solo en excepción la suspensión del art. 17.3. Una ley orgánica puede acordar la suspensión individual de los arts. 17.2 y 18.2 y 18.3, para personas determinadas en investigaciones sobre bandas armadas o elementos terroristas, con intervención judicial necesaria y adecuado control parlamentario.',
    summary: 'Vinculación y contenido esencial, tutela reforzada, alegabilidad de los principios y suspensión colectiva e individual.',
    order_index: 6,
  },
];

export const seedClustersTema2General: Cluster[] = [
  {
    id: 'cluster_t2g_estructura_base',
    topic_id: TOPIC,
    name: 'Estructura del Título I, fundamento e igualdad',
    type: 'classification',
    priority: 'high',
    description: 'Arts. 10 a 14 CE: ordenación del Capítulo II en dos secciones con regímenes distintos, fundamento del orden político y de la paz social, nacionalidad del español de origen, titularidad de los extranjeros del art. 23 con excepción municipal recíproca e igualdad sin discriminación.',
  },
  {
    id: 'cluster_t2g_fundamentales',
    topic_id: TOPIC,
    name: 'Derechos fundamentales y libertades públicas (Sección 1ª)',
    type: 'conceptual',
    priority: 'critical',
    description: 'Arts. 15 a 29 CE nucleares: vida e integridad, libertad personal con el límite de 72 horas, inviolabilidad del domicilio, expresión sin censura previa, reunión sin autorización previa, asociación, tutela judicial efectiva del 24 frente a la legalidad penal y el penado del 25, educación y sindicación/huelga del 28 en ítems separados.',
  },
  {
    id: 'cluster_t2g_ciudadanos',
    topic_id: TOPIC,
    name: 'Derechos y deberes de los ciudadanos (Sección 2ª)',
    type: 'conceptual',
    priority: 'high',
    description: 'Arts. 30 a 38 CE nucleares: deber de defender a España con objeción de conciencia y prestación sustitutoria, tributación justa y progresiva nunca confiscatoria, propiedad con función social y expropiación indemnizada, y negociación colectiva con fuerza vinculante de los convenios.',
  },
  {
    id: 'cluster_t2g_principios',
    topic_id: TOPIC,
    name: 'Principios rectores de la política social y económica',
    type: 'classification',
    priority: 'high',
    description: 'Capítulo III CE (arts. 39 a 52) en sus preceptos del TEST 2.1: régimen público de Seguridad Social del art. 41, discapacidad del art. 49 en la redacción vigente de la Reforma de 15-02-2024 (BOE-A-2024-3099), y pensiones periódicas de la tercera edad del art. 50.',
  },
  {
    id: 'cluster_t2g_garantias',
    topic_id: TOPIC,
    name: 'Garantías del Capítulo II y suspensión (arts. 53 a 55)',
    type: 'procedural',
    priority: 'critical',
    description: 'Arts. 53 a 55 CE: vinculación de todos los poderes y reserva de ley con respeto al contenido esencial (53.1); tutela reforzada con preferencia, sumariedad y amparo para el art. 14, la Sección 1ª y la objeción del 30.2 (53.2); alegabilidad condicionada de los principios rectores (53.3); y suspensión colectiva en excepción/sitio con la excepción del 17.3 solo en excepción, frente a la suspensión individual con controles judicial y parlamentario del 55.2.',
  },
];

export const seedConfusionPairsTema2General: ConfusionPair[] = [
  {
    id: 'pair_t2g_seccion1_vs_seccion2',
    topic_id: TOPIC,
    concept_a: 'Sección 1ª del Capítulo II (arts. 15 a 29)',
    concept_b: 'Sección 2ª del Capítulo II (arts. 30 a 38)',
    discriminating_cue: 'La Sección 1ª contiene los derechos fundamentales y libertades públicas con reserva de ley orgánica y tutela reforzada del 53.2; la Sección 2ª contiene derechos y deberes de los ciudadanos con régimen ordinario de desarrollo.',
    common_trap: 'Intercambiar los rangos de arts. entre ambas secciones o suponer que todo el Título I comparte la misma tutela.',
    legal_basis_a: 'Arts. 15 a 29 y 53.2 CE',
    legal_basis_b: 'Arts. 30 a 38 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t2g_tutela24_vs_legalidad25',
    topic_id: TOPIC,
    concept_a: 'Tutela judicial efectiva (art. 24 CE)',
    concept_b: 'Legalidad penal y derechos del penado (art. 25 CE)',
    discriminating_cue: 'El art. 24 ampara el acceso al juez predeterminado, la defensa, la prueba pertinente y la presunción de inocencia; el art. 25 prohíbe condenar por hechos entonces no delictivos y reconoce al penado el trabajo remunerado y los beneficios de la Seguridad Social.',
    common_trap: 'Atribuir al art. 24 la no condena por omisiones no delictivas en su momento, que es regla del art. 25 (TEST 2.1 P4 reescrito en positivo).',
    legal_basis_a: 'Art. 24 CE',
    legal_basis_b: 'Art. 25 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t2g_sindicacion_vs_huelga',
    topic_id: TOPIC,
    concept_a: 'Libertad sindical (art. 28.1 CE)',
    concept_b: 'Derecho a la huelga (art. 28.2 CE)',
    discriminating_cue: 'El 28.1 proscribe obligar a afiliarse a un sindicato; el 28.2 reconoce la huelga para la defensa de los intereses de los trabajadores con garantías de los servicios esenciales. Son dos derechos distintos y merecen ítems separados, no una opción «todas».',
    common_trap: 'Fundir ambos apartados en una única respuesta agregada o trasladar las garantías de la huelga a la afiliación sindical.',
    legal_basis_a: 'Art. 28.1 CE',
    legal_basis_b: 'Art. 28.2 CE',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t2g_garantias_53_2_vs_53_3',
    topic_id: TOPIC,
    concept_a: 'Tutela reforzada del art. 53.2 CE',
    concept_b: 'Alegabilidad condicionada del art. 53.3 CE',
    discriminating_cue: 'El 53.2 abre preferencia, sumariedad y amparo para el art. 14, la Sección 1ª y la objeción del 30.2; el 53.3 solo permite alegar los principios rectores ante la Jurisdicción ordinaria según las leyes que los desarrollen.',
    common_trap: 'Extender el recurso de amparo a cualquier principio rector del Capítulo III o negar toda alegabilidad judicial a esos principios.',
    legal_basis_a: 'Art. 53.2 CE',
    legal_basis_b: 'Art. 53.3 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t2g_suspension_colectiva_vs_individual',
    topic_id: TOPIC,
    concept_a: 'Suspensión colectiva (art. 55.1 CE)',
    concept_b: 'Suspensión individual (art. 55.2 CE)',
    discriminating_cue: 'La colectiva exige la declaración del estado de excepción o de sitio y, solo en excepción, exceptúa el art. 17.3; la individual opera por ley orgánica sobre personas determinadas en investigaciones de terrorismo, con intervención judicial necesaria y control parlamentario adecuado.',
    common_trap: 'Hacer la excepción del 17.3 extensible al estado de sitio, o atribuir al art. 55.2 CE un plazo de 48 horas adicionales que el precepto no contiene.',
    legal_basis_a: 'Art. 55.1 CE',
    legal_basis_b: 'Art. 55.2 CE',
    severity: 'critical',
    status: 'validated',
  },
];

export const seedAtomsTema2General: Atom[] = [
  {
    id: 'atom-t2g-1',
    topic_id: TOPIC,
    atom_type: 'classification',
    text: 'La igualdad abre el Capítulo II del Título I en su art. 14; después, la Sección 1ª (arts. 15 a 29) recoge los derechos fundamentales y libertades públicas y la Sección 2ª (arts. 30 a 38), los derechos y deberes de los ciudadanos.',
    legal_basis: 'Art. 14 CE',
    cluster_id: 'cluster_t2g_estructura_base',
    confusion_pair_id: 'pair_t2g_seccion1_vs_seccion2',
    tags: ['tema2', 'estructura', 'titulo_I'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-2',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Fundamento del orden político y de la paz social. El art. 10.1 CE sitúa en esa base la dignidad de la persona, los derechos inviolables inherentes, el libre desarrollo de la personalidad, el respeto a la ley y a los derechos de los demás.',
    legal_basis: 'Art. 10.1 CE',
    cluster_id: 'cluster_t2g_estructura_base',
    tags: ['tema2', 'art10'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-3',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Ningún español de origen podrá ser privado de su nacionalidad. El art. 11.2 CE lo prohíbe en todo caso, mientras la adquisición, conservación y pérdida ordinarias se rigen por la ley.',
    legal_basis: 'Art. 11 CE',
    cluster_id: 'cluster_t2g_estructura_base',
    tags: ['tema2', 'nacionalidad'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-4',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Solo los españoles son titulares de los derechos del art. 23 CE, salvo reciprocidad por tratado o ley para el sufragio activo y pasivo en las elecciones municipales (art. 13.2 CE).',
    legal_basis: 'Art. 13.2 CE',
    cluster_id: 'cluster_t2g_estructura_base',
    tags: ['tema2', 'extranjeros', 'sufragio_municipal'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t2g-5',
    topic_id: TOPIC,
    atom_type: 'deadline',
    text: 'Máximo 72 horas de detención preventiva para la puesta en libertad o a disposición judicial, con información inmediata y comprensible de derechos y razones y asistencia de abogado (art. 17 CE).',
    legal_basis: 'Art. 17.2 y 17.3 CE',
    cluster_id: 'cluster_t2g_fundamentales',
    tags: ['tema2', 'detencion', '72_horas'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-6',
    topic_id: TOPIC,
    atom_type: 'exception',
    text: 'El domicilio solo puede verse entradas sin consentimiento del titular ni resolución judicial cuando concurra flagrante delito (art. 18.2 CE); el secreto de las comunicaciones cede ante resolución judicial.',
    legal_basis: 'Art. 18.2 y 18.3 CE',
    cluster_id: 'cluster_t2g_fundamentales',
    tags: ['tema2', 'domicilio', 'flagrante_delito'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-7',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'El art. 24 CE garantiza la tutela judicial efectiva sin indefensión en ningún caso, con presunción de inocencia; la no condena por hechos entonces no delictivos es legalidad penal del art. 25 CE.',
    legal_basis: 'Arts. 24 y 25 CE',
    cluster_id: 'cluster_t2g_fundamentales',
    confusion_pair_id: 'pair_t2g_tutela24_vs_legalidad25',
    tags: ['tema2', 'tutela_judicial', 'legalidad_penal'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t2g-8',
    topic_id: TOPIC,
    atom_type: 'right',
    text: 'Nadie puede ser obligado a afiliarse a un sindicato (art. 28.1 CE); el derecho a la huelga defiende los intereses de los trabajadores con garantías de los servicios esenciales (art. 28.2 CE).',
    legal_basis: 'Art. 28 CE',
    cluster_id: 'cluster_t2g_fundamentales',
    confusion_pair_id: 'pair_t2g_sindicacion_vs_huelga',
    tags: ['tema2', 'sindicacion', 'huelga'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-9',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La ley regula la objeción de conciencia a las obligaciones militares y puede imponer una prestación social sustitutoria del deber de defender a España (art. 30 CE).',
    legal_basis: 'Art. 30.2 CE',
    cluster_id: 'cluster_t2g_ciudadanos',
    confusion_pair_id: 'pair_t2g_seccion1_vs_seccion2',
    tags: ['tema2', 'objecion', 'defensa'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-10',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Los poderes públicos mantendrán un régimen público de Seguridad Social que garantice asistencia y prestaciones sociales suficientes ante situaciones de necesidad, especialmente en caso de desempleo (art. 41 CE, principio rector).',
    legal_basis: 'Art. 41 CE',
    cluster_id: 'cluster_t2g_principios',
    tags: ['tema2', 'seguridad_social', 'principios_rectores'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t2g-11',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'En la redacción vigente desde la Reforma de 15-02-2024, las personas con discapacidad ejercen los derechos del Título I en libertad e igualdad reales y efectivas, con políticas de plena autonomía personal e inclusión social (art. 49 CE, BOE-A-2024-3099).',
    legal_basis: 'Art. 49 CE; BOE-A-2024-3099',
    cluster_id: 'cluster_t2g_principios',
    tags: ['tema2', 'discapacidad', 'reforma_2024'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t2g-12',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La suspensión colectiva exige estado de excepción o de sitio y exceptúa el art. 17.3 solo en excepción; la individual exige ley orgánica, intervención judicial necesaria y control parlamentario adecuado (art. 55 CE).',
    legal_basis: 'Art. 55 CE',
    cluster_id: 'cluster_t2g_garantias',
    confusion_pair_id: 'pair_t2g_suspension_colectiva_vs_individual',
    tags: ['tema2', 'suspension', 'art55'],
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
  // 1 — Estructura del Capítulo II
  {
    stem: 'Un examen pregunta por la ubicación sistemática, dentro del Título I, de los preceptos que van del 14 al 38. ¿Qué ordenación es la correcta?',
    prompt: 'Recuerda que el Capítulo II se abre con la igualdad y se divide en dos secciones con régimen distinto.',
    key: 'A',
    correct: {
      text: 'El 14 abre el Capítulo II; siguen dos secciones, la primera hasta el 29 y la segunda hasta el 38.',
      rule: 'El art. 14 CE abre el Capítulo II del Título I («De los derechos y deberes fundamentales»). Le siguen la Sección 1ª, «De los derechos fundamentales y de las libertades públicas» (arts. 15 a 29), y la Sección 2ª, «De los derechos y deberes de los ciudadanos» (arts. 30 a 38). El Capítulo III (arts. 39 a 52) regula después los principios rectores.',
    },
    distractors: [
      {
        text: 'Una sola sección de derechos fundamentales que se prolonga sin corte alguno hasta el artículo 52 del Capítulo III siguiente.',
        trap: 'conceptual_merger',
        why: 'Fusiona todo el Título I en un solo bloque y borra la distinción entre Sección 1ª, Sección 2ª y Capítulo III, que es justo lo que se examina.',
      },
      {
        text: 'La Sección 1ª de ciudadanos (arts. 30 a 38) precede siempre a la Sección 2ª de derechos fundamentales (arts. 15 a 29) en ese orden.',
        trap: 'rule_exception_swap',
        why: 'Invierte el orden: los derechos fundamentales de los arts. 15 a 29 forman la Sección 1ª y preceden a los derechos y deberes de los ciudadanos de los arts. 30 a 38.',
      },
      {
        text: 'El Capítulo III de principios rectores se intercala entre ambas secciones antes de llegar al artículo 38 del texto.',
        trap: 'factual_misapplication',
        why: 'Los principios rectores ocupan el Capítulo III (arts. 39 a 52), posterior a las dos secciones del Capítulo II, no intercalados entre ellas.',
      },
    ],
    legal: 'Art. 14 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_estructura_base',
    pair: 'pair_t2g_seccion1_vs_seccion2',
    difficulty: 2,
  },
  // 2 — Art. 10, fundamento
  {
    stem: 'El primer precepto del Título I enumera varios elementos y les asigna una función fundacional. ¿Cuál es esa función?',
    prompt: 'Piensa en el fundamento que el art. 10.1 CE atribuye a esos elementos, no en su desarrollo legal posterior.',
    key: 'A',
    correct: {
      text: 'Fundamentar el orden político y la paz social.',
      rule: 'El art. 10.1 CE dispone que la dignidad de la persona, los derechos inviolables que le son inherentes, el libre desarrollo de la personalidad, el respeto a la ley y a los derechos de los demás son el fundamento del orden político y de la paz social. El art. 10.2 CE ordena interpretar las normas sobre derechos fundamentales conforme a la Declaración Universal de Derechos Humanos y a los tratados y acuerdos internacionales ratificados por España.',
    },
    distractors: [
      {
        text: 'Regular mediante ley orgánica el procedimiento completo para ejercer cada uno de esos derechos ante los tribunales de justicia ordinarios.',
        trap: 'wrong_legal_object',
        why: 'El art. 10 no regula procedimientos en amparo: funda el orden político y la paz social y fija el criterio interpretativo del apartado 2.',
      },
      {
        text: 'Repartir las competencias legislativas entre el Estado central y las Comunidades Autónomas en las materias sociales y económicas vigentes.',
        trap: 'wrong_competent_body',
        why: 'El reparto competencial es materia del Título VIII; el art. 10.1 cumple una función fundacional e interpretativa dentro del Título I.',
      },
      {
        text: 'Convertir esos elementos en meros principios programáticos sin aplicación alguna por parte de los poderes públicos del Estado.',
        trap: 'conceptual_merger',
        why: 'No son principios rectores del Capítulo III sin exigibilidad directa: son el fundamento del orden político y de la paz social y criterio de interpretación de los derechos.',
      },
    ],
    legal: 'Art. 10 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_estructura_base',
    difficulty: 2,
  },
  // 3 — Art. 11, nacionalidad de origen
  {
    stem: 'La ley regula cómo se gana y cómo se pierde la condición de ser español. ¿Qué límite impone esa regulación en todo caso?',
    prompt: 'Busca la prohibición absoluta del art. 11.2 CE y distingue la pérdida ordinaria de la privación de origen.',
    key: 'A',
    correct: {
      text: 'Nadie oriundo puede ser privado de su nacionalidad.',
      rule: 'El art. 11.1 CE remite a la ley la adquisición, la conservación y la pérdida de la nacionalidad española, pero el art. 11.2 CE prohíbe en todo caso privar de ella a los españoles de origen. El art. 11.3 CE prevé tratados de doble nacionalidad con países iberoamericanos o de particular vinculación, con naturalización recíproca sin que los naturalizados en ellos pierdan su nacionalidad de origen.',
    },
    distractors: [
      {
        text: 'Solo cabe perderla por decisión administrativa motivada cuando se resida fuera de España durante años seguidos.',
        trap: 'factual_misapplication',
        why: 'La pérdida ordinaria se rige por la ley, pero la privación al español de origen está prohibida sin excepción en el art. 11.2 CE.',
      },
      {
        text: 'La doble nacionalidad puede extenderse por ley a cualquier país del mundo sin necesidad de tratado previo alguno que la respalde.',
        trap: 'overbroad_statement',
        why: 'El art. 11.3 CE la prevé mediante tratados con países iberoamericanos o de particular vinculación, no como extensión legal universal sin tratado.',
      },
      {
        text: 'Quien la pierde de origen la recobra automáticamente al volver a residir en territorio español de forma permanente.',
        trap: 'rule_exception_swap',
        why: 'No hay recuperación automática por el mero regreso: la prohibición es que nadie de origen sea privado de ella, y su régimen se fija por la ley y los tratados.',
      },
    ],
    legal: 'Art. 11 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_estructura_base',
    difficulty: 2,
  },
  // 4 — Art. 13, extranjeros y art. 23
  {
    stem: 'Una persona extranjera residente reclama ejercer el derecho de participación política del artículo 23 CE. ¿Qué regla general rige su titularidad?',
    prompt: 'Distingue la regla general de titularidad de la excepción municipal ligada a la reciprocidad.',
    key: 'A',
    correct: {
      text: 'Corresponde solo a españoles, con excepción municipal por reciprocidad.',
      rule: 'El art. 13.1 CE reconoce a los extranjeros las libertades públicas del Título I en los términos que fijen los tratados y la ley. El art. 13.2 CE reserva solo a los españoles la titularidad de los derechos del art. 23, con la única salvedad de que por tratado o por ley, atendiendo a criterios de reciprocidad, pueda reconocerse el sufragio activo y pasivo en las elecciones municipales. El art. 13.4 CE remite a la ley el derecho de asilo de otras personas y apátridas.',
    },
    distractors: [
      {
        text: 'Lo ostenta en igualdad plena cualquier residente extranjero, con independencia de tratado o ley alguna que resulte aplicable al caso.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 13.2 CE hace exactamente lo contrario como regla general: solo los españoles son titulares del art. 23, salvo la excepción municipal recíproca.',
      },
      {
        text: 'Lo ostenta únicamente quien tenga la nacionalidad española de origen, quedando excluidos también los españoles naturalizados siempre.',
        trap: 'hyper_narrow_statement',
        why: 'La reserva es a favor de «los españoles», sin limitarla al origen; el naturalizado español es titular del art. 23 como cualquier español.',
      },
      {
        text: 'Lo regula íntegramente cada Estatuto de Autonomía para su propio ámbito territorial de representación pública y electoral general.',
        trap: 'wrong_competent_body',
        why: 'La titularidad y su excepción se fijan en la Constitución y por tratado o ley estatal atendiendo a la reciprocidad, no Estatuto a Estatuto.',
      },
    ],
    legal: 'Art. 13 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_estructura_base',
    difficulty: 3,
  },
  // 5 — Art. 14, igualdad
  {
    stem: 'La Constitución abre su Capítulo II con una garantía frente a tratos desiguales fundados en ciertas condiciones personales o sociales. ¿Qué proclama ese precepto?',
    prompt: 'Recuerda la cláusula abierta final del art. 14 CE: la lista de motivos no se cierra en los ejemplos citados.',
    key: 'A',
    correct: {
      text: 'Igualdad ante la ley sin discriminación por tales condiciones.',
      rule: 'El art. 14 CE proclama que los españoles son iguales ante la ley, sin que pueda prevalecer discriminación alguna por razón de nacimiento, raza, sexo, religión, opinión o cualquier otra condición o circunstancia personal o social. Es, además, uno de los preceptos con tutela reforzada del art. 53.2 CE.',
    },
    distractors: [
      {
        text: 'Igualdad únicamente entre españoles de origen, quedando fuera de esa proclamación cualquier persona extranjera residente en España.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto proclama la igualdad ante la ley con la cláusula de no discriminación enunciada; recortarla al origen no responde a su tenor ni a su función en el art. 53.2 CE.',
      },
      {
        text: 'Una prohibición limitada en exclusiva al nacimiento, la raza y el sexo, sin cláusula abierta a otras condiciones personales o sociales.',
        trap: 'exception_ignored',
        why: 'Omite la cláusula abierta final («o cualquier otra condición o circunstancia personal o social») y otros motivos citados, como religión u opinión.',
      },
      {
        text: 'Una exigencia de trato material idéntico en toda norma sin excepción de diferenciación objetiva y razonable alguna posible.',
        trap: 'overbroad_statement',
        why: 'El art. 14 prohíbe la discriminación por las condiciones enunciadas; convertirlo en identidad absoluta de trato en toda norma excede su tenor literal.',
      },
    ],
    legal: 'Art. 14 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_estructura_base',
    difficulty: 1,
  },
  // 6 — Art. 15, vida e integridad
  {
    stem: 'Un precepto de la Sección 1ª protege la vida y proscribe ciertos tratos y una pena concreta, con una única salvedad en tiempo bélico. ¿Cuál es la regla?',
    prompt: 'La salvedad bélica es la única excepción a la abolición que contiene el art. 15 CE.',
    key: 'A',
    correct: {
      text: 'Prohibición de tortura y abolición de la pena capital, salvo en guerra.',
      rule: 'El art. 15 CE reconoce el derecho a la vida y a la integridad física y moral, prohíbe la tortura y los tratos inhumanos o degradantes y declara abolida la pena de muerte, salvo lo que puedan disponer las leyes penales militares para tiempos de guerra.',
    },
    distractors: [
      {
        text: 'Abolición absoluta de esa pena incluso para los delitos militares cometidos en tiempo de guerra declarada.',
        trap: 'absolute_relative_confusion',
        why: 'Borra la única salvedad del art. 15 CE: las leyes penales militares en tiempo de guerra pueden disponer lo contrario a la abolición general.',
      },
      {
        text: 'Prohibición de tortura plena, pero con la pena capital vigente con carácter general para los delitos más graves.',
        trap: 'rule_exception_swap',
        why: 'Invierte la regla: la pena de muerte está abolida con carácter general y solo subsiste la salvedad militar en tiempo de guerra.',
      },
      {
        text: 'Solo proscribe los tratos degradantes cuando los impone un funcionario en sede judicial y no en dependencias policiales.',
        trap: 'hyper_narrow_statement',
        why: 'La prohibición de tortura y tratos inhumanos o degradantes del art. 15 CE no se limita a sede judicial ni a un determinado escenario.',
      },
    ],
    legal: 'Art. 15 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 1,
  },
  // 7 — Art. 17, detención (TEST 2.1 P2)
  {
    stem: 'Tras una detención preventiva practicada conforme a la ley, el examen se centra en su duración máxima previa. ¿Qué límite rige ese periodo?',
    prompt: 'Cuenta desde la detención y piensa en la alternativa de libertad o entrega a la autoridad judicial.',
    key: 'A',
    correct: {
      text: 'Setenta y dos horas como máximo previo.',
      rule: 'El art. 17.2 CE dispone que la detención preventiva no podrá durar más del tiempo estrictamente necesario para la averiguación de los hechos y, en todo caso, en el plazo máximo de 72 horas, el detenido deberá ser puesto en libertad o a disposición judicial. El art. 17.3 CE exige información inmediata y comprensible de los derechos y de las razones de la detención, sin obligación de declarar, con asistencia de abogado al detenido; el 17.4 CE regula el procedimiento de habeas corpus.',
    },
    distractors: [
      {
        text: 'Cuarenta y ocho horas, prorrogables por la autoridad judicial hasta completar cuatro días de detención preventiva.',
        trap: 'numeric_substitution',
        why: 'Sustituye el máximo constitucional de 72 horas por una cifra ajena al art. 17.2 CE y le añade una prórroga judicial que el precepto no prevé.',
      },
      {
        text: 'Cinco días naturales desde el ingreso en dependencias policiales, sin obligación de entrega judicial en ese plazo.',
        trap: 'temporal_confusion',
        why: 'Confunde el máximo de 72 horas con un plazo de cinco días y omite la alternativa disyuntiva: libertad o disposición judicial.',
      },
      {
        text: 'Sin límite temporal expreso en la Constitución, quedando su duración al criterio libre de cada comisaría actuante.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta al situar la detención en sede policial, pero el art. 17.2 CE fija un máximo expreso de 72 horas que no queda al criterio de la comisaría.',
      },
    ],
    legal: 'Art. 17 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 8 — Art. 18, domicilio (TEST 2.1 P3)
  {
    stem: 'Sin permiso del morador ni mandamiento judicial, unos agentes pretenden entrar en una vivienda alegando que un delito se está cometiendo en ese momento en su interior. ¿Qué habilita esa circunstancia?',
    prompt: 'Es la tercera vía de entrada del art. 18.2 CE, junto al consentimiento y a la resolución judicial.',
    key: 'A',
    correct: {
      text: 'Entrar por cometerse un delito en curso.',
      rule: 'El art. 18.2 CE declara el domicilio inviolable y dispone que ninguna entrada o registro podrá hacerse en él sin consentimiento del titular o resolución judicial, salvo en caso de flagrante delito. El art. 18.3 CE garantiza el secreto de las comunicaciones salvo resolución judicial, y el 18.4 CE ordena que la ley limite el uso de la informática para garantizar el honor y la intimidad.',
    },
    distractors: [
      {
        text: 'Únicamente vale el permiso expreso del morador, aunque el delito se cometa en ese preciso instante dentro de la vivienda.',
        trap: 'exception_ignored',
        why: 'Ignora la tercera vía del art. 18.2 CE: el consentimiento y la resolución judicial no son las únicas entradas posibles cuando hay flagrante delito.',
      },
      {
        text: 'Ninguna entrada es posible ni siquiera con resolución judicial cuando el delito ocurra fuera de la presencia policial.',
        trap: 'overbroad_statement',
        why: 'Excluye también la vía judicial que el propio art. 18.2 CE admite y confunde los supuestos de entrada lícita en el domicilio.',
      },
      {
        text: 'Basta el acuerdo de la junta de vecinos del inmueble o la autorización verbal del propietario ausente en ese momento.',
        trap: 'factual_misapplication',
        why: 'Ni la junta de vecinos ni el propietario ausente suplen el consentimiento del titular, la resolución judicial o la flagrancia que exige el art. 18.2 CE.',
      },
    ],
    legal: 'Art. 18 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 9 — Art. 20, expresión
  {
    stem: 'Un diario narra un hecho de interés público y una autoridad intenta impedir toda difusión antes de publicarse. ¿Qué garantía constitucional frena esa actuación?',
    prompt: 'Piensa en la prohibición que el art. 20.2 CE impone sobre el control previo de los contenidos.',
    key: 'A',
    correct: {
      text: 'Prohibe la censura previa de esas difusiones.',
      rule: 'El art. 20.1 CE reconoce expresar y difundir libremente los pensamientos, ideas y opiniones, la producción literaria, artística, científica y técnica y la libertad de cátedra, así como comunicar o recibir información veraz. El art. 20.2 CE añade que el ejercicio de estos derechos no puede restringirse mediante ningún tipo de censura previa, y el 20.5 CE exige resolución judicial para acordar el secuestro de publicaciones, grabaciones y otros medios de información.',
    },
    distractors: [
      {
        text: 'Permite secuestrar publicaciones por acuerdo administrativo urgente siempre que se notifique después a la autoridad judicial.',
        trap: 'wrong_competent_body',
        why: 'El secuestro solo procede por resolución judicial (art. 20.5 CE); un acuerdo administrativo urgente no lo sustituye.',
      },
      {
        text: 'Solo protege la creación artística y científica, quedando fuera la comunicación de información veraz al público general.',
        trap: 'hyper_narrow_statement',
        why: 'Recorta el art. 20.1 CE: protege también expresar y difundir pensamientos e información veraz, no solo la creación artística o científica.',
      },
      {
        text: 'Reconoce la expresión sin límite alguno frente al honor, la intimidad o la protección de la juventud y la infancia.',
        trap: 'absolute_relative_confusion',
        why: 'El propio art. 20.4 CE fija límites en el respeto a los derechos del Título I, en los preceptos de las leyes que los desarrollen y, en especial, en el honor, la intimidad, la propia imagen y la protección de la juventud y la infancia.',
      },
    ],
    legal: 'Art. 20 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 10 — Art. 21, reunión
  {
    stem: 'Un grupo convoca una marcha pacífica en una vía urbana de tránsito y avisa previamente a la autoridad. ¿Qué régimen se aplica a esa convocatoria?',
    prompt: 'Distingue la autorización que no se exige de la comunicación previa que el art. 21.2 CE sí contempla.',
    key: 'A',
    correct: {
      text: 'Cabe sin autorización; basta comunicación previa en esa vía.',
      rule: 'El art. 21.1 CE reconoce el derecho de reunión pacífica y sin armas, cuyo ejercicio no necesitará autorización previa. El art. 21.2 CE exige comunicación previa a la autoridad en los lugares de tránsito público y para las manifestaciones, y solo permite prohibirlas cuando existan razones fundadas de alteración del orden público, con peligro para personas o bienes.',
    },
    distractors: [
      {
        text: 'Exige autorización administrativa previa favorable, sin la cual la marcha no puede celebrarse en ningún caso en la vía pública.',
        trap: 'rule_exception_swap',
        why: 'Invierte el art. 21 CE: no se necesita autorización previa; en lugares de tránsito público basta la comunicación previa y solo cabe prohibir por razones fundadas.',
      },
      {
        text: 'Solo puede celebrarse en locales cerrados o en espacios privados, quedando excluida toda concentración en vías de tránsito público.',
        trap: 'hyper_narrow_statement',
        why: 'La vía de tránsito público no está excluida: es precisamente el supuesto en el que el art. 21.2 CE exige comunicación previa, no prohibición absoluta.',
      },
      {
        text: 'Puede prohibirse por cualquier incomodidad vecinal o molestia menor que la convocatoria cause a los residentes del entorno.',
        trap: 'factual_misapplication',
        why: 'La prohibición exige razones fundadas de alteración del orden público con peligro para personas o bienes, no una mera incomodidad vecinal.',
      },
    ],
    legal: 'Art. 21 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 11 — Art. 22, asociación
  {
    stem: 'Una colectividad se constituye con fines tipificados penalmente y sus promotores pretenden inscribirla con efectos constitutivos plenos. ¿Qué consecuencias prevé la Constitución?',
    prompt: 'Piensa en tres cosas distintas del art. 22 CE: la ilicitud por el fin, el efecto del registro y quién puede disolver.',
    key: 'A',
    correct: {
      text: 'Es ilegal; su registro solo vale con fines publicitarios.',
      rule: 'El art. 22.1 CE reconoce el derecho de asociación. El art. 22.2 CE declara ilegales las asociaciones que persigan fines o utilicen medios tipificados como delito, el art. 22.3 CE limita el registro a los solos efectos de publicidad y el art. 22.4 CE exige resolución judicial motivada para la disolución o la suspensión de actividades. El art. 22.5 CE prohíbe las asociaciones secretas y paramilitares.',
    },
    distractors: [
      {
        text: 'Es ilícita, pero puede disolverse por acuerdo gubernativo urgente sin intervención judicial alguna de ningún tipo en el procedimiento.',
        trap: 'wrong_competent_body',
        why: 'La disolución y la suspensión de actividades solo proceden por resolución judicial motivada (art. 22.4 CE), no por acuerdo gubernativo.',
      },
      {
        text: 'Quedan permitidas también las asociaciones con estructura secreta o militarizada en todo el territorio nacional sin limitación.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 22.5 CE prohíbe expresamente las asociaciones secretas y las paramilitares, justo las que esta opción declara permitidas.',
      },
      {
        text: 'El registro administrativo es constitutivo del derecho y, sin él, la asociación carece de toda capacidad jurídica posible en España.',
        trap: 'wrong_legal_object',
        why: 'Invierte el art. 22.3 CE: el registro se establece solo a efectos de publicidad, no como elemento constitutivo de la capacidad asociativa.',
      },
    ],
    legal: 'Art. 22 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 12 — Art. 24, tutela judicial efectiva (TEST 2.1 P4 reescrito en positivo)
  {
    stem: 'En un proceso, una parte reclama conocer la acusación y utilizar medios de prueba que estima pertinentes, quejándose además de demoras anómalas en su tramitación. ¿Qué garantía ampara ese conjunto de facultades?',
    prompt: 'Es el catálogo del art. 24 CE: no lo confundas con la legalidad penal del art. 25 CE.',
    key: 'A',
    correct: {
      text: 'Tutela judicial efectiva sin indefensión en ningún caso.',
      rule: 'El art. 24.1 CE reconoce el derecho de todas las personas a obtener la tutela efectiva de jueces y tribunales en el ejercicio de sus derechos e intereses legítimos, sin que en ningún caso pueda producirse indefensión. El art. 24.2 CE añade, entre otras garantías, el juez ordinario predeterminado por la ley, la defensa y asistencia de letrado, la información de la acusación, un proceso público sin dilaciones indebidas, el uso de los medios de prueba pertinentes para la defensa, no declarar contra sí mismos, no confesarse culpables y la presunción de inocencia.',
    },
    distractors: [
      {
        text: 'La legalidad penal que impide condenar por hechos que en su momento no constituyeran delito, falta o infracción administrativa alguna.',
        trap: 'conceptual_merger',
        why: 'Esa regla es del art. 25 CE, no del 24: el supuesto describe facultades procesales de defensa, prueba pertinente y proceso sin dilaciones indebidas.',
      },
      {
        text: 'La reeducación y reinserción social como finalidad exclusiva de toda pena privativa de libertad impuesta por sentencia firme.',
        trap: 'wrong_legal_object',
        why: 'La orientación reeducadora y reinseridora de las penas es la regla del art. 25.2 CE; aquí se reclaman garantías procesales propias del art. 24 CE.',
      },
      {
        text: 'Una tutela reservada solo a españoles de origen, quedando excluidos de ella los demás justiciables en territorio español por completo.',
        trap: 'hyper_narrow_statement',
        why: 'El art. 24 CE reconoce la tutela a todas las personas sin indefensión en ningún caso; no la reserva a los españoles de origen.',
      },
    ],
    legal: 'Art. 24 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    pair: 'pair_t2g_tutela24_vs_legalidad25',
    difficulty: 3,
  },
  // 13 — Art. 25, penados (TEST 2.1 P5)
  {
    stem: 'Quien cumple una pena de prisión alega que, pese a ella, conserva un haz de derechos y reclama además contraer una relación perfectamente retribuida con cobertura social. ¿Qué reconoce el precepto aplicable?',
    prompt: 'Fíjate en la cláusula de conservación y en los dos derechos concretos que el art. 25.2 CE nombra para el penado.',
    key: 'A',
    correct: {
      text: 'Conserva sus derechos salvo límites legales y cobra por trabajar.',
      rule: 'El art. 25.2 CE dispone que el condenado a pena de prisión que esté cumpliendo gozará de los derechos fundamentales del Capítulo, a excepción de los limitados por el contenido del fallo condenatorio, el sentido de la pena y la ley penitenciaria, y tendrá derecho al trabajo remunerado y a los beneficios correspondientes de la Seguridad Social, así como al acceso a la cultura y al desarrollo integral de su personalidad. El art. 25.3 CE prohíbe a la Administración civil imponer sanciones con privación de libertad.',
    },
    distractors: [
      {
        text: 'Pierde la totalidad de los derechos del Capítulo II mientras dure la condena, salvo petición individual expresa ante el consejo de dirección.',
        trap: 'overbroad_statement',
        why: 'El art. 25.2 CE mantiene los derechos fundamentales del Capítulo salvo los limitados por el fallo, la pena y la ley penitenciaria, no una pérdida total.',
      },
      {
        text: 'Solo conserva derechos si la sentencia se los reconoce expresamente en el fallo condenatorio dictado contra él en cada caso concreto.',
        trap: 'factual_misapplication',
        why: 'La conservación es la regla general del art. 25.2 CE, con límites tasados en el fallo, la pena y la ley penitenciaria; no depende de un reconocimiento expreso caso a caso.',
      },
      {
        text: 'Puede ser sancionado en vía administrativa civil con privación de libertad por infracciones disciplinarias graves cometidas en prisión.',
        trap: 'wrong_competent_body',
        why: 'El art. 25.3 CE lo prohíbe expresamente: la Administración civil no podrá imponer sanciones que, directa o subsidiariamente, impliquen privación de libertad.',
      },
    ],
    legal: 'Art. 25 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    pair: 'pair_t2g_tutela24_vs_legalidad25',
    difficulty: 3,
  },
  // 14 — Art. 27, educación
  {
    stem: 'Una familia impugna el cobro por la escolarización básica de su hijo y otra iniciativa pretende abrir un centro docente. ¿Qué reglas constitucionales gobiernan ambos supuestos?',
    prompt: 'Hay dos garantías distintas en el art. 27 CE: la gratuidad de la básica y la libertad para crear centros.',
    key: 'A',
    correct: {
      text: 'La básica es obligatoria y gratuita, con libertad para crear centros.',
      rule: 'El art. 27.1 CE reconoce el derecho a la educación y la libertad de enseñanza. El art. 27.4 CE declara la enseñanza básica obligatoria y gratuita, el art. 27.6 CE reconoce la libertad de las personas físicas y jurídicas para la creación de centros docentes, dentro del respeto a los principios constitucionales, y el art. 27.10 CE reconoce la autonomía de las universidades en los términos que la ley establezca.',
    },
    distractors: [
      {
        text: 'La enseñanza básica resulta gratuita solo en los centros públicos, pudiendo cobrar por ella cualquier centro privado concertado o no.',
        trap: 'partial_rule_accuracy',
        why: 'El art. 27.4 CE declara obligatoria y gratuita la enseñanza básica sin limitar la gratuidad a la titularidad pública del centro.',
      },
      {
        text: 'La libertad de enseñanza excluye todo principio constitucional en los centros privados creados al amparo de esa libertad.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 27.6 CE reconoce la creación de centros dentro del respeto a los principios constitucionales, no al margen de ellos.',
      },
      {
        text: 'La autonomía universitaria queda fijada por la Constitución con todo su detalle, sin que la ley pueda configurarla en modo alguno.',
        trap: 'factual_misapplication',
        why: 'El art. 27.10 CE reconoce la autonomía universitaria en los términos que la ley establezca: es la ley la que la configura.',
      },
    ],
    legal: 'Art. 27 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    difficulty: 2,
  },
  // 15 — Art. 28.1, sindicación (TEST 2.1 P6, primer ítem separado)
  {
    stem: 'Una empresa presiona a un trabajador para que se afilie a una organización sindical concreta so pena de perder el puesto. ¿Qué proscribe el artículo 28.1 CE?',
    prompt: 'La garantía del 28.1 CE es de no obligación: separa este apartado del derecho a la huelga del 28.2.',
    key: 'A',
    correct: {
      text: 'Nadie puede ser obligado a afiliarse a un sindicato.',
      rule: 'El art. 28.1 CE reconoce el derecho a la sindicación libre y añade que nadie podrá ser obligado a afiliarse a un sindicato. El mismo precepto permite a la ley limitar o exceptuar el ejercicio de este derecho en las Fuerzas o Institutos armados y demás cuerpos sometidos a disciplina militar, y establecer las peculiaridades de su ejercicio para los funcionarios públicos.',
    },
    distractors: [
      {
        text: 'La afiliación sindical está prohibida a los funcionarios públicos por completo, sin posibilidad de peculiaridad legal alguna en su ejercicio.',
        trap: 'hyper_narrow_statement',
        why: 'El art. 28.1 CE no prohíbe la sindicación funcionarial: permite a la ley establecer solo las peculiaridades de su ejercicio para los funcionarios.',
      },
      {
        text: 'Solo pueden sindicarse los trabajadores por cuenta ajena, quedando excluidos por completo los trabajadores autónomos del derecho.',
        trap: 'overbroad_statement',
        why: 'Recorta el titular del art. 28.1 CE, que reconoce la sindicación libre sin esa exclusión general de los trabajadores autónomos.',
      },
      {
        text: 'El propio sindicato puede obligar a afiliarse a quienes ejerzan una determinada profesión en el ámbito de su representación.',
        trap: 'rule_exception_swap',
        why: 'Invierte la prohibición: nadie podrá ser obligado a afiliarse, tampoco por el sindicato ni por la empresa como en el supuesto planteado.',
      },
    ],
    legal: 'Art. 28.1 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    pair: 'pair_t2g_sindicacion_vs_huelga',
    difficulty: 2,
  },
  // 16 — Art. 28.2, huelga (TEST 2.1 P6, segundo ítem separado)
  {
    stem: 'Los representantes de los trabajadores anuncian un paro para defender intereses laborales y debe asegurarse un funcionamiento mínimo en prestaciones vitales para la comunidad. ¿Qué reconocimiento y qué cautela prevé la norma?',
    prompt: 'El reconocimiento es del art. 28.2 CE y la cautela se refiere al funcionamiento de lo esencial para la comunidad.',
    key: 'A',
    correct: {
      text: 'El derecho a la huelga, con garantías para servicios esenciales.',
      rule: 'El art. 28.2 CE reconoce el derecho a la huelga de los trabajadores para la defensa de sus intereses y dispone que la ley que regule su ejercicio establecerá las garantías precisas para asegurar el mantenimiento de los servicios esenciales de la comunidad.',
    },
    distractors: [
      {
        text: 'El paro queda reconocido sin que la ley pueda fijar garantía alguna de funcionamiento en servicios esenciales de la comunidad.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 28.2 CE ordena precisamente que la ley establezca las garantías precisas para mantener los servicios esenciales de la comunidad.',
      },
      {
        text: 'Solo cabe huelga en la función pública, quedando el derecho circunscrito a funcionarios y excluidos los demás trabajadores del ámbito laboral.',
        trap: 'hyper_narrow_statement',
        why: 'El titular del art. 28.2 CE son los trabajadores para la defensa de sus intereses, sin limitar el derecho a la función pública.',
      },
      {
        text: 'La huelga queda absorbida por la negociación colectiva y desaparece como derecho autónomo de los trabajadores en conflicto.',
        trap: 'conceptual_merger',
        why: 'La negociación colectiva es el derecho del art. 37.1 CE; la huelga del art. 28.2 CE es un derecho distinto y autónomo, no absorbido por aquella.',
      },
    ],
    legal: 'Art. 28.2 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_fundamentales',
    pair: 'pair_t2g_sindicacion_vs_huelga',
    difficulty: 2,
  },
  // 17 — Art. 30, objeción de conciencia (TEST 2.1 P7 en contexto Sección 2ª)
  {
    stem: 'Al ser llamado para cumplir obligaciones de carácter militar, un ciudadano alega su conciencia y pregunta qué cauce puede imponerle la ley en su lugar. ¿Qué prevé ese precepto?',
    prompt: 'Es un deber de la Sección 2ª con doble respuesta legal: exención regulada y posible cauce sustitutorio.',
    key: 'A',
    correct: {
      text: 'Objeción regulada por ley, con posible prestación sustitutoria.',
      rule: 'El art. 30.1 CE sitúa en la Sección 2ª el derecho y el deber de defender a España. El art. 30.2 CE permite a la ley fijar las obligaciones militares, regular la objeción de conciencia y las demás causas de exención, pudiendo imponer, en su caso, una prestación social sustitutoria. El art. 30.3 CE prevé el servicio civil para fines de interés general y el 30.4 CE remite a la ley los deberes en casos de grave riesgo, catástrofe o calamidad pública.',
    },
    distractors: [
      {
        text: 'Puede eximirse por completo sin obligación sustitutoria alguna cuando alegue conciencia ante la administración militar competente en cada caso.',
        trap: 'absolute_relative_confusion',
        why: 'La objeción se regula por ley con las exenciones que procedan, pudiendo imponerse una prestación social sustitutoria: no es una exención completa y automática.',
      },
      {
        text: 'La objeción la declara cada Comunidad Autónoma para sus residentes, sin intervención de ley estatal alguna en materia de defensa nacional.',
        trap: 'wrong_competent_body',
        why: 'El art. 30.2 CE remite la regulación a «la ley» en el marco del deber constitucional de defender a España, no a una declaración autonómica por residencia.',
      },
      {
        text: 'Solo cabe un servicio civil voluntario sin obligación legal, a elegir libremente por el interesado entre varias alternativas posibles.',
        trap: 'factual_misapplication',
        why: 'El servicio civil del art. 30.3 CE se impone por ley para fines de interés general con la misma duración que el servicio militar, no como opción libre y voluntaria.',
      },
    ],
    legal: 'Art. 30 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_ciudadanos',
    pair: 'pair_t2g_seccion1_vs_seccion2',
    difficulty: 2,
  },
  // 18 — Art. 31, tributación
  {
    stem: 'Un tributo nuevo, aunque persiga fines sociales, absorbe la práctica totalidad de la renta del contribuyente. ¿Qué límite impone el artículo 31.1 CE?',
    prompt: 'Piensa en la capacidad económica como medida y en la veda que el propio art. 31.1 CE pronuncia al final.',
    key: 'A',
    correct: {
      text: 'Sistema justo y progresivo según capacidad, jamás confiscatorio.',
      rule: 'El art. 31.1 CE ordena que todos contribuirán al sostenimiento de los gastos públicos de acuerdo con su capacidad económica mediante un sistema tributario justo inspirado en los principios de igualdad y progresividad que, en ningún caso, tendrá alcance confiscatorio. El art. 31.2 CE exige asignación equitativa del gasto público con criterios de eficiencia y economía, y el 31.3 CE solo admite prestaciones personales o patrimoniales por ley.',
    },
    distractors: [
      {
        text: 'Todo tributo exige por Constitución unanimidad parlamentaria y ratificación posterior de cada contribuyente afectado por su cuota.',
        trap: 'hyper_narrow_statement',
        why: 'La Constitución no exige unanimidad ni ratificación individual: impone capacidad económica, justicia, igualdad, progresividad y la veda confiscatoria del art. 31.1 CE.',
      },
      {
        text: 'La capacidad económica solo opera como criterio orientativo sin eficacia alguna frente a un tributo de alcance confiscatorio efectivo.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta al citar la capacidad económica, pero el art. 31.1 CE le añade la veda expresa de confiscatoriedad, que la opción deja sin efecto.',
      },
      {
        text: 'Las prestaciones personales pueden imponerse por reglamento gubernamental urgente sin necesidad de ley habilitante alguna en vigor.',
        trap: 'factual_misapplication',
        why: 'El art. 31.3 CE dispone que tales prestaciones solo podrán establecerse por ley: un reglamento urgente no las sustituye.',
      },
    ],
    legal: 'Art. 31 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_ciudadanos',
    difficulty: 2,
  },
  // 19 — Art. 33, propiedad e indemnización (contenido; la reforma ya está en Tema 1)
  {
    stem: 'Una Administración necesita ocupar un inmueble concreto para realizar una obra colectiva y acude al cauce previsto frente a su titular. ¿Qué exige esa vía?',
    prompt: 'Son tres exigencias acumulativas del art. 33.3 CE, no el procedimiento de reforma constitucional de ese precepto.',
    key: 'A',
    correct: {
      text: 'Causa colectiva, indemnización debida y conformidad legal.',
      rule: 'El art. 33 CE reconoce el derecho a la propiedad privada y a la herencia, cuyo contenido delimita la ley según su función social. El art. 33.3 CE solo admite la privación por causa justificada de utilidad pública o interés social, mediante la correspondiente indemnización y de conformidad con lo dispuesto por las leyes, y prohíbe la confiscación de bienes y derechos.',
    },
    distractors: [
      {
        text: 'Basta la confiscación sin compensación alguna cuando la Administración justifique la necesidad urgente de ocupar el inmueble concreto.',
        trap: 'overbroad_statement',
        why: 'El art. 33.3 CE exige la correspondiente indemnización y prohíbe la confiscación de bienes y derechos en todo caso.',
      },
      {
        text: 'Solo cabe la privación si el titular consiente expresamente la ocupación, quedando excluida cualquier vía expropiatoria sin ese consentimiento.',
        trap: 'hyper_narrow_statement',
        why: 'La vía expropiatoria no depende del consentimiento del titular: exige causa de utilidad pública o interés social, indemnización y conformidad con las leyes.',
      },
      {
        text: 'Basta un acuerdo plenario municipal motivado en la urgencia, sin necesidad de ley que discipline la privación en modo alguno.',
        trap: 'factual_misapplication',
        why: 'La privación debe producirse de conformidad con lo dispuesto por las leyes (art. 33.3 CE); un acuerdo plenario aislado no las sustituye.',
      },
    ],
    legal: 'Art. 33 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_ciudadanos',
    difficulty: 2,
  },
  // 20 — Art. 37, negociación colectiva
  {
    stem: 'Firmado un acuerdo entre representantes de trabajadores y empresarios, una parte sostiene que solo obliga moralmente. ¿Qué fuerza le reconoce la Constitución?',
    prompt: 'Busca en el art. 37.1 CE la fuerza que acompaña a la garantía de negociar, distinta del derecho de huelga del 28.2.',
    key: 'A',
    correct: {
      text: 'Fuerza vinculante legal de los convenios colectivos.',
      rule: 'El art. 37.1 CE dispone que la ley garantizará el derecho a la negociación colectiva laboral entre los representantes de los trabajadores y empresarios, así como la fuerza vinculante de los convenios. El art. 37.2 CE reconoce el derecho a adoptar medidas de conflicto colectivo, cuya ley establecerá las garantías precisas para el mantenimiento de los servicios esenciales de la comunidad.',
    },
    distractors: [
      {
        text: 'Carecen de fuerza hasta su homologación ministerial previa, sin la cual el acuerdo firmado entre las partes no obliga a nadie.',
        trap: 'wrong_competent_body',
        why: 'La Constitución garantiza directamente la fuerza vinculante de los convenios (art. 37.1 CE), sin subordinarla a una homologación ministerial previa.',
      },
      {
        text: 'La negociación solo cabe entre poderes públicos, quedando excluida la que celebren representantes de trabajadores y empresarios.',
        trap: 'hyper_narrow_statement',
        why: 'Invierte los sujetos del art. 37.1 CE: la negociación garantizada es precisamente la laboral entre representantes de trabajadores y empresarios.',
      },
      {
        text: 'Las medidas de conflicto colectivo no admiten garantía alguna de servicios esenciales en el texto constitucional vigente actualmente.',
        trap: 'rule_exception_swap',
        why: 'El art. 37.2 CE sí prevé que la ley establezca las garantías precisas para el mantenimiento de los servicios esenciales de la comunidad.',
      },
    ],
    legal: 'Art. 37 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_ciudadanos',
    difficulty: 2,
  },
  // 21 — Art. 41, Seguridad Social (TEST 2.1 P10)
  {
    stem: 'Una persona desempleada reclama cobertura pública suficiente ante su situación de necesidad. ¿Qué cometido asigna el artículo 41 CE a los poderes públicos?',
    prompt: 'Es un principio rector del Capítulo III: régimen público como regla y asistencia complementaria como libertad.',
    key: 'A',
    correct: {
      text: 'Régimen público de asistencia suficiente ante necesidades.',
      rule: 'El art. 41 CE ordena a los poderes públicos mantener un régimen público de Seguridad Social para todos los ciudadanos, que garantice la asistencia y prestaciones sociales suficientes ante situaciones de necesidad, especialmente en caso de desempleo, y añade que la asistencia y prestaciones complementarias serán libres, quedando reguladas por ley.',
    },
    distractors: [
      {
        text: 'Solo una asistencia privada complementaria de carácter libre, sin régimen público alguno que mantener para todos los ciudadanos.',
        trap: 'rule_exception_swap',
        why: 'Invierte el art. 41 CE: el régimen público es la regla y lo complementario y libre es la asistencia adicional, nunca su sustituto único.',
      },
      {
        text: 'Prestaciones suficientes únicamente para asalariados en activo, quedando fuera del régimen público los demás ciudadanos en necesidad.',
        trap: 'hyper_narrow_statement',
        why: 'Recorta el art. 41 CE, que ordena mantener el régimen público para todos los ciudadanos ante situaciones de necesidad, especialmente en desempleo.',
      },
      {
        text: 'Una garantía exigible directamente sin ley de desarrollo, como si fuera un derecho fundamental de la Sección 1ª del Capítulo II.',
        trap: 'conceptual_merger',
        why: 'El art. 41 CE es un principio rector del Capítulo III: conforme al art. 53.3 CE solo puede alegarse ante la Jurisdicción ordinaria según las leyes que lo desarrollen.',
      },
    ],
    legal: 'Art. 41 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_principios',
    difficulty: 2,
  },
  // 22 — Art. 49, discapacidad en redacción vigente (TEST 2.1 P8 corregido)
  {
    stem: 'Tras la revisión constitucional de 2024, un texto autonómico describe apoyos para que estas personas vivan con independencia. ¿Qué fórmula vigente describe su protección?',
    prompt: 'Aplica el texto consolidado posterior a la Reforma de 15-02-2024, no la redacción que conservaba el deck del tema.',
    key: 'A',
    correct: {
      text: 'Libertad e igualdad efectivas, con autonomía e inclusión plenas.',
      rule: 'El art. 49 CE, en la redacción de la Reforma de 15-02-2024 (BOE-A-2024-3099), dispone que las personas con discapacidad ejercen los derechos del Título I en condiciones de libertad e igualdad reales y efectivas, que las normas garantizarán la protección especial necesaria para su disfrute y que los poderes públicos promoverán políticas de plena autonomía personal e inclusión social en entornos universalmente accesibles, fomentando la participación de sus organizaciones representativas.',
    },
    distractors: [
      {
        text: 'La protección y promoción por los poderes públicos de los disminuidos físicos, sensoriales y psíquicos necesitados de tratamiento especial.',
        trap: 'familiar_wording_trap',
        why: 'Reproduce la redacción derogada del art. 49 CE anterior a la Reforma de 15-02-2024 (BOE-A-2024-3099), que el propio TEST 2.1 conservaba por error.',
      },
      {
        text: 'Una asistencia benéfica sin derechos exigibles, limitada a la caridad pública y a la atención familiar de cada persona afectada.',
        trap: 'hyper_narrow_statement',
        why: 'La redacción vigente habla de ejercicio de derechos del Título I en libertad e igualdad reales y efectivas, no de mera asistencia benéfica.',
      },
      {
        text: 'Un ejercicio de derechos en condiciones inferiores y segregadas, compensado solo con prestaciones asistenciales de carácter discrecional.',
        trap: 'factual_misapplication',
        why: 'Contradice el art. 49 CE vigente: libertad e igualdad reales y efectivas, plena autonomía personal e inclusión social en entornos universalmente accesibles.',
      },
    ],
    legal: 'Art. 49 CE · BOE-A-1978-31229; BOE-A-2024-3099',
    cluster: 'cluster_t2g_principios',
    difficulty: 3,
  },
  // 23 — Art. 50, tercera edad (TEST 2.1 P9)
  {
    stem: 'Una asociación de mayores pide que sus ingresos periódicos no pierdan valor año tras año y reclama servicios complementarios de salud y ocio. ¿Qué garantiza ese precepto?',
    prompt: 'Busca en el art. 50 CE la doble garantía: suficiencia económica periódica más servicios sociales.',
    key: 'A',
    correct: {
      text: 'Pensiones adecuadas y actualizadas con suficiencia económica.',
      rule: 'El art. 50 CE dispone que los poderes públicos garantizarán, mediante pensiones adecuadas y periódicamente actualizadas, la suficiencia económica a los ciudadanos durante la tercera edad, y que, con independencia de las obligaciones familiares de los hijos, promoverán su bienestar mediante un sistema de servicios sociales que atenderá, entre otros, los problemas de salud, vivienda, cultura y ocio.',
    },
    distractors: [
      {
        text: 'Pensiones fijadas una sola vez sin actualización periódica alguna, aun cuando los precios hayan cambiado de forma sustancial.',
        trap: 'temporal_confusion',
        why: 'El art. 50 CE exige pensiones periódicamente actualizadas precisamente para garantizar la suficiencia económica durante la tercera edad.',
      },
      {
        text: 'Suficiencia económica reservada solo a quienes hayan cotizado el máximo de años exigido por la ley de Seguridad Social vigente.',
        trap: 'hyper_narrow_statement',
        why: 'Recorta la garantía a un supuesto de cotización máxima que el art. 50 CE no contiene: garantiza pensiones adecuadas y actualizadas a los ciudadanos en la tercera edad.',
      },
      {
        text: 'La independencia de las obligaciones familiares significa que los hijos quedan eximidos de todo deber de asistencia hacia sus padres.',
        trap: 'overbroad_statement',
        why: 'La cláusula del art. 50 CE opera al revés: los servicios sociales se promueven con independencia de las obligaciones familiares, sin eximir por sí solos deber alguno.',
      },
    ],
    legal: 'Art. 50 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_principios',
    difficulty: 2,
  },
  // 24 — Art. 53.1, vinculación y contenido esencial
  {
    stem: 'Una ley posterior pretende recortar un derecho del Capítulo II dejando su núcleo irreconocible. ¿Qué barrera común impone el artículo 53.1 CE?',
    prompt: 'Hay vinculación a todos los poderes y una reserva con respeto al núcleo: nombra ambas mitades de la barrera.',
    key: 'A',
    correct: {
      text: 'Solo por ley que respete su núcleo esencial.',
      rule: 'El art. 53.1 CE dispone que los derechos y libertades del Capítulo II del Título I vinculan a todos los poderes públicos y que solo por ley, que en todo caso deberá respetar su contenido esencial, podrá regularse el ejercicio de tales derechos y libertades. Para la Sección 1ª, esa regulación se articula además con la reserva de ley orgánica del art. 81.1 CE.',
    },
    distractors: [
      {
        text: 'Los derechos solo vinculan al legislador estatal, quedando los demás poderes públicos libres de atenderlos en su actuación ordinaria diaria.',
        trap: 'hyper_narrow_statement',
        why: 'El art. 53.1 CE vincula a todos los poderes públicos, no solo al legislador estatal, y añade la reserva de ley con respeto al contenido esencial.',
      },
      {
        text: 'El contenido esencial puede suprimirse por reglamento urgente cuando el Gobierno invoque una necesidad extraordinaria de actuación inmediata.',
        trap: 'wrong_competent_body',
        why: 'La regulación exige ley que respete el contenido esencial (art. 53.1 CE); un reglamento urgente no puede suprimirlo.',
      },
      {
        text: 'Toda regulación de cualquier derecho del Capítulo II exige ley orgánica, también la de los derechos de la Sección 2ª de ciudadanos.',
        trap: 'overbroad_statement',
        why: 'Extiende la reserva orgánica a todo el Capítulo II: el art. 53.1 CE exige ley con respeto al contenido esencial y la forma orgánica corresponde a la reserva del art. 81.1 CE para su ámbito propio.',
      },
    ],
    legal: 'Art. 53.1 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_garantias',
    difficulty: 3,
  },
  // 25 — Art. 53.2, tutela reforzada
  {
    stem: 'La víctima de un ataque al derecho del artículo 14 o a un derecho de la primera sección busca una vía procesal rápida y un recurso ulterior específico. ¿Qué prevé la Constitución?',
    prompt: 'Son dos piezas del art. 53.2 CE: rapidez procesal reforzada y recurso específico ante otro órgano.',
    key: 'A',
    correct: {
      text: 'Vía preferente y sumaria, y en su caso amparo.',
      rule: 'El art. 53.2 CE reconoce a todo ciudadano la tutela del art. 14 y de la Sección 1ª del Capítulo II —y de la objeción de conciencia del art. 30.2 CE— ante los tribunales ordinarios por un procedimiento basado en los principios de preferencia y sumariedad y, en su caso, por medio del recurso de amparo ante el Tribunal Constitucional. La regulación procesal de ese recurso corresponde a la LOTC, ya desarrollada en Tema 3 General.',
    },
    distractors: [
      {
        text: 'Solo un recurso ordinario sin preferencia alguna, quedando el amparo reservado a quien agote años de litigación previa en todas las instancias.',
        trap: 'rule_exception_swap',
        why: 'Invierte el art. 53.2 CE: el procedimiento se basa en preferencia y sumariedad y el amparo opera en su caso, sin esa condición de años de litigación.',
      },
      {
        text: 'Amparo directo para cualquier principio rector del Capítulo III, con preferencia y sumariedad idénticas a las de la Sección 1ª.',
        trap: 'conceptual_merger',
        why: 'Mezcla el 53.2 CE con el 53.3 CE: los principios rectores solo pueden alegarse según las leyes que los desarrollen, sin amparo directo por esa vía.',
      },
      {
        text: 'Tutela únicamente ante el Tribunal Constitucional en primera instancia, sin paso previo por ningún tribunal ordinario del territorio nacional.',
        trap: 'wrong_competent_body',
        why: 'El art. 53.2 CE abre primero la tutela ante los tribunales ordinarios con preferencia y sumariedad; el amparo ante el Tribunal Constitucional opera en su caso.',
      },
    ],
    legal: 'Art. 53.2 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_garantias',
    pair: 'pair_t2g_garantias_53_2_vs_53_3',
    difficulty: 3,
  },
  // 26 — Art. 53.3, principios rectores
  {
    stem: 'Invocando principios como vivienda o salud ante un juzgado, una parte pretende exigirlos como si fueran derechos fundamentales de exigibilidad inmediata. ¿Qué respuesta da el artículo 53.3 CE?',
    prompt: 'Los principios informan mucho, pero su alegación judicial está condicionada por las leyes de desarrollo.',
    key: 'A',
    correct: {
      text: 'Solo alegables según las leyes que los desarrollen.',
      rule: 'El art. 53.3 CE dispone que los principios reconocidos en el Capítulo III informarán la legislación positiva, la práctica judicial y la actuación de los poderes públicos, pero solo podrán ser alegados ante la Jurisdicción ordinaria de acuerdo con las leyes que los desarrollen. No fundan por sí solos el recurso de amparo del art. 53.2 CE.',
    },
    distractors: [
      {
        text: 'Fundan por sí solos el recurso de amparo con preferencia y sumariedad, igual que los derechos de la Sección 1ª del Capítulo II.',
        trap: 'rule_exception_swap',
        why: 'Traslada a los principios rectores la tutela reforzada del art. 53.2 CE, que el art. 53.3 CE condiciona a las leyes que los desarrollen.',
      },
      {
        text: 'Carecen de toda eficacia jurídica y ni siquiera informan la legislación positiva ni la práctica judicial de los tribunales ordinarios.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 53.3 CE sí les reconoce eficacia informativa sobre legislación, práctica judicial y actuación pública; lo que condiciona es su alegación directa.',
      },
      {
        text: 'Informan la práctica judicial, pero vinculan solo al Gobierno y no a la legislación positiva ni a los demás poderes públicos.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta en la función informativa sobre la práctica judicial, pero omite que informan también la legislación positiva y la actuación de todos los poderes públicos.',
      },
    ],
    legal: 'Art. 53.3 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_garantias',
    pair: 'pair_t2g_garantias_53_2_vs_53_3',
    difficulty: 2,
  },
  // 27 — Art. 55.1, suspensión colectiva
  {
    stem: 'Declarado el estado de excepción, se suspenden varios derechos, pero surge la duda sobre las garantías informativas del detenido. ¿Qué peculiaridad establece el artículo 55.1 CE?',
    prompt: 'La peculiaridad cambia según el estado declarado: compárala entre excepción y sitio.',
    key: 'A',
    correct: {
      text: 'En excepción se exceptúa el art. 17.3; en sitio no.',
      rule: 'El art. 55.1 CE permite suspender, con la declaración del estado de excepción o de sitio, los derechos de los arts. 17 (detención), 18.2 y 18.3 (domicilio y comunicaciones), 19 (circulación), 20.1.a y d y 20.5 (expresión y secuestro), 21 (reunión), 28.2 (huelga) y 37.2 (conflicto colectivo), pero exceptúa de la suspensión el art. 17.3 CE solo en el estado de excepción. El uso injustificado o abusivo produce responsabilidad penal como violación de los derechos y libertades.',
    },
    distractors: [
      {
        text: 'En ambos estados queda exceptuado el art. 17.3 CE, de modo que las garantías informativas del detenido jamás pueden suspenderse.',
        trap: 'rule_exception_swap',
        why: 'Extiende al estado de sitio la excepción que el art. 55.1 CE limita al estado de excepción: en sitio esa excepción no opera.',
      },
      {
        text: 'La suspensión alcanza también al art. 17.3 CE en excepción, quedando el detenido sin información de derechos en ese estado.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta al situar la duda en el 17.3 CE, pero invierte la regla: en excepción ese precepto queda exceptuado de la suspensión.',
      },
      {
        text: 'Ningún derecho puede suspenderse jamás, ni siquiera tras la declaración formal del estado de excepción o de sitio correspondiente.',
        trap: 'overbroad_statement',
        why: 'El art. 55.1 CE permite precisamente suspender los derechos enumerados por apartados cuando se declara el estado de excepción o de sitio.',
      },
    ],
    legal: 'Art. 55.1 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_garantias',
    pair: 'pair_t2g_suspension_colectiva_vs_individual',
    difficulty: 3,
  },
  // 28 — Art. 55.2, suspensión individual
  {
    stem: 'En una investigación por terrorismo se propone apartar a personas concretas de garantías ordinarias de detención y domicilio. ¿Qué doble freno exige el precepto?',
    prompt: 'Es suspensión individual por ley orgánica: busca los dos controles que el art. 55.2 CE exige a la vez.',
    key: 'A',
    correct: {
      text: 'Intervención judicial necesaria y control parlamentario adecuado.',
      rule: 'El art. 55.2 CE permite a una ley orgánica determinar la forma y los casos en que, de forma individual y con la necesaria intervención judicial y el adecuado control parlamentario, pueden suspenderse para personas determinadas en investigaciones sobre la actuación de bandas armadas o elementos terroristas los derechos de los arts. 17.2 (duración de la detención) y 18.2 y 18.3 (domicilio y secreto de comunicaciones). El precepto no fija ninguna ampliación de 48 horas: esa cifra proviene del desarrollo legal de la suspensión, no del tenor del art. 55.2 CE.',
    },
    distractors: [
      {
        text: 'Autorización previa del Fiscal General del Estado y comunicación posterior a la autoridad judicial que conozca de la investigación abierta.',
        trap: 'wrong_competent_body',
        why: 'Los frenos del art. 55.2 CE son la intervención judicial necesaria y el adecuado control parlamentario, no una autorización de la Fiscalía General.',
      },
      {
        text: 'Una ampliación constitucional de cuarenta y ocho horas al límite de setenta y dos de la detención preventiva ordinaria aplicable.',
        trap: 'familiar_wording_trap',
        why: 'Reproduce la cifra de la diapositiva: el art. 55.2 CE no contiene ninguna ampliación de 48 horas, que es desarrollo de su ley orgánica y no tenor del precepto.',
      },
      {
        text: 'La declaración colectiva del estado de sitio con la misma lista completa de derechos suspendibles del primer apartado.',
        trap: 'conceptual_merger',
        why: 'Confunde la suspensión individual del 55.2 CE, sobre personas determinadas y solo los arts. 17.2 y 18.2-3, con la suspensión colectiva del 55.1 CE.',
      },
    ],
    legal: 'Art. 55.2 CE · BOE-A-1978-31229',
    cluster: 'cluster_t2g_garantias',
    pair: 'pair_t2g_suspension_colectiva_vs_individual',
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
    id: `item-t2g-${index + 1}`,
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

export const seedItemsTema2General: Item[] = questionBank.map(makeItem);
