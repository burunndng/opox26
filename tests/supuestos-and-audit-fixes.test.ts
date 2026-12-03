import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { SUPUESTOS_PRACTICOS } from '../src/data/supuestosPracticos.ts';
import { getTopicBadge } from '../src/utils/topicBadge.ts';
import { computeTopicStats } from '../src/utils/topicStats.ts';
import { seedTopics, seedItems, seedClusters, seedConfusionPairs } from '../server/seedData.ts';
import type { ReviewSchedule } from '../src/types.ts';

describe('Audit remediation integrity guards', () => {
  test('Supuestos Prácticos have complete dossiers, 4-option single-key questions, and legal bases', () => {
    assert.ok(SUPUESTOS_PRACTICOS.length >= 2, 'at least 2 Supuestos Prácticos must be seeded');
    for (const c of SUPUESTOS_PRACTICOS) {
      assert.ok(c.dossier_paragraphs.length >= 2, `${c.id} needs dossier paragraphs`);
      assert.ok(c.key_facts.length >= 3, `${c.id} needs structured key facts`);
      assert.ok(c.questions.length >= 10, `${c.id} must contain at least 10 linked questions`);
      for (const q of c.questions) {
        assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
        assert.equal(
          q.options.filter((o) => o.is_correct).length,
          1,
          `${q.id} must have exactly 1 correct option`
        );
        assert.ok(q.legal_basis.trim().length > 0, `${q.id} needs legal_basis`);
        assert.ok(q.why_correct.trim().length > 0, `${q.id} needs why_correct`);
        assert.ok(q.corrective_rule.trim().length > 0, `${q.id} needs corrective_rule`);
        for (const opt of q.options.filter((o) => !o.is_correct)) {
          assert.ok(opt.explanation?.trim(), `${q.id}/${opt.id} distractor needs explanation`);
        }
      }
    }
  });

  test('Every seeded topic resolves to a specific subject badge with proper Spanish orthography', () => {
    for (const t of seedTopics) {
      const badge = getTopicBadge(t);
      assert.notEqual(badge.subject, 'Temario', `${t.id} should not fall back to generic "Temario"`);
      assert.ok(!badge.label.includes('Especifico'), `${t.id} badge must use accented "Específico"`);
    }
  });

  test('Temas 15 and 16 have 0 empty why_correct / corrective_rule and 100% cluster assignment', () => {
    const t15t16 = seedItems.filter((i) => i.topic_id === 'topic_tema15' || i.topic_id === 'topic_tema16');
    assert.ok(t15t16.length >= 150);
    for (const item of t15t16) {
      assert.ok(item.why_correct?.trim(), `${item.id} must have non-empty why_correct`);
      assert.ok(item.corrective_rule?.trim(), `${item.id} must have non-empty corrective_rule`);
      assert.ok(item.cluster_id, `${item.id} must have cluster_id`);
    }
    assert.equal(
      seedClusters.filter((c) => !c.topic_id).length,
      0,
      'no seeded cluster should have undefined topic_id'
    );
    assert.equal(
      seedConfusionPairs.filter((p) => !p.topic_id).length,
      0,
      'no seeded confusion pair should have undefined topic_id'
    );
  });

  test('computeTopicStats uses real ReviewSchedules when supplied and excludes draft items', () => {
    const topicId = seedTopics[0].id;
    const sample = seedItems.filter((i) => i.topic_id === topicId).slice(0, 3);
    const withDraft = [...sample, { ...sample[0], id: 'draft-item-ignored', status: 'draft' as const }];
    const schedules: ReviewSchedule[] = [
      {
        id: 's1',
        item_id: sample[0].id,
        state: 'graduated',
        due_date: new Date().toISOString(),
        interval_days: 21,
        ease_factor: 2.5,
        stability: 5,
        difficulty: 3,
        lapses: 0,
        consecutive_correct_sessions: 3,
        formats_completed: ['cover_and_generate_mcq'],
        priority_score: 10,
      },
    ];
    const stats = computeTopicStats(withDraft, [], [], topicId, schedules);
    assert.equal(stats.total, 3, 'draft items must not inflate practice total');
    assert.equal(stats.graduated, 1, 'graduated count must match ReviewSchedule state');
  });
});
