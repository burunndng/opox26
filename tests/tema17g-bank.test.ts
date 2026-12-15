import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { seedItems } from '../server/seedData.ts';
import { seedItemsTema17General } from '../server/seedDataTema17General.ts';
import { detectAnswerInStem } from '../src/utils/learningDesignValidator.ts';
import type { Item } from '../src/types.ts';

/**
 * Tema 17 General lotes 1-4 ("Fases del procedimiento administrativo común")
 * bank integrity. Lote 1 authored from the 2026-11-26 integrated resumen:
 * 44-slide PDF + class transcript covering diapositivas 1-22 (arts. 54-78),
 * verified against the consolidated Ley 39/2015 (BOE-A-2015-10565).
 * Lote 2 adds 12 MCQs from the 2026-11-25 Test 1 correction session and
 * enriches lote 1 explanations. Lote 3 adds 16 MCQs for terminación y
 * ejecución forzosa (arts. 84-104, PDF+BOE only; no continuation transcript).
 * Lote 4 adds 16 MCQs from the 2026-12-09 Test II correction session
 * (12 gap items + 4 enriched variants, arts. 80-104, integrated resumen §11).
 * 94 standard MCQs; no item encodes a teacher slip.
 */
const TOPIC = 'topic_procedimiento_tema_17';
const tema17g = seedItems.filter((item) => item.topic_id === TOPIC);
const batchIds = new Set(seedItemsTema17General.map((item) => item.id));
const batch = seedItems.filter((item) => batchIds.has(item.id));

const isMcq = (item: Item) =>
  item.item_type === 'cover_and_generate_mcq' && (item.options?.length ?? 0) > 0;
function positionOf(item: Item): number {
  return (item.options ?? []).findIndex((option) => option.is_correct);
}
function positionCounts(items: Item[]): Record<number, number> {
  return items.reduce<Record<number, number>>((acc, item) => {
    const pos = positionOf(item);
    acc[pos] = (acc[pos] ?? 0) + 1;
    return acc;
  }, {});
}
function longestPositionRun(items: Item[]): { position: number; length: number; at: string } {
  let best = { position: -1, length: 0, at: '' };
  let run = 0;
  let previous = -2;
  for (const item of items) {
    const pos = positionOf(item);
    run = pos === previous ? run + 1 : 1;
    previous = pos;
    if (run > best.length) best = { position: pos, length: run, at: item.id };
  }
  return best;
}

