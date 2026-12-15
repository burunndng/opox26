import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { seedItems } from '../server/seedData.ts';
import { seedItemsTema2General } from '../server/seedDataTema2General.ts';
import { detectAnswerInStem } from '../src/utils/learningDesignValidator.ts';
import type { Item } from '../src/types.ts';

/**
 * Tema 2 General ("Derechos y deberes fundamentales") bank integrity.
 * Authored SOLO-DEL-PDF from `TEMA 2.pdf` (18 pp.) + `TEST 2.1.pdf` (10
 * questions) via `resumen T2G (SOLO del pdf).txt` (§§1-8 + §9 test), verified
 * against the consolidated CE (BOE-A-1978-31229, arts. 10-55) and the art. 49
 * reform of 15-02-2024 (BOE-A-2024-3099). TEST 2.1 P4 (negative stem) and P6
 * ("todas son correctas") are rewritten positively and split (24 vs 25;
 * 28.1 vs 28.2). Dedupes Tema 1 (reforma art. 33, cronología de reformas),
 * Tema 3G (amparo procesal LOTC) and Tema 5G parte 2 (Defensor, art. 54).
 * 28 standard MCQs; new topic `topic_constitucion_tema_2`.
 */
const TOPIC = 'topic_constitucion_tema_2';
const tema2g = seedItems.filter((item) => item.topic_id === TOPIC);
const batchIds = new Set(seedItemsTema2General.map((item) => item.id));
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

describe('Tema 2 General (derechos y deberes fundamentales) bank integrity', () => {
  test('T1: the bank holds the audited 28 items', () => {
    assert.equal(tema2g.length, 28, 'Tema 2 General must hold 28 items');
    assert.equal(batch.length, 28, 'seedItemsTema2General must export 28 items');
  });

  test('T2: unique contiguous id series item-t2g-1..28', () => {
    const ids = tema2g.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
    const numbers = ids.map((id) => Number(id.split('-').pop())).sort((a, b) => a - b);
    assert.equal(numbers[0], 1);
    assert.equal(numbers[numbers.length - 1], 28);
    numbers.forEach((value, i) => assert.equal(value, i + 1, `gap at ${i + 1}`));
  });

  test('T3: every item has four options, one key, rule statement and legal anchor', () => {
    for (const item of tema2g) {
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
    const failures = tema2g.flatMap((item) => {
      const leak = detectAnswerInStem(item as Partial<Item>);
      return leak.detected ? [`${item.id}: ${JSON.stringify(leak.leakedPhrases)}`] : [];
    });
    assert.deepEqual(failures, [], `Leaks:\n${failures.join('\n')}`);
  });

  test('T5: no stray non-Latin characters in authored text', () => {
    const stray = /[\u3040-\u30ff\u4e00-\u9fff\uf900-\ufaff\u0400-\u04ff]/;
    for (const item of tema2g) {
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
    for (const item of tema2g) {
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
    const failures = tema2g.flatMap((item) => {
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

  test('T9: every item is validated, anchored to a Tema 2 cluster and appended last', () => {
    for (const item of tema2g) {
      assert.equal(item.topic_id, TOPIC, `${item.id} wrong topic`);
      assert.equal(item.status, 'validated', `${item.id} must be practice-eligible`);
      assert.ok(item.cluster_id?.startsWith('cluster_t2g_'), `${item.id} needs a Tema 2 cluster`);
    }
    const tail = seedItems.slice(-batch.length).map((item) => item.id);
    assert.deepEqual(tail, batch.map((item) => item.id), 'Tema 2 General batch must be appended last');
  });

  test('T10: the batch covers the five clusters and the five confusion pairs', () => {
    const clusters = new Set(tema2g.map((item) => item.cluster_id));
    assert.equal(clusters.size, 5, `expected 5 clusters, found ${[...clusters].join(', ')}`);
    const pairs = new Set(tema2g.map((item) => item.confusion_pair_id).filter(Boolean));
    assert.deepEqual(
      [...pairs].sort(),
      [
        'pair_t2g_garantias_53_2_vs_53_3',
        'pair_t2g_seccion1_vs_seccion2',
        'pair_t2g_sindicacion_vs_huelga',
        'pair_t2g_suspension_colectiva_vs_individual',
        'pair_t2g_tutela24_vs_legalidad25',
      ],
      'the five audited confusion pairs must be exercised',
    );
  });

  test('T11: rigor-sensitive items keep their BOE anchors and corrected rules', () => {
    const byId = new Map(tema2g.map((item) => [item.id, item]));

    const detencion = byId.get('item-t2g-7')!;
    assert.match(detencion.legal_basis ?? '', /Art\. 17 CE/, 'detention must anchor art. 17 CE');
    assert.match(detencion.why_correct ?? '', /72 horas/, 'the key must keep the 72-hour maximum');

    const penados = byId.get('item-t2g-13')!;
    assert.match(penados.legal_basis ?? '', /Art\. 25 CE/, 'penados item must anchor art. 25 CE, not art. 24');
    assert.match(penados.why_correct ?? '', /trabajo remunerado/, 'the key must keep trabajo remunerado');
    assert.match(penados.why_correct ?? '', /Seguridad Social/, 'the key must keep Seguridad Social benefits');

    const discapacidad = byId.get('item-t2g-22')!;
    assert.match(discapacidad.legal_basis ?? '', /BOE-A-2024-3099/, 'art. 49 must cite the 2024 reform');
    assert.match(discapacidad.why_correct ?? '', /libertad e igualdad reales y efectivas/, 'the key must keep the current art. 49 wording');
    assert.doesNotMatch(discapacidad.why_correct ?? '', /disminuidos/, 'the repealed wording must not be the key rule');

    const suspensionIndividual = byId.get('item-t2g-28')!;
    assert.match(suspensionIndividual.legal_basis ?? '', /55\.2 CE/, 'individual suspension must anchor art. 55.2 CE');
    assert.match(suspensionIndividual.rule_statement ?? '', /Intervención judicial necesaria/, 'the key must keep the judicial control');
    assert.match(suspensionIndividual.why_correct ?? '', /no fija ninguna ampliación de 48 horas/, 'the +48 figure must stay out of the art. 55.2 rule');

    const suspensionColectiva = byId.get('item-t2g-27')!;
    assert.match(suspensionColectiva.rule_statement ?? '', /17\.3/, 'collective suspension must keep the 17.3 carve-out');
    assert.match(suspensionColectiva.why_correct ?? '', /solo en el estado de excepción/, 'the carve-out must be limited to excepción');
  });

  test('T12: no item encodes a deferred topic or a superseded deck wording as the key', () => {
    for (const item of tema2g) {
      assert.ok(!/LO 3\/1981|BOE-A-1981/.test(item.legal_basis ?? ''), `${item.id} anchors the Defensor development already covered in Tema 5G`);
      assert.ok(!/disminuidos/.test(item.rule_statement ?? ''), `${item.id} encodes the repealed art. 49 wording`);
      assert.ok(!/cuarenta y ocho horas/i.test(item.rule_statement ?? ''), `${item.id} encodes the +48 figure as art. 55.2 rule`);
      assert.ok(!/¿Cuál NO|¿Qué derecho.*no se recoge/i.test(item.stem), `${item.id} uses a buried or negative stem`);
    }
  });
});
