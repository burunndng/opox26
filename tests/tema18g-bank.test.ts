import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { seedItems } from '../server/seedData.ts';
import { seedItemsTema18General } from '../server/seedDataTema18General.ts';
import { detectAnswerInStem } from '../src/utils/learningDesignValidator.ts';
import type { Item } from '../src/types.ts';

/**
 * Tema 18 General lote 1 ("Impugnación y revisión de las resoluciones
 * administrativas") bank integrity. Authored from the 2026-12-10 class
 * (31-slide PDF in `GENERAL/Tema 18 general/` + transcript, resumen
 * `resumen clase 10-12-2026 T18G.txt`): recursos administrativos
 * (arts. 112-126 Ley 39/2015) y revisión de oficio (arts. 106-111),
 * verified against the consolidated Ley 39/2015 (BOE-A-2015-10565,
 * consulted 2026-12-15). The contencioso-administrativo block (Ley
 * 29/1998, slides 18-31) was NOT taught in this class and is deferred;
 * no item encodes a teacher slip (§7 of the resumen).
 * 24 standard MCQs; new topic `topic_procedimiento_tema_18`.
 */
const TOPIC = 'topic_procedimiento_tema_18';
const tema18g = seedItems.filter((item) => item.topic_id === TOPIC);
const batchIds = new Set(seedItemsTema18General.map((item) => item.id));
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

describe('Tema 18 General (impugnación y revisión) bank integrity', () => {
  test('T1: the bank holds the audited 24 items', () => {
    assert.equal(tema18g.length, 24, 'Tema 18 General must hold 24 items');
    assert.equal(batch.length, 24, 'seedItemsTema18General must export 24 items');
  });

  test('T2: unique contiguous id series item-t18g-1..24', () => {
    const ids = tema18g.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate ids');
    const numbers = ids.map((id) => Number(id.split('-').pop())).sort((a, b) => a - b);
    assert.equal(numbers[0], 1);
    assert.equal(numbers[numbers.length - 1], 24);
    numbers.forEach((value, i) => assert.equal(value, i + 1, `gap at ${i + 1}`));
  });

  test('T3: every item has four options, one key, rule statement and legal anchor', () => {
    for (const item of tema18g) {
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
    const failures = tema18g.flatMap((item) => {
      const leak = detectAnswerInStem(item as Partial<Item>);
      return leak.detected ? [`${item.id}: ${JSON.stringify(leak.leakedPhrases)}`] : [];
    });
    assert.deepEqual(failures, [], `Leaks:\n${failures.join('\n')}`);
  });

  test('T5: no stray non-Latin characters in authored text', () => {
    const stray = /[\u3040-\u30ff\u4e00-\u9fff\uf900-\ufaff\u0400-\u04ff]/;
    for (const item of tema18g) {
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
    for (const item of tema18g) {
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
    const failures = tema18g.flatMap((item) => {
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

  test('T9: every item is validated, anchored to a Tema 18 cluster and appended last', () => {
    for (const item of tema18g) {
      assert.equal(item.topic_id, TOPIC, `${item.id} wrong topic`);
      assert.equal(item.status, 'validated', `${item.id} must be practice-eligible`);
      assert.ok(item.cluster_id?.startsWith('cluster_t18g_'), `${item.id} needs a Tema 18 cluster`);
    }
    // Appended after every pre-existing bank; since 2026-12-15 the only
    // batch behind it is Tema 2 General (appended last of all).
    const start = seedItems.findIndex((item) => item.id === batch[0].id);
    assert.deepEqual(
      seedItems.slice(start, start + batch.length).map((item) => item.id),
      batch.map((item) => item.id),
      'Tema 18 General batch must stay contiguous in seedItems',
    );
    const after = seedItems.slice(start + batch.length);
    assert.ok(
      after.every((item) => item.topic_id === 'topic_constitucion_tema_2'),
      'only the later Tema 2 General batch may follow Tema 18 General',
    );
  });

  test('T10: the batch covers the five clusters and the five confusion pairs', () => {
    const clusters = new Set(tema18g.map((item) => item.cluster_id));
    assert.equal(clusters.size, 5, `expected 5 clusters, found ${[...clusters].join(', ')}`);
    const pairs = new Set(tema18g.map((item) => item.confusion_pair_id).filter(Boolean));
    assert.deepEqual(
      [...pairs].sort(),
      [
        'pair_t18g_alzada_vs_reposicion',
        'pair_t18g_expreso_vs_presunto',
        'pair_t18g_fin_via_1141_vs_1142',
        'pair_t18g_inadmision_vs_desestimacion',
        'pair_t18g_nulidad_vs_lesividad',
      ],
      'the five audited confusion pairs must be exercised',
    );
  });

  test('T11: rigor-sensitive items keep their BOE anchors and corrected rules', () => {
    const byId = new Map(tema18g.map((item) => [item.id, item]));

    const doble = byId.get('item-t18g-8')!;
    assert.match(doble.legal_basis ?? '', /24\.1/, 'doble silencio must anchor art. 24.1');
    assert.match(doble.legal_basis ?? '', /BOE-A-2015-10565/, 'must cite the consolidated BOE text');
    assert.match(doble.rule_statement ?? '', /segundo silencio/, 'the key must keep the segundo silencio rule');

    const suspension = byId.get('item-t18g-16')!;
    assert.match(suspension.legal_basis ?? '', /117\.1 y 117\.2/, 'suspensión must anchor art. 117.1-2');
    assert.match(suspension.why_correct ?? '', /no suspende/, '117.1 must keep the non-suspension rule');

    const lesividad = byId.get('item-t18g-22')!;
    assert.match(lesividad.legal_basis ?? '', /107\.2/, 'lesividad must anchor art. 107.2');
    assert.match(lesividad.why_correct ?? '', /se dictó/, 'the key must keep the 4-years-from-dictado rule');

    const competencia = byId.get('item-t18g-24')!;
    assert.match(competencia.legal_basis ?? '', /Art\. 111 LPAC/, 'competencia must anchor art. 111');
    assert.match(competencia.rule_statement ?? '', /presidente/, 'the key must keep the presidente split');
  });

  test('T12: lote 1 encodes no deferred LJCA block and no teacher slip', () => {
    for (const item of tema18g) {
      assert.ok(!/29\/1998|LJCA|19978/.test(item.legal_basis ?? ''), `${item.id} anchors the deferred LJCA block`);
      const text = [item.stem, item.rule_statement, item.why_correct, item.corrective_rule].join(' ');
      assert.ok(!/19978/.test(text), `${item.id} reproduces the slide typo 19978`);
    }
  });
});
