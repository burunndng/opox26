import { z } from 'zod';

/**
 * Zod input schemas for the Express API (spec §6).
 *
 * Design rules:
 *  - `.passthrough()` everywhere: handlers spread `...body`, so custom/extra
 *    fields (e.g. figure_status, UI-only keys) must survive validation.
 *  - Only core identity fields are *required*; everything else is optional but
 *    type-checked. Deep pedagogical completeness is the job of the
 *    QualityWarning engine, not of input validation.
 */

const idLike = z.string().min(1).max(200);
const optionalId = idLike.optional();
const nonEmptyText = z.string().min(1).max(20000);

export const topicInput = z
  .object({
    id: optionalId,
    name: z.string().min(1).max(300),
    description: z.string().max(10000).optional(),
    source_file: z.string().max(500).optional(),
    status: z.enum(['draft', 'active', 'archived']).optional(),
  })
  .passthrough();

export const sourceChunkInput = z
  .object({
    id: optionalId,
    topic_id: optionalId,
    page_number: z.number().int().nonnegative().optional(),
    article_reference: z.string().max(300).optional(),
    raw_text: nonEmptyText,
    summary: z.string().max(10000).optional(),
    order_index: z.number().int().optional(),
  })
  .passthrough();

export const atomInput = z
  .object({
    id: optionalId,
    topic_id: optionalId,
    source_chunk_id: optionalId,
    text: nonEmptyText,
    atom_type: z.string().max(60).optional(),
    legal_basis: z.string().max(500).optional(),
    cluster_id: optionalId,
    confusion_pair_id: optionalId,
    tags: z.array(z.string().max(100)).max(50).optional(),
    difficulty: z.number().int().min(1).max(5).optional(),
    figure_status: z.enum(['BOE_VERIFIED', 'ESTIMATED_LPGE']).optional(),
    status: z.enum(['draft', 'validated', 'deprecated']).optional(),
  })
  .passthrough();

export const clusterInput = z
  .object({
    id: optionalId,
    topic_id: optionalId,
    name: z.string().min(1).max(300),
    description: z.string().max(10000).optional(),
    type: z.enum(['numeric', 'conceptual', 'procedural', 'institutional', 'exception', 'classification']).optional(),
    priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  })
  .passthrough();

export const confusionPairInput = z
  .object({
    id: optionalId,
    topic_id: optionalId,
    concept_a: z.string().min(1).max(300),
    concept_b: z.string().min(1).max(300),
    discriminating_cue: z.string().min(1).max(5000),
    common_trap: z.string().min(1).max(5000),
    legal_basis_a: z.string().max(500).optional(),
    legal_basis_b: z.string().max(500).optional(),
    example_case: z.string().max(20000).optional(),
    status: z.enum(['draft', 'validated']).optional(),
    severity: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  })
  .passthrough();

const mcqOptionInput = z
  .object({
    id: idLike,
    text: z.string().max(10000),
    is_correct: z.boolean(),
    trap_type: z.string().max(60).optional(),
    explanation: z.string().max(10000).optional(),
    condition_if_correct: z.string().max(10000).optional(),
  })
  .passthrough();

export const contentSetSaveInput = z
  .object({
    operation_id: z.string().uuid(),
    topic: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('existing'), id: idLike }),
      z.object({
        kind: z.literal('new'),
        name: z.string().min(1).max(300),
        description: z.string().max(10000),
      }),
    ]),
    clusters: z.array(z.object({
      temp_id: idLike,
      name: z.string().min(1).max(300),
      description: z.string().max(10000),
      type: z.enum(['numeric', 'conceptual', 'procedural', 'institutional', 'exception', 'classification']),
      priority: z.enum(['low', 'medium', 'high', 'critical']),
    })).max(100),
    atoms: z.array(z.object({
      text: nonEmptyText,
      atom_type: z.enum([
        'definition', 'number', 'deadline', 'amount', 'percentage', 'coefficient',
        'condition', 'exception', 'competent_body', 'legal_effect', 'classification',
        'procedure', 'right', 'duty',
      ]),
      legal_basis: z.string().min(1).max(500),
      temp_cluster_id: idLike.optional(),
      difficulty: z.number().int().min(1).max(5),
      tags: z.array(z.string().max(100)).max(50),
    })).max(500),
    confusionPairs: z.array(z.object({
      concept_a: z.string().min(1).max(300),
      concept_b: z.string().min(1).max(300),
      discriminating_cue: z.string().min(1).max(5000),
      common_trap: z.string().min(1).max(5000),
      legal_basis_a: z.string().min(1).max(500),
      legal_basis_b: z.string().min(1).max(500),
      example_case: z.string().max(20000).optional(),
      severity: z.enum(['low', 'medium', 'high', 'critical']),
    })).max(200),
  })
  .superRefine((input, ctx) => {
    if (input.clusters.length + input.atoms.length + input.confusionPairs.length === 0) {
      ctx.addIssue({ code: 'custom', message: 'Selecciona al menos un elemento del set.' });
    }
    const clusterIds = input.clusters.map((cluster) => cluster.temp_id);
    if (new Set(clusterIds).size !== clusterIds.length) {
      ctx.addIssue({ code: 'custom', message: 'Los identificadores temporales de clúster deben ser únicos.' });
    }
  });

