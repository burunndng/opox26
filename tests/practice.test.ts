import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { isolateDataDir } from './helpers/isolation.ts';
import { db } from '../server/db.ts';
import { defaultDbPath, openDatabase } from '../server/sqlite/connection.ts';
import { loadAll } from '../server/sqlite/persist.ts';
import { seedItems } from '../server/seedData.ts';
import { PracticeRunner } from '../src/components/PracticeRunner.tsx';
import { examItem, examOptions, selectPractice, reinforce } from '../src/utils/practice.ts';
import { afterAnswer, answerFor, score, startPractice } from '../src/utils/practiceSession.ts';
import { memoryStats } from '../src/utils/memory.ts';
import { caseQuestions } from '../src/data/caseQuestions.ts';
import { familyCase } from '../src/data/familyCase.ts';
import { auditItemPedagogicalQuality } from '../src/utils/learningDesignValidator.ts';
import type { ActivityAttempt, Item, PracticeRequest } from '../src/types.ts';

isolateDataDir();
const bank = seedItems.filter(examItem);
const topic = 'topic_seguridad_social_tema_4';
const request: PracticeRequest = { kind: 'topic', limit: 20, topicIds: [topic] };
const attempt = (id: string, day = 1): ActivityAttempt => ({
  id: id + '-' + day,
  item_id: id,
  confidence: 3,
  correct: true,
  activity_type: 'cover_and_generate_mcq',
  created_at: new Date(2026, 1, day, 10).toISOString(),
});

test('coverage exhausts 95 MCQs in five blocks, independent of the daily allowance', () => {
  const drafts = db.getItems().filter(i => i.source === 'ai_draft');
  assert.ok(drafts.length > 0 && drafts.every(i => i.status === 'draft' && !examItem(i)));
  const attempts: ActivityAttempt[] = [];
  for (const n of [20, 20, 20, 20, 15]) {
    const { queue } = selectPractice(request, bank, attempts, [], [], 0);
    assert.equal(queue.length, n);
    for (const e of queue) {
      assert.equal(e.encounter, 0);
      assert.equal(bank.find((i) => i.id === e.id)?.topic_id, topic);
      attempts.push(attempt(e.id));
    }
  }
  assert.equal(new Set(attempts.map((a) => a.item_id)).size, 95);
  assert.equal(selectPractice({ ...request, limit: 0 }, bank, attempts, [], [], 0).queue.length, 95);
});

test('daily scope honours cap, suspension and due dates; exhausted queue stays empty', () => {
  const items = bank.slice(0, 5);
  const schedules = items.map((i) => ({ ...db.getReviewSchedule(i.id)! }));
  schedules[0].state = 'suspended';
  schedules[1].state = 'review';
  schedules[1].due_date = '2040-01-01T00:00:00Z';
  const attempts = items.slice(0, 2).map((i) => attempt(i.id));
  const daily: PracticeRequest = { kind: 'daily', limit: 20 };
  assert.equal(selectPractice(daily, items, attempts, schedules, [], 0).available, 0);
  assert.equal(selectPractice(daily, items, attempts, schedules, [], 2).available, 2);
  schedules[1].due_date = '2000-01-01T00:00:00Z';
  assert.deepEqual(
    selectPractice(daily, items, attempts, schedules, [], 0).queue.map((x) => x.id),
    [items[1].id],
  );
});

test('mixed practice defaults to touched topics, honours explicit scopes and excludes drafts', () => {
  const items = bank.filter((i) => [topic, bank[0].topic_id].includes(i.topic_id));
  const mixed: PracticeRequest = { kind: 'mixed', limit: 0 };
  assert.equal(selectPractice(mixed, items, [], [], [], 15).queue.length, 0);
  const touched = [attempt(items[0].id)];
  const only = selectPractice(mixed, items, touched, [], [], 15).queue;
  assert.ok(
    only.length && only.every((e) => items.find((i) => i.id === e.id)?.topic_id === items[0].topic_id),
  );
  assert.equal(
    selectPractice(
      { ...mixed, includeUntouched: true },
      [...items, { ...items[0], status: 'draft' }],
      touched,
      [],
      [],
      15,
    ).total,
    items.length,
  );
});

