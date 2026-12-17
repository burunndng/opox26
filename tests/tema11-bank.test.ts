import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seedTopics, seedItems, seedClusters, seedConfusionPairs } from '../server/seedData.ts';
import { auditItemPedagogicalQuality } from '../src/utils/learningDesignValidator.ts';
import { classifyTopicBlock } from '../src/utils/topicBlocks.ts';

const id = 'topic_seguridad_social_tema_11';
const bank = seedItems.filter(i => i.topic_id === id);
test('T11E aparece en el bloque específico con doce grupos y referencias válidas', () => {
  assert.equal(seedTopics.find(t => t.id === id)?.status, 'active');
  assert.equal(classifyTopicBlock(id), 'especifico');
  const groups = seedClusters.filter(c => c.topic_id === id);
  assert.equal(groups.length, 12);
  assert.deepEqual(groups.map(c => bank.filter(i => i.cluster_id === c.id).length), [8,8,8,8,6,8,6,8,8,8,8,4]);
  for (const i of bank) {
    if (i.confusion_pair_id) assert.ok(seedConfusionPairs.some(p => p.id === i.confusion_pair_id && p.topic_id === id));
  }
});

test('T11E conserva claves, distractores, longitud y calidad tras ordenar opciones', () => {
  assert.equal(bank.length, 88);
  const keys = bank.map((item, index) => {
    assert.equal(item.id, 'item-t11-' + (index + 1));
    assert.equal(item.status, 'validated');
    assert.ok(item.legal_basis);
    assert.deepEqual(auditItemPedagogicalQuality(item).warnings, [], item.id);
    const options = item.options!;
    assert.equal(options.map(o => o.id).join(''), 'ABCD');
    assert.equal(new Set(options.map(o => o.text)).size, 4);
    const wrong = options.filter(o => !o.is_correct);
    assert.equal(wrong.length, 3);
    assert.equal(new Set(wrong.map(o => o.trap_type)).size, 3);
    const answer = options.find(o => o.is_correct)!;
    assert.equal(answer.id, item.correct_answer);
    assert.ok(answer.text.length <= 1.25 * wrong.reduce((s,o) => s + o.text.length,0)/3);
    return answer.id;
  });
  assert.deepEqual([... 'ABCD'].map(k => keys.filter(v => v === k).length), [22,22,22,22]);
  assert.doesNotMatch(keys.join(''), /(.)\1\1/);
});

test('T11E separa reforma, divorcio sin equiparación y reparto de orfandad absoluta', () => {
  const answer = (n: number) => bank[n-1].options!.find(o => o.is_correct)!.text;
  assert.equal(answer(27), '24 meses');
  assert.equal(answer(52), 'Opción entre derechos');
  assert.equal(answer(78), '46 %');
  assert.equal(answer(79), '20 %');
  assert.equal(answer(82), '118 %');
});
