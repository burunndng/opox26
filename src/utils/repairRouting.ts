import type { ErrorLog, Item } from '../types.ts';

/**
 * Repair routing lookup (P5 WP6).
 * Maps an error type code + confidence context to the prescribed repair
 * activity, item field / format that needs review, and a brief pedagogical
 * rationale. Pure — no DB or UI dependency — so both server (graduation block)
 * and UI (ErrorRepairStudio) can import consistently.
 */

export type RepairRouting = {
  errorTypeCode: string | string[];
  requiredRepairActivity: string;
  repairFormatHint: string; // the format the repair session should use (e.g. 'contrast_card', 'spot_error', 'number_sort')
  targetField?: string; // item field to inspect (e.g. 'stem', 'options', 'cloze_data.blanks')
  r: string; // brief rationale
};

export const REPAIR_ROUTES: RepairRouting[] = [
  { errorTypeCode: 'E1', requiredRepairActivity: 'review_legal_basis', repairFormatHint: 'contrast_card', targetField: 'legal_basis', r: 'Error básico / reconocimiento fallido → repasar regla de base' },
  { errorTypeCode: 'E2', requiredRepairActivity: 'timed_retrieval_interleaved', repairFormatHint: 'retrieval_prompt', targetField: 'rule_statement', r: 'La sabía pero la olvidé bajo presión → recuperación cronometrada y bloque intercalado (E2)' },
  { errorTypeCode: 'E3', requiredRepairActivity: 'review_contrast', repairFormatHint: 'contrast_card', targetField: 'contrast_data.concept_a', r: 'Fallo de reconocimiento / misreading → comparar conceptos discriminantes (E3)' },
  { errorTypeCode: 'E4', requiredRepairActivity: 'exception_tree', repairFormatHint: 'exception_tree', targetField: 'exception_tree_data', r: 'Ignoré la excepción o el matiz → árbol de excepciones (E4)' },
  { errorTypeCode: 'E5', requiredRepairActivity: 'compare_concepts', repairFormatHint: 'contrast_card', targetField: 'contrast_data', r: 'Fusión conceptual / error de fusión (E5)' },
  { errorTypeCode: 'E6', requiredRepairActivity: 'numeric_sort', repairFormatHint: 'number_sort', targetField: 'number_sort_data', r: 'Confusión numérica / de fechas o cuantías (E6)' },
  { errorTypeCode: 'E7', requiredRepairActivity: 'tier2_justification', repairFormatHint: 'two_tier', targetField: 'two_tier_data.tier2', r: 'Reconocimiento afortunado sin fundamento causal → forzar Tier-2 (E7)' },
  { errorTypeCode: 'E8', requiredRepairActivity: 'rebuild_and_compare', repairFormatHint: 'contrast_card', targetField: 'options', r: 'Error confiado / concepto asimilado → reconstruir y comparar (E8)' },
  { errorTypeCode: 'E9', requiredRepairActivity: 'answer_review_discipline', repairFormatHint: 'two_tier', targetField: 'options', r: 'Selección descuidada → disciplina de revisión de la respuesta antes de confirmar (E9)' },
  { errorTypeCode: 'E10', requiredRepairActivity: 'pacing_sprint', repairFormatHint: 'retrieval_prompt', targetField: 'rule_statement', r: 'Presión de tiempo → sprint de ritmo con recuperación cronometrada (E10)' },
  { errorTypeCode: 'E11', requiredRepairActivity: 'cover_generate_and_spot_error', repairFormatHint: 'cover_and_generate_mcq', targetField: 'generated_answer_before_options', r: 'Redacción familiar → cubrir y generar + detectar el error (E11)' },
  { errorTypeCode: 'E12', requiredRepairActivity: 'first_instinct_rule', repairFormatHint: 'two_tier', targetField: 'two_tier_data.tier2', r: 'Cambié la respuesta sin justificación → regla del primer impulso salvo nueva evidencia (E12)' },
  { errorTypeCode: 'E13', requiredRepairActivity: 'generate_before_options', repairFormatHint: 'cover_and_generate_mcq', targetField: 'generated_answer_before_options', r: 'Generé mal pero elegí bien → entrenar generar antes de ver las opciones (E13)' },
  { errorTypeCode: 'E14', requiredRepairActivity: 'generate_before_options', repairFormatHint: 'cover_and_generate_mcq', targetField: 'options', r: 'Generé bien pero elegí mal → entrenar generar antes de ver las opciones (E14)' },
  { errorTypeCode: 'E15', requiredRepairActivity: 'legal_object_discrimination', repairFormatHint: 'contrast_card', targetField: 'legal_basis', r: 'Objeto jurídico equivocado → tarjetas de discriminación del objeto jurídico (E15)' },
  { errorTypeCode: 'E16', requiredRepairActivity: 'start_date_discrimination', repairFormatHint: 'contrast_card', targetField: 'contrast_data', r: 'Fecha de inicio equivocada → tarjetas de discriminación de la fecha de inicio (E16)' },
  { errorTypeCode: 'E17', requiredRepairActivity: 'competent_body_discrimination', repairFormatHint: 'contrast_card', targetField: 'contrast_data', r: 'Órgano competente equivocado → tarjetas de discriminación del órgano competente (E17)' },
  { errorTypeCode: 'E18', requiredRepairActivity: 'overbroad_detector_drill', repairFormatHint: 'spot_error', targetField: 'stem', r: 'Afirmación demasiado amplia → detectar y corregir el error de alcance (E18)' },
  { errorTypeCode: 'E19', requiredRepairActivity: 'hyper_narrow_detector_drill', repairFormatHint: 'spot_error', targetField: 'stem', r: 'Afirmación demasiado estrecha → detectar y corregir el error de alcance (E19)' },
  { errorTypeCode: 'E20', requiredRepairActivity: 'relevance_discrimination', repairFormatHint: 'contrast_card', targetField: 'options', r: 'Verdadero pero irrelevante → discriminar lo relevante de lo irrelevante (E20)' },
];

/** Given an open confident-wrong error, returns whether this item is blocked from graduation. */
export function isBlockedFromGraduation(error: ErrorLog): boolean {
  // Block graduation when any open error is confident-wrong (confidence 3,
  // high-severity error type) and has not been repaired / mastered.
  const isHighSeverity = ['E8', 'E3', 'E4', 'E5'].includes(String(error.error_type_code));
  const isCriticalConfidentWrong =
    error.confidence === 3 && isHighSeverity && (error.status === 'open' || error.status === 'repairing');
  return isCriticalConfidentWrong;
}

/** Routing recommendation for an error log + item. */
export function routeForError(error: ErrorLog, item?: Item): RepairRouting {
  const codes = Array.isArray(error.error_type_code)
    ? error.error_type_code
    : [error.error_type_code || 'E1'];
  for (const route of REPAIR_ROUTES) {
    const routeCodes = Array.isArray(route.errorTypeCode)
      ? route.errorTypeCode
      : [route.errorTypeCode];
    // Exact equality only: substring matching would let 'E1' swallow 'E10'–'E19'
    // and 'E2' swallow 'E20'. Also handles exact membership for string[] codes.
    if (codes.some((c) => routeCodes.some((rc) => rc === c))) {
      return route;
    }
  }
  return REPAIR_ROUTES[0]; // default: review legal basis
}