test('stable ordering on reload, changed key positions over successive encounters', () => {
  for (const q of bank.slice(0, 30)) {
    let prev = -1;
    for (let i = 0; i < 15; i++) {
      const current = examOptions(q, i);
      assert.deepEqual(current, examOptions(q, i));
      const key = current.findIndex((o) => o.is_correct);
      assert.notEqual(key, prev);
      assert.equal(current[key].id, q.correct_answer);
      prev = key;
    }
  }
});

test('visible article leak is hidden until feedback and a retry is separately scored', () => {
  const item = bank.find((i) => i.id === 'item-t4g-4')!;
  const session = startPractice(
    request,
    selectPractice({ kind: 'topic', limit: 10 }, [item], [], [], [], 10),
    'Test',
  );
  const render = (initial: typeof session) =>
    renderToStaticMarkup(
      React.createElement(PracticeRunner, {
        initial,
        bank: new Map([[item.id, item]]),
        exit() {},
        onBusy() {},
        async launch() {},
      }),
    );
  assert.ok(!render(session).includes(item.legal_basis));
  const blank = answerFor(session, item, 0, 10);
  const updated = afterAnswer(session, blank);
  assert.ok(render(updated).includes(item.legal_basis));
  assert.equal(updated.waiting.length, 1);
  const next = JSON.parse(
    JSON.stringify({
      ...updated,
      queue: [...updated.queue, ...updated.waiting],
      index: 1,
      feedback: false,
      waiting: [],
      selected: item.correct_answer,
    }),
  );
  const saved = afterAnswer(next, answerFor(next, item, 3, 200));
  assert.equal(saved.log[1].context, 'reinforcement');
  assert.equal(score(saved.log.filter((a) => a.context !== 'reinforcement')).net, 0);
  assert.equal(saved.waiting.length, 0);
});

test('automatic repeat has five intervening items and cannot reproduce itself', () => {
  const queue = bank.slice(0, 8).map((i) => ({ id: i.id, encounter: 0 }));
  const first = reinforce(queue, 0, []);
  assert.equal(first.queue[6].id, queue[0].id);
  assert.equal(reinforce(first.queue, 6, []).queue.length, 9);
  assert.equal(reinforce(queue, 7, []).waiting.length, 1);
});

test('ten same-day hits cannot graduate; assisted and uncertain hits are due next day', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 2, 28, 21).getTime() });
  const item = bank[15];
  const answer = {
    item_id: item.id,
    activity_type: item.item_type,
    correct: true,
    confidence: 3 as const,
    was_interleaved: true,
  };
  for (let i = 0; i < 10; i++) db.recordAttempt(answer);
  assert.equal(db.getReviewSchedule(item.id)!.consecutive_correct_sessions, 1);
  for (const partial of [{ used_hint: true }, { confidence: 1 as const }]) {
    const res = db.recordAttempt({ ...answer, ...partial });
    assert.equal(res.schedule.consecutive_correct_sessions, 0);
    assert.equal(new Date(res.schedule.due_date).getDate(), 29);
    assert.equal(new Date(res.schedule.due_date).getHours(), 0);
    assert.equal(res.schedule.state, 'learning');
  }
});

test('same-day correction does not repair a confident error; two later days do', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2026, 1, 10, 12).getTime() });
  const item = bank[16];
  const answer = {
    item_id: item.id,
    activity_type: item.item_type,
    correct: true,
    confidence: 3 as const,
    was_interleaved: true,
  };
  const err = db.recordAttempt({ ...answer, correct: false }).errorLog!;
  db.recordAttempt({ ...answer, context: 'reinforcement' });
  assert.equal(err.status, 'open');
  for (const expected of ['repairing', 'repaired']) {
    t.mock.timers.tick(86400000);
    db.recordAttempt(answer);
    assert.equal(err.status, expected);
  }
  assert.notEqual(db.getReviewSchedule(item.id)!.state, 'graduated');
});

test('retention separates first delayed recall, variants, repeated errors and assistance', () => {
  const items = bank.filter((i) => i.rule_family_id === 't11-orfandad-incremento');
  const [a, b] = items;
  const stats = memoryStats(
    items,
    [
      { ...attempt(a.id), correct: false },
      { ...attempt(a.id, 9), correct: false },
      { ...attempt(a.id, 9), context: 'reinforcement' },
      attempt(b.id, 10),
      { ...attempt(b.id, 19), used_hint: true },
    ],
    [],
  );
  assert.deepEqual(
    [stats.tested, stats.retained, stats.persistent, stats.seen, stats.transferred],
    [1, 0, 1, 2, 1],
  );
});

