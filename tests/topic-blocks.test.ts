import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyTopicBlock,
  resolveTopicBlock,
  splitTopicsByBlock,
} from '../src/utils/topicBlocks.ts';
import { getTopicBadge } from '../src/utils/topicBadge.ts';

const seededIds = [
  'topic_seguridad_social_tema_7',
  'topic_constitucion_tema_1',
  'topic_seguridad_social_tema_3',
  'topic_seguridad_social_tema_8',
  'topic_tema15',
  'topic_seguridad_social_tema_8_ip',
  'topic_tema16',
  'topic_constitucion_tema_3',
  'topic_seguridad_social_tema_9',
  'topic_seguridad_social_tema_4',
  'topic_seguridad_social_tema_10',
  'topic_seguridad_social_tema_11',
  'topic_constitucion_tema_4',
  'topic_constitucion_tema_5',
  'topic_procedimiento_tema_17',
];

describe('topic blocks', () => {
  test('classifies all seeded topics into 7 general and 8 specific', () => {
    const general = seededIds.filter((id) => classifyTopicBlock(id) === 'general');
    const specific = seededIds.filter((id) => classifyTopicBlock(id) === 'especifico');
    assert.equal(general.length, 7);
    assert.equal(specific.length, 8);
    assert.deepEqual(general, [
      'topic_constitucion_tema_1',
      'topic_tema15',
      'topic_tema16',
      'topic_constitucion_tema_3',
      'topic_constitucion_tema_4',
      'topic_constitucion_tema_5',
      'topic_procedimiento_tema_17',
    ]);
    assert.deepEqual(specific, [
      'topic_seguridad_social_tema_7',
      'topic_seguridad_social_tema_3',
      'topic_seguridad_social_tema_8',
      'topic_seguridad_social_tema_8_ip',
      'topic_seguridad_social_tema_9',
      'topic_seguridad_social_tema_4',
      'topic_seguridad_social_tema_10',
      'topic_seguridad_social_tema_11',
    ]);
  });

  test('splits topics without duplicates and defaults custom IDs to general', () => {
    const topics = seededIds.map((id) => ({ id })).concat([{ id: 'mi_tema_custom' }]);
    const split = splitTopicsByBlock(topics);
    assert.equal(split.general.length, 8);
    assert.equal(split.especifico.length, 8);
    assert.equal(split.general.at(-1)?.id, 'mi_tema_custom');
    assert.equal(new Set([...split.general, ...split.especifico].map((t) => t.id)).size, topics.length);
  });

  test('badges agree with the classifier', () => {
    for (const id of seededIds) {
      const badge = getTopicBadge({ id });
      if (classifyTopicBlock(id) === 'especifico') {
        assert.equal(badge.block, 'Específico', id);
        assert.equal(badge.marker, 'ES', id);
      } else {
        assert.equal(badge.block, undefined, id);
        assert.equal(badge.marker, '', id);
      }
    }
  });

  test('resolves the initial block from current value', () => {
    const topics = seededIds.map((id) => ({ id }));
    assert.equal(resolveTopicBlock('all', topics), 'general');
    assert.equal(resolveTopicBlock('__new__', topics), 'general');
    assert.equal(resolveTopicBlock('unknown-id', topics), 'general');
    assert.equal(resolveTopicBlock('topic_seguridad_social_tema_4', topics), 'especifico');
    assert.equal(resolveTopicBlock('topic_constitucion_tema_5', topics), 'general');
  });
});