export const itemInput = z
  .object({
    id: optionalId,
    topic_id: idLike,
    cluster_id: optionalId,
    confusion_pair_id: optionalId,
    rule_family_id: optionalId,
    item_type: z.enum([
      'cover_and_generate_mcq',
      'cloze',
      'contrast_card',
      'number_sort',
      'spot_error',
      'two_tier',
      'exception_tree',
      'fact_variant',
      'retrieval_prompt',
      'pretest_item',
    ]),
    stem: nonEmptyText,
    options: z.array(mcqOptionInput).min(0).max(8).optional(),
    correct_answer: z.string().max(2000).optional(),
    legal_basis: z.string().max(1000).optional(),
    rule_statement: z.string().max(10000).optional(),
    why_correct: z.string().max(10000).optional(),
    distractor_analysis: z.record(z.string(), z.string().max(10000)).optional(),
    trap_types: z.union([z.record(z.string(), z.string()), z.array(z.string())]).optional(),
    corrective_rule: z.string().max(10000).optional(),
    condition_if_distractor_correct: z.record(z.string(), z.string().max(10000)).optional(),
    difficulty: z.number().int().min(1).max(5).optional(),
    cognitive_operations: z.array(z.string().max(60)).max(10).optional(),
    status: z.enum(['draft', 'needs_review', 'validated', 'active', 'retired']).optional(),
    source: z.enum(['manual', 'ai_draft', 'imported']).optional(),
  })
  .passthrough();

export const practiceInput = z.object({
  kind: z.enum(['topic','daily','weak','mixed']),
  topicIds: z.array(idLike).min(1).optional(),
  limit: z.union([z.literal(0), z.literal(10), z.literal(20), z.literal(40), z.literal(60)]),
  includeUntouched: z.boolean().optional(),
  itemIds: z.array(idLike).min(1).optional(),
});
export const attemptInput = z
  .object({
    id: idLike.optional(),
    item_id: idLike,
    session_id: optionalId,
    context: z.enum(['initial','review','reinforcement','case']).optional(),
    activity_type: z.string().min(1).max(60),
    user_response: z.string().max(20000).optional(),
    generated_answer_before_options: z.string().max(20000).optional(),
    selected_option: z.string().max(500).optional(),
    reasoning_response: z.string().max(20000).optional(),
    confidence: z.number().int().min(0).max(3),
    correct: z.boolean(),
    used_hint: z.boolean().optional(),
    hints_revealed: z.union([z.number(), z.array(z.number())]).optional(),
    error_type_code: z.string().max(10).optional(),
    trap_selected_by_user: z.string().max(60).optional(),
    time_to_generate_ms: z.number().nonnegative().optional(),
    time_to_answer_ms: z.number().nonnegative().optional(),
    was_interleaved: z.boolean().optional(),
    was_timed: z.boolean().optional(),
    format_version: z.number().int().nonnegative().optional(),
  })
  .passthrough();

export const errorLogUpdateInput = z
  .object({
    acknowledged_at: z.string().datetime().optional(),
    user_explanation: z.string().max(20000).optional(),
    error_type_code: z.string().max(10).optional(),
    trap_type: z.string().max(60).optional(),
    status: z.enum(['open', 'repairing', 'repaired', 'mastered', 'graduated']).optional(),
    next_review_date: z.string().max(60).optional(),
    corrective_rule: z.string().max(10000).optional(),
  })
  .passthrough();

export const settingsUpdateInput = z
  .object({
    ai_provider: z.enum(['gemini', 'opencode', 'openrouter', 'none']).optional(),
    ai_model: z.string().max(200).optional(),
    default_language: z.string().max(10).optional(),
    srs_algorithm: z.enum(['successive_relearning', 'sm2', 'fsrs']).optional(),
    graduating_interval: z.number().int().min(1).max(365).optional(),
    max_new_items_per_day: z.number().int().min(1).max(500).optional(),
    confidence_required_for_graduation: z.number().int().min(0).max(3).optional(),
    require_two_formats_for_graduation: z.boolean().optional(),
    require_interleaved_success_for_graduation: z.boolean().optional(),
    jev_enabled: z.boolean().optional(),
    high_contrast: z.boolean().optional(),
  })
  .passthrough();

export const sessionInput = z
  .object({
    name: z.string().min(1).max(300),
    type: z.string().min(1).max(60),
    started_at: z.string().max(60).optional(),
    ended_at: z.string().max(60).optional(),
    item_count: z.number().int().nonnegative().optional(),
    accuracy: z.number().optional(),
    avg_confidence: z.number().optional(),
    calibration_delta: z.number().optional(),
    notes: z.string().max(20000).optional(),
  })
  .passthrough();

// --- Local-first import pipeline (Phase B) ---

export const pdfImportInput = z
  .object({
    filename: z.string().max(500).optional(),
    // Base64-encoded PDF bytes (JSON transport avoids a multipart dependency)
    data_base64: z.string().min(10).max(12_000_000),
  })
  .passthrough();