test('case mistakes join the repair queue; session context and rule families survive SQLite reload', () => {
  const item = caseQuestions[0];
  const a = {
    item_id: item.id,
    session_id: 'demo-case',
    context: 'case' as const,
    activity_type: item.item_type,
    correct: false,
    confidence: 3 as const,
  };
  const result = db.recordAttempt(a);
  assert.equal(result.errorLog?.topic_id, item.topic_id);
  const acknowledged_at = new Date().toISOString();
  db.updateErrorLog(result.errorLog!.id, { acknowledged_at });
  const conn = openDatabase(defaultDbPath());
  try {
    const restored = loadAll(conn)!;
    const saved = restored.activityAttempts.find((x) => x.id === result.attempt.id)!;
    assert.equal(saved.session_id, a.session_id);
    assert.equal(saved.context, 'case');
    const error = restored.errorLogs.find(e => e.id === result.errorLog!.id)!;
    assert.equal(error.acknowledged_at, acknowledged_at);
    assert.equal(error.status, 'open');
    assert.equal(error.user_explanation, undefined);
    assert.ok(restored.items.find((i) => i.id === 'item-t11-78')?.rule_family_id);
    assert.equal(
      selectPractice(
        { kind: 'weak', limit: 10 },
        caseQuestions,
        restored.activityAttempts,
        restored.reviewSchedules,
        restored.errorLogs,
        0,
      ).queue[0].id,
      item.id,
    );
    const c = familyCase(new Map(restored.items.map((i) => [i.id, i])))!;
    assert.equal(new Set(c.questions.map((q) => q.id)).size, 15);
  } finally {
    conn.close();
  }
});

test('review detects order-dependent distractors and copied feedback', () => {
  const item: Item = {
    ...bank[0],
    options: bank[0].options!.map((o) =>
      o.is_correct ? o : { ...o, text: 'Todas las anteriores', explanation: 'Misma razón' },
    ),
  };
  const rules = auditItemPedagogicalQuality(item).warnings.map((w) => w.rule);
  assert.ok(rules.includes('position_reference') && rules.includes('repeated_reason'));
});

test('deferred case stores every response once, keeps blanks separate and never inserts corrections', () => {
  const cases = familyCase(new Map(bank.map((i) => [i.id, i])))!;
  const queue = cases.questions.map((q) => ({ id: q.id, encounter: 0 }));
  const block = { queue, mixed: false, available: 15, total: 15, unseen: 15, due: 0 };
  let run = {
    ...startPractice({ kind: 'topic', limit: 0 }, block, cases.title),
    caseId: cases.id,
    deferred: true,
  };
  for (let n = 0; n < 15; n++) {
    const item = bank.find((q) => q.id === queue[n].id)!;
    run.selected =
      n < 8 ? item.correct_answer : n < 12 ? item.options!.find((o) => !o.is_correct)!.id : undefined;
    const answer = answerFor(run, item, 2, 100);
    assert.equal(answer.context, 'case');
    run = JSON.parse(JSON.stringify(afterAnswer(run, answer)));
    assert.equal(run.feedback, false);
    assert.equal(run.index, n + 1);
  }
  assert.equal(new Set(run.log.map((a) => a.id)).size, 15);
  assert.deepEqual(score(run.log), { correct: 8, wrong: 4, blanks: 3, net: 7 });
  assert.equal(run.waiting.length, 0);
  assert.equal(run.queue.length, 15);
});

test('optional recall hides all alternatives from the first question and resets for the next one', () => {
  const choices = bank.slice(0, 2);
  const req: PracticeRequest = { kind: 'topic', limit: 10, covered: true };
  const run = startPractice(req, selectPractice(req, choices, [], [], [], 0), 'Test');
  const current = choices.find((q) => q.id === run.queue[0].id)!;
  const html = renderToStaticMarkup(
    React.createElement(PracticeRunner, {
      initial: run,
      bank: new Map(choices.map((i) => [i.id, i])),
      exit() {},
      onBusy() {},
      async launch() {},
    }),
  );
  assert.ok(html.includes('Mostrar opciones'));
  assert.ok(!html.includes('practice-option'));
  run.generated = 'Mi respuesta';
  run.selected = current.correct_answer;
  const saved = afterAnswer(run, answerFor(run, current, 2, 100));
  assert.equal(saved.log[0].generated_answer_before_options, 'Mi respuesta');
  assert.equal(saved.generated, undefined);
  assert.equal(saved.covered, true);
});