describe('Tema 17 General (procedimiento administrativo) bank integrity', () => {
  test('T1: the bank holds the audited 94 items', () => {
    assert.equal(tema17g.length, 94, 'Tema 17 General must hold 94 items');
    assert.equal(batch.length, 94, 'seedItemsTema17General must export 94 items');
  });

  test('T2: unique contiguous id series item-t17g-1..94', () => {
    const ids = tema17g.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
    const numbers = ids.map((id) => Number(id.split('-').pop())).sort((a, b) => a - b);
    assert.equal(numbers[0], 1);
    assert.equal(numbers[numbers.length - 1], 94);
    numbers.forEach((value, i) => assert.equal(value, i + 1, `gap at ${i + 1}`));
  });

  test('T3: every item has four options, one key, rule statement and legal anchor', () => {
    for (const item of tema17g) {
      assert.equal(isMcq(item), true, `${item.id} must be a standard MCQ`);
      assert.equal((item.options ?? []).length, 4, `${item.id} needs 4 options`);
      const correct = (item.options ?? []).filter((option) => option.is_correct);
      assert.equal(correct.length, 1, `${item.id} needs one correct`);
      assert.equal(item.correct_answer, correct[0].id, `${item.id} key mismatch`);
      assert.ok(item.rule_statement?.trim(), `${item.id} needs rule_statement`);
      assert.ok(item.legal_basis?.trim(), `${item.id} needs legal_basis`);
    }
  });

  test('T4: no stem leaks its own correct answer', () => {
    const failures = tema17g.flatMap((item) => {
      const leak = detectAnswerInStem(item as Partial<Item>);
      return leak.detected ? [`${item.id}: ${JSON.stringify(leak.leakedPhrases)}`] : [];
    });
    assert.deepEqual(failures, [], `Leaks:\n${failures.join('\n')}`);
  });

  test('T5: no stray non-Latin characters in authored text', () => {
    const stray = /[\u3040-\u30ff\u4e00-\u9fff\uf900-\ufaff\u0400-\u04ff]/;
    for (const item of tema17g) {
      const texts = [item.stem, item.rule_statement, item.why_correct, item.corrective_rule];
      for (const option of item.options ?? []) {
        texts.push(option.text, option.explanation ?? '', option.condition_if_correct ?? '');
      }
      for (const text of texts) {
        if (text) assert.ok(!stray.test(text), `${item.id} stray: ${text.slice(0, 60)}`);
      }
    }
  });

  test('T6: every distractor has an explanation and a distinct trap type', () => {
    const failures: string[] = [];
    for (const item of tema17g) {
      const distractors = (item.options ?? []).filter((option) => !option.is_correct);
      for (const option of distractors) {
        if (!option.explanation?.trim()) failures.push(`${item.id}/${option.id} missing explanation`);
        if (!option.trap_type) failures.push(`${item.id}/${option.id} missing trap_type`);
      }
      if (new Set(distractors.map((option) => option.trap_type)).size !== distractors.length) {
        failures.push(`${item.id}: duplicate trap types [${distractors.map((d) => d.trap_type).join(', ')}]`);
      }
    }
    assert.deepEqual(failures, [], `Trap/explanation failures:\n${failures.join('\n')}`);
  });

  test('T7: keyed answer is never over 1.25x the mean distractor length', () => {
    const failures = tema17g.flatMap((item) => {
      const correct = (item.options ?? []).find((option) => option.is_correct)!;
      const distractors = (item.options ?? []).filter((option) => !option.is_correct);
      const mean = distractors.reduce((sum, d) => sum + d.text.trim().length, 0) / distractors.length;
      return correct.text.trim().length > mean * 1.25
        ? [`${item.id}: correct ${correct.text.trim().length} vs mean ${mean.toFixed(1)}`]
        : [];
    });
    assert.deepEqual(failures, [], `Length failures:\n${failures.join('\n')}`);
  });

  test('T8: canonical display positions stay balanced with no run of three', () => {
    const counts = positionCounts(batch);
    for (const [pos, count] of Object.entries(counts)) {
      assert.ok(count <= batch.length * 0.4, `position ${pos} over-represented: ${count}/${batch.length}`);
    }
    const run = longestPositionRun(batch);
    assert.ok(run.length <= 2, `run of ${run.length} at ${run.at}`);
  });

  test('T9: every item is validated, anchored to a Tema 17 cluster and appended last', () => {
    for (const item of tema17g) {
      assert.equal(item.topic_id, TOPIC, `${item.id} wrong topic`);
      assert.equal(item.status, 'validated', `${item.id} must be practice-eligible`);
      assert.ok(item.cluster_id?.startsWith('cluster_t17g_'), `${item.id} needs a Tema 17 cluster`);
    }
    // Appended after every pre-existing bank; behind it now stand only the
    // later batches Tema 18 General lote 1 and Tema 2 General (last of all).
    const start = seedItems.findIndex((item) => item.id === batch[0].id);
    assert.deepEqual(
      seedItems.slice(start, start + batch.length).map((item) => item.id),
      batch.map((item) => item.id),
      'Tema 17 General batch must stay contiguous in seedItems',
    );
    const after = seedItems.slice(start + batch.length);
    assert.ok(
      after.every((item) => item.topic_id === 'topic_procedimiento_tema_18' || item.topic_id === 'topic_constitucion_tema_2'),
      'only the later Tema 18 General and Tema 2 General batches may follow Tema 17 General',
    );
  });

  test('T10: the batch covers the six clusters and the six confusion pairs', () => {
    const clusters = new Set(tema17g.map((item) => item.cluster_id));
    assert.equal(clusters.size, 6, `expected 6 clusters, found ${[...clusters].join(', ')}`);
    const pairs = new Set(tema17g.map((item) => item.confusion_pair_id).filter(Boolean));
    assert.deepEqual(
      [...pairs].sort(),
      [
        'pair_t17g_acumulacion_vs_iniciacion',
        'pair_t17g_alegaciones_vs_audiencia',
        'pair_t17g_declaracion_vs_comunicacion',
        'pair_t17g_medidas_antes_despues',
        'pair_t17g_peticion_vs_denuncia',
        'pair_t17g_subsanacion_vs_tramites',
      ],
      'the six audited confusion pairs must be exercised',
    );
  });

  test('T11: the rigor-sensitive items keep their BOE anchors and corrected figures', () => {
    const byId = new Map(tema17g.map((item) => [item.id, item]));
    const limite = byId.get('item-t17g-8')!;
    assert.match(limite.legal_basis ?? '', /56\.4 LPAC/, 'art. 56.4 must anchor the material limit');
    assert.match(limite.legal_basis ?? '', /BOE-A-2015-10565/, 'must cite the consolidated BOE text');

    const pliego = byId.get('item-t17g-20')!;
    assert.match(pliego.legal_basis ?? '', /64\.3 LPAC/, 'pliego de cargos must anchor art. 64.3');
    assert.match(pliego.legal_basis ?? '', /BOE-A-2015-10565/, 'must cite the consolidated BOE text');

    const prueba = byId.get('item-t17g-40')!;
    assert.match(prueba.legal_basis ?? '', /77\.1 LPAC/, 'prueba ordinaria must anchor art. 77.1');
    assert.match(prueba.rule_statement ?? '', /treinta/, 'the key must keep 10-30 days, not 10-15');

    const audiencia = byId.get('item-t17g-48')!;
    assert.match(audiencia.legal_basis ?? '', /Art\. 82 LPAC/, 'audiencia must anchor art. 82');
    assert.match(audiencia.rule_statement ?? '', /quince/, 'the key must keep the 10-15 day window');

    const consejo = byId.get('item-t17g-50')!;
    assert.match(consejo.legal_basis ?? '', /81\.2 LPAC/, 'Consejo de Estado must anchor art. 81.2');
    assert.match(consejo.rule_statement ?? '', /50\.000/, 'the key must keep the 50.000 euro threshold');

    const medidasAlzamiento = byId.get('item-t17g-51')!;
    assert.match(medidasAlzamiento.legal_basis ?? '', /56\.5 LPAC/, 'lote 2 must anchor art. 56.5 for alzamiento/modificación');
    assert.match(medidasAlzamiento.rule_statement ?? '', /circunstancias sobrevenidas/, '56.5 must keep sobrevenidas cause');

    const distinto = byId.get('item-t17g-55')!;
    assert.match(distinto.legal_basis ?? '', /73\.1 LPAC/, 'distinto plazo must anchor art. 73.1');
    assert.match(distinto.rule_statement ?? '', /inferior o superior/, 'art. 73.1 must keep distinto = inferior or superior');

    const reduccion = byId.get('item-t17g-57')!;
    assert.match(reduccion.legal_basis ?? '', /85\.3 LPAC/, 'sanción pecuniaria reduction must anchor art. 85.3');
    assert.match(reduccion.why_correct ?? '', /al menos,? el 20 %/, 'art. 85.3 must keep the 20% minimum in the rule');

    const indemnizacion = byId.get('item-t17g-60')!;
    assert.match(indemnizacion.legal_basis ?? '', /67\.1 LPAC/, 'indemnización timing must anchor art. 67.1');
    assert.match(indemnizacion.legal_basis ?? '', /34 LRJSP/, 'indemnización cuantía must anchor art. 34 LRJSP');

    // Enrichment of lote-1 explanations from the class-2 test commentary.
    assert.match(byId.get('item-t17g-6')!.why_correct ?? '', /hábiles/, 'item 6 must keep the hábiles 15-day window');
    assert.match(byId.get('item-t17g-20')!.why_correct ?? '', /excepcionalmente/, 'item 20 must keep the excepcional qualifier');
    assert.match(byId.get('item-t17g-23')!.why_correct ?? '', /podrán/, 'item 23 must keep "podrán"');
    assert.match(byId.get('item-t17g-27')!.legal_basis ?? '', /68\.4 LPAC/, 'item 27 must anchor art. 68.4');
    assert.match(byId.get('item-t17g-33')!.why_correct ?? '', /transparencia y publicidad/, 'item 33 must keep the art. 71 principles');
    assert.match(byId.get('item-t17g-35')!.why_correct ?? '', /podrá/, 'item 35 must keep the facultative decaimiento');
  });

  test('T12: no item encodes a teacher slip from §8 of the integrated resumen', () => {
    const forbidden = [
      /máximo 15 días/,
      /articulo 77.*alegaciones/i,
      /Ley de la Administración Electrónica/,
      /18\/2022/,
      /reponer la situación alterada/,
      /único acto de trámite/,
      /podrá aplicar reducciones/,
    ];
    for (const item of tema17g) {
      const text = [item.stem, item.rule_statement, item.why_correct, item.corrective_rule].join(' ');
      for (const pattern of forbidden) {
        assert.ok(!pattern.test(text), `${item.id} encodes a flagged slip: ${pattern}`);
      }
    }
  });
});