export const suggestAtomsInput = z
  .object({
    text: z.string().min(1).max(2_000_000),
    max_suggestions: z.number().int().min(1).max(500).optional(),
  })
  .passthrough();

export const chunkSplitInput = z
  .object({
    text: z.string().max(2_000_000).optional(),
    pages: z.array(z.object({ pageNumber: z.number().int().positive(), text: z.string().max(500_000) })).max(5000).optional(),
  })
  .refine((v) => Boolean(v.text || (v.pages && v.pages.length > 0)), {
    message: 'Se requiere "text" o "pages" no vacíos',
  });

// --- Audit 2026-10-23: input validation for previously unguarded body routes ---

const modelRef = z.string().min(1).max(200);

/** POST /api/schedule/interleaved-block */
export const interleavedBlockInput = z
  .object({
    blockSize: z.number().int().min(1).max(100).optional(),
    topicId: optionalId,
    includeNew: z.boolean().optional(),
    includeMaintenance: z.boolean().optional(),
    focusConfusionPairs: z.boolean().optional(),
    activityTypes: z.array(z.string().min(1).max(60)).max(20).optional(),
  })
  .passthrough();

/** POST /api/sessions/save-state — opaque UI session state blob (plain object). */
export const savedSessionStateInput = z.object({}).passthrough();

// AI endpoints

export const aiExtractSetInput = z
  .object({
    text: z.string().min(1).max(2_000_000),
    articleRef: z.string().max(300).optional(),
  })
  .passthrough();

export const aiExtractAtomsInput = z
  .object({
    text: z.string().min(1).max(2_000_000),
  })
  .passthrough();

export const aiDraftItemInput = z
  .object({
    atom: z.object({}).passthrough(),
    itemType: z.string().min(1).max(60),
  })
  .passthrough();

const chatMessageInput = z
  .object({
    role: z.enum(['user', 'model', 'system']).optional(),
    content: z.string().max(100_000).optional(),
  })
  .passthrough();

export const aiChatInput = z
  .object({
    messages: z.array(chatMessageInput).min(1).max(200),
    provider: z.enum(['gemini', 'openrouter']).optional(),
    model: modelRef.optional(),
    enableWebSearch: z.boolean().optional(),
    systemInstruction: z.string().max(50_000).optional(),
    topicContext: z.string().max(50_000).optional(),
  })
  .passthrough();

// Jev endpoints (typed questions travel as a Record; state may be text or object)

const jevStateInput = z.union([z.string().min(1).max(500_000), z.object({}).passthrough()]);

const jevQuestionInput = z
  .object({
    type: z.enum(['choice', 'noul', 'score']).optional(),
  })
  .passthrough();

const jevQuestionsInput = z.record(z.string().min(1).max(200), jevQuestionInput);

export const jevDecisionsInput = z
  .object({
    state: jevStateInput,
    questions: jevQuestionsInput,
    model: modelRef.optional(),
  })
  .passthrough();

export const jevAuditItemInput = z
  .object({
    item: z.object({}).passthrough(),
    sourceNorm: z.string().max(500_000).optional(),
    model: modelRef.optional(),
  })
  .passthrough();

export const jevDiagnoseAttemptInput = z
  .object({
    item_stem: z.string().min(1).max(20_000),
    item_rule: z.string().max(20_000),
    item_correct_answer: z.string().max(2_000),
    generated_answer_before_options: z.string().max(20_000).optional(),
    selected_option: z.string().max(500),
    is_correct: z.boolean(),
    confidence: z.number().int().min(0).max(3),
    time_to_answer_ms: z.number().nonnegative().optional(),
    error_type_code: z.string().max(10).optional(),
    model: modelRef.optional(),
  })
  .passthrough();

export const jevClassifyAtomInput = z
  .object({
    text: z.string().min(1).max(20_000),
    legal_basis: z.string().max(500).optional(),
    atom_type: z.string().max(60).optional(),
    model: modelRef.optional(),
  })
  .passthrough();

export const jevVerifyCascadeInput = z
  .object({
    draftItem: z.object({}).passthrough(),
    sourceText: z.string().min(1).max(1_000_000),
    model: modelRef.optional(),
  })
  .passthrough();

export const jevCompareInput = z
  .object({
    state: jevStateInput,
    questions: jevQuestionsInput,
    models: z.array(modelRef).min(1).max(10).optional(),
  })
  .passthrough();

/** POST /api/import/backup — mirrors db.restoreData's structural contract. */
export const backupInput = z
  .object({
    topics: z.array(z.unknown()),
    items: z.array(z.unknown()),
  })
  .passthrough();

/** POST /api/import/items — JSON array of items or CSV text. */
export const itemImportInput = z
  .object({
    items: z.array(z.record(z.string(), z.unknown())).optional(),
    csvText: z.string().optional(),
    topic_id: idLike.optional(), // default topic for items without one
    skip_duplicates: z.boolean().optional().default(true),
  })
  .refine((v) => Boolean(v.items?.length) || Boolean(v.csvText?.trim()), {
    message: 'Se requiere "items" (array) o "csvText" no vacío',
  })
  .passthrough();
