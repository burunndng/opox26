import type { Item } from '../src/types.ts';

// T1: chunk_tema1_3 and 4. T17: fichas MCQ C057, C060, C074, C078.
// T18: resumen clase 10-12-2026, inadmisión and §7. Checked against
// BOE-A-1978-31229 and BOE-A-2015-10565. Human review still required.
const rows: [
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
][] = [
  [
    1,
    '1.2',
    'B',
    '¿En quién sitúa la Constitución la soberanía nacional?',
    'En el pueblo español.',
    'Del pueblo español emanan los poderes del Estado.',
    'En las Cortes Generales.',
    'Las Cortes representan al titular de la soberanía.',
    'En la Corona.',
    'La jefatura del Estado no implica la titularidad de la soberanía.',
    'En el Gobierno.',
    'La dirección política no confiere soberanía al Ejecutivo.',
  ],
  [
    1,
    '1.3',
    'D',
    '¿Cómo denomina la Constitución la forma política del Estado español?',
    'Monarquía parlamentaria.',
    'El artículo 1.3 combina la institución monárquica y el carácter parlamentario.',
    'Monarquía presidencialista.',
    'El precepto identifica un sistema parlamentario.',
    'Estado social y democrático de Derecho.',
    'Es la caracterización del Estado en el primer apartado.',
    'Monarquía constitucional.',
    'Es una descripción doctrinal distinta de la fórmula literal del apartado tercero.',
  ],
  [
    1,
    '3.1',
    'A',
    '¿Qué combinación establece la Constitución para todos los españoles respecto del castellano?',
    'Deber de conocerlo y derecho a usarlo.',
    'El conocimiento es obligatorio y el uso se reconoce como derecho.',
    'Derecho a conocerlo y deber de usarlo.',
    'Invierte la posición del derecho y del deber.',
    'Deber de conocerlo y de utilizarlo.',
    'Convierte el derecho de uso en obligación general.',
    'Derecho a conocerlo y a utilizarlo.',
    'Omite el deber constitucional de conocimiento.',
  ],
  [
    17,
    '86.4',
    'C',
    'Un pacto de terminación convencional pretende atribuir a otro órgano la competencia que la ley asigna al instructor. ¿Cabe esa cláusula?',
    'No, el pacto debe respetar las competencias atribuidas.',
    'La terminación convencional deja intactas las competencias de los órganos administrativos.',
    'Sí, con la conformidad de todos los interesados.',
    'La unanimidad de los particulares no permite redistribuir competencias.',
    'Sí, si consta en el contenido publicado del acuerdo.',
    'La publicidad no subsana la alteración competencial.',
    'Sí, si el pacto pone fin al procedimiento.',
    'El efecto finalizador tampoco elimina ese límite.',
  ],
  [
    17,
    '89.1',
    'A',
    'En un procedimiento sancionador queda acreditado que los hechos imputados no ocurrieron. ¿Qué debe hacer el instructor?',
    'Finalizar y archivar sin formular propuesta de resolución.',
    'La inexistencia de los hechos permite al instructor resolver la finalización con archivo directo.',
    'Elevar una propuesta absolutoria al órgano resolutor.',
    'En este supuesto se prescinde de la propuesta.',
    'Suspender el expediente hasta que transcurra la prescripción.',
    'La inexistencia de los hechos ya justifica el archivo.',
    'Remitir el expediente al denunciante para su desistimiento.',
    'El archivo corresponde al instructor y no depende del denunciante.',
  ],
  [
    17,
    '97.1',
    'D',
    'Se proyecta una actuación material de ejecución que limitará derechos de un particular. ¿Qué título debe existir antes de iniciarla?',
    'Una resolución que fundamente jurídicamente la actuación.',
    'La intervención material limitativa exige una resolución previa que le dé cobertura.',
    'Un informe favorable del servicio jurídico competente.',
    'El informe asesora, pero no sustituye al título ejecutivo.',
    'Una propuesta de resolución comunicada al particular.',
    'La propuesta todavía no constituye la resolución exigida.',
    'Una autorización judicial en cualquier circunstancia.',
    'El control judicial específico de ciertas actuaciones no es un requisito universal.',
  ],
  [
    17,
    '101.1',
    'C',
    'Un acto administrativo obliga a satisfacer una cantidad líquida. ¿Qué procedimiento corresponde para su cobro forzoso?',
    'Apremio sobre el patrimonio.',
    'La deuda líquida se exige por el cauce recaudatorio de apremio.',
    'Ejecución subsidiaria.',
    'Esta permite realizar por sustitución una prestación no personalísima.',
    'Multa coercitiva.',
    'La multa presiona para obtener cumplimiento y no recauda la deuda original.',
    'Compulsión sobre las personas.',
    'La coerción personal no es el cauce de cobro de la cantidad.',
  ],
  [
    18,
    '116.a',
    'B',
    'Se interpone un recurso ante un órgano incompetente. ¿Cuándo constituye esa incompetencia causa de inadmisión y qué sucede con el recurso?',
    'Si el competente es de otra Administración, se le remite el recurso.',
    'La causa exige que el órgano competente pertenezca a otra Administración y obliga a remitirle el recurso.',
    'Si el competente es de la misma Administración, se archiva el recurso.',
    'Falta la circunstancia de pertenecer a otra Administración.',
    'Si el competente es de otra Administración, se devuelve al recurrente.',
    'Corresponde al órgano remitirlo directamente al competente.',
    'En cualquier supuesto de incompetencia, se exige nueva presentación.',
    'La causa tiene un ámbito concreto y no impone presentar de nuevo el recurso.',
  ],
];

export const materialDrafts: Item[] = rows.map(
  ([tema, article, key, stem, answer, rule, ...others]) => {
    const choices = [0, 2, 4].map((n) => ({
      text: others[n],
      explanation: others[n + 1],
      is_correct: false,
    }));
    choices.splice('ABCD'.indexOf(key), 0, {
      text: answer,
      explanation: rule,
      is_correct: true,
    });
    const options = choices.map((o, i) => ({
      ...o,
      id: 'ABCD'[i],
      ...(!o.is_correct ? { trap_type: 'conceptual_merger' as const } : {}),
    }));
    const created_at = '2026-12-17T00:00:00Z';
    return {
      id: 'draft-g' + tema + '-' + article.replace('.', '-'),
      topic_id:
        tema === 1
          ? 'topic_constitucion_tema_1'
          : 'topic_procedimiento_tema_' + tema,
      cluster_id:
        tema === 17
          ? 'cluster_t17g_garantias'
          : tema === 18
            ? 'cluster_t18g_tramite_resolucion'
            : article === '3.1'
              ? 'cluster_ce_simbolos_organos_preliminar'
              : 'cluster_ce_titulo_preliminar_valores',
      item_type: 'cover_and_generate_mcq',
      stem,
      options,
      correct_answer: key,
      legal_basis: 'Art. ' + article + (tema === 1 ? ' CE' : ' Ley 39/2015'),
      rule_statement: rule,
      why_correct: rule,
      corrective_rule: rule,
      distractor_analysis: Object.fromEntries(
        options.filter((o) => !o.is_correct).map((o) => [o.id, o.explanation]),
      ),
      difficulty: 2,
      cognitive_operations: ['application'],
      status: 'draft',
      source: 'ai_draft',
      created_at,
      updated_at: created_at,
    };
  },
);
