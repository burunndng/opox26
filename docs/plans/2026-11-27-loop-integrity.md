# Plan — Loop integrity: make the cognitive machinery true

**Date:** 2026-11-27
**Baseline revision:** `879859f` (phase 0 shadow instrumentation committed)
**Scope:** repair defects that make the SRS / error / analytics loop *claim* something it does not
do. No new product surface, no framework changes, no mock exams.
**Status:** phase 0 (shadow decisions) committed in `879859f`; batches B1–B6 remain proposals pending owner go-ahead.

---

## 0. Decisions (owner, 2026-11-27)

| # | Decision | Consequence |
|---|---|---|
| **D1** | **Never hard-delete content.** Archiving is the only removal path. | `DELETE /api/topics/:id` becomes archive; a one-time migration rescues already-orphaned items. See B2.3. |
| **D2** | **Implement the trap-classification step** (spec §9.3 step 9) rather than dropping E10–E20. | The picker *is* the E15–E20 channel — those six codes already exist verbatim as `TrapType`. See B5. |

Rationale for D2: `TrapType` already contains `wrong_legal_object`, `wrong_start_date`,
`wrong_competent_body`, `overbroad_statement`, `hyper_narrow_statement` and `true_but_irrelevant` —
exactly E15–E20. The taxonomy was never unimplementable; the UI step was simply never built, so
`trap_selected_by_user` is dead and the trap-level analytics have no input.

---

## 1. Verified baseline (measured, not claimed)

| Check | Result |
|---|---|
| `npm run lint` | clean, exit 0 |
| `npm test` | **428 / 428, 55 suites**, 0 fail, ~11 s |
| `npm run build` | OK (bundle 1.28 MB; non-blocking chunk warning) |
| Seed bank | 787 items / **793 eligible**, 14 topics, 101 chunks, 98 clusters, 85 pairs, 239 atoms, 0 duplicate ids |
| Live `data/oposilab.db` | **648 items** — 139 behind the seed bank |

The app is structurally sound. Every finding below is a place where a documented behaviour is
not what the code does.

---

## 2. Findings and evidence

### P0.1 — SRS interval explodes (double exponential)

`server/db.ts:854` grows `stability` on every success, and `:865` then multiplies the interval by
`2.2 × stability`. Both compounds. Driving `recordAttempt` nine times on one item:

```
n:      1    2    3     4     5      6      7       8       9
days:   1    4    13    50    221    1125   6584    44309   342922
```

An item answered correctly eight times is scheduled for the year **2148**. `scheduler.ts:33`
already implements the correct retrievability curve `R(t,S) = (1 + 0.2335·t/S)^-0.5`; the
scheduler is fine. The defect is that stability is used as a *multiplier* on an interval that is
itself already exponential, with no ceiling.

### P0.2 — A confident-wrong item can never graduate

`server/db.ts:909-915` advances an error log only when `status === 'open'` → sets `'repairing'`.
Nothing ever promotes `'repairing'` → `'repaired'`, because the lookup filters on `'open'`.
`src/utils/repairRouting.ts:37` treats `'repairing'` as **blocking graduation**. Probe
(wrong at confidence 3, then four correct with 2 formats, interleaved):

```
after wrong(c3)  state=learning   errors=[E8/open]
after correct1   state=review     errors=[E8/repairing]
after correct4   state=review     errors=[E8/repairing]   ← permanently blocked
```

The item the candidate got most wrong is the one that can never be rehabilitated — the exact
inverse of the product thesis.

### P1.1 — Metadata orphans break topic filtering and 153 items' analytics

* 15 clusters and 22 confusion pairs have `topic_id: null` (all Tema 7). `ItemBank.tsx:108`
  filters `clusters.filter(c => c.topic_id === selectedTopicId)` → the cluster filter is **empty
  for the largest bank** (100 items).
* `topic_tema15` (76) and `topic_tema16` (77): **0 items carry `cluster_id`, 0 carry
  `confusion_pair_id`**. 153 items therefore never participate in cluster heatmaps, the
  ≤2-consecutive-cluster interleaving constraint, or the Duelo selector.

`seed-integrity` F8–F9 check referential existence but never topic **ownership**, so both classes
of drift pass green.

### P1.2 — 150 feedback fields are empty

94 MCQs have an empty `why_correct` (Tema 16: 58, Tema 15: 36) and 56 an empty
`corrective_rule`. `ActivityRunner.tsx:3261-3298` renders those blocks unconditionally, so
feedback shows empty sections. Explanatory feedback is the product's core claim.

### P1.3 — Topic deletion orphans items

`server/db.ts:516-524` removes only the topic row. Verified live: create topic → create item →
delete topic → **1 orphan item**, still counted by `getDueStats` (794) and unreachable from any
topic filter. Hard-deleted by D1.

### P2.1 — `topicBadge` mislabels 7 of 14 topics

Only 7 ids are matched; the rest fall back to the generic `"Temario"`:

```
constitucion_tema_3 · seguridad_social_tema_9 · seguridad_social_tema_4 · seguridad_social_tema_10
constitucion_tema_4 · constitucion_tema_5 · procedimiento_tema_17   →   "Temario"
```

The badge exists specifically so bloque general vs. específico is never ambiguous.

### P2.2 — "Pendientes hoy" conflates new and review

`SchedulingEngine.getDueStats` counts `due_date <= now` including `state: 'new'`. Fresh database
reads `dueToday: 1, newItems: 793`; within 13 h of first boot it reads 793, and `StudySetup`
renders that as *"Tienes 793 preguntas pendientes de repaso"*.

### P2.3 — "Estudio guiado" is empty for 4 topics

`MicroLessonRunner` reads `source_chunks`. Tema 4, Tema 10, Tema 15 and Tema 16 have **zero
chunks**, so the mode opens onto nothing.

### P2.4 — `byAtomType` heatmap is dead code

`analytics.ts:189-195` looks up `atomTypes` (keyed by *atom* id) with an *item* id → always
`undefined`. Not rendered today; fix the join or delete it.

### P2.5 — Spec §9.3 step 9 is not implemented

`ActivityRunner.tsx:342-343` declares `selectedTrapType` / `selectedErrorCode`, resets them to
`null` on every item change, and never reads them. Therefore `trap_selected_by_user` is always
empty. Separately, `types.ts` declares E1–E20 but the scorer emits only E1, E3, E4, E5, E6, E7,
E8, E9. E13 (generated wrong, selected correct) is plain unreachable, and E14 (generated correct,
selected wrong) is collapsed into E3 at `evaluateItem.ts:218`.

### P3 — Documentation and guard drift

| File | Says | Reality |
|---|---|---|
| `README.md:25` | "los trece temas" | catorce temas (fixed) |
| `CODEBASE.md:26,55` | 384/51, 35 files, 640/646, HEAD `97f3143` | 428/55, 39 files, 787/793, `879859f` (fixed) |
| `implementation_plan.md:154` | 358/358 en 48 suites, 542/548 | 428/55, 787/793 (fixed) |

`doc-freshness` X1–X3 guarded README + ACCEPTANCE + R1 only; X4 now guards `CODEBASE.md` and
plan §1.13, X5 guards the agent briefs.

---

## 3. Work batches

Each batch is independent, reviewable, and ends green on its own. Verification for every batch:
`npm run lint` → `npm test` → `npm run build`; then sync any test-count claim in
`README.md`, `docs/ACCEPTANCE.md` and `.opencode/agent/oposilab-guardian.md` (guarded by
`doc-freshness` X2) in the **same** commit.

### B1 — Make the scheduler true (P0.1, P0.2)

**Files:** `server/db.ts`, `src/utils/repairRouting.ts`, `tests/srs-interval.test.ts` (new),
`tests/srs-graduation.test.ts`.

**Work**
1. Separate the two growth terms. Stability modulates a *multiplier*, it does not multiply the
   interval: `interval = clamp(round(interval × ease × f(stability)), 1, MAX_INTERVAL_DAYS)` with
   `MAX_INTERVAL_DAYS = 365` and `f` a bounded, monotone function of stability. Keep the existing
   `review`/`graduated` branches in spirit; keep hint damping (`≤ 2 d`) exactly as is.
2. Give `ErrorLog.status` one owner: `open → repairing` (1 unassisted correct) →
   `repaired` (2 unassisted corrects), evaluated on every correct attempt regardless of the
   current status. Never regress `repaired`/`mastered`.
3. `isBlockedFromGraduation` blocks only `open` (and `repairing` **only** while
   `confidence === 3` **and** the item still has < 2 unassisted corrects) — a state that is now
   reachable.

**Acceptance**
* `tests/srs-interval.test.ts`: intervals are strictly non-decreasing for n = 1…20, never exceed
  `MAX_INTERVAL_DAYS`, and never grow more than 2.5× the previous interval.
* `tests/srs-graduation.test.ts` G5 (new): the P0.2 probe must end `state === 'graduated'` with
  `error.status === 'repaired'`.
* Existing G1–G4 and `oposilab.test.ts` 9 unchanged and green.

**Risk:** intervals shorten for real users → more items due. Acceptable and correct; note it in the
commit body. No data migration needed (schedules self-heal on next attempt).

---

### B2 — Truth in the UI (P2.1, P2.2, P1.3/D1)

**Files:** `src/utils/topicBadge.ts`, `server/scheduler.ts`, `server/db.ts`, `src/App.tsx`,
`src/components/StudySetup.tsx`, `src/components/Dashboard.tsx`,
`src/components/ContentStudio.tsx`, `src/api.ts`, `src/schemas/index.ts`,
`tests/topic-badges.test.ts` (new), `tests/topic-archive.test.ts` (new), `AGENTS.md`.

**Work**
1. **Badges.** Match on id prefix (`constitucion_`, `seguridad_social_`, `procedimiento_`,
   `tema15`, `tema16`) instead of seven literal ids. Keep `block: 'Especifico'` for the
   específico banks. Unknown ids keep the generic label.
2. **Due stats.** Split the counter: `dueReviews` (non-`new` schedules with `due_date <= now`) and
   `newAvailable` (remaining daily allowance). `StudySetup` renders reviews and new separately;
   `Dashboard` header shows reviews. Keep the existing `DueStats` fields for compatibility and add
   the two new ones.
3. **Archive, never delete (D1).**
   * `LocalDatabase.archiveTopic(id)` → `status: 'archived'`, `updated_at` bumped; returns the
     affected item count. `getTopics({ includeArchived })` defaults to excluding archived.
   * `DELETE /api/topics/:id` → archive, respond `{ archived: true, itemCount }`. No rows removed.
   * Content Studio gains an **"Archivados"** disclosure (list + restore). Restoring sets
     `status: 'active'`.
   * **One-time migration** `rescueOrphanItems()`: any item whose `topic_id` has no topic row is
     re-homed to an archived topic `topic_archived_orphans`
     ("(Archivados) Ítems sin tema — recuperados"). Nothing is deleted; the 2 live orphans
     (`item-1790202853148-bb87t`, `item-1790202926343-ej208`) become visible and inspectable.
   * Add to `AGENTS.md` → *Hard constraints*: **"Content is never hard-deleted; use
     `archiveTopic`/`status: archived`."**

**Acceptance**
* `tests/topic-badges.test.ts`: every seeded topic yields a label other than `"Temario"`; the six
  constitutional/administrative banks map to their subject.
* `tests/topic-archive.test.ts`: archive hides the topic from `getTopics()` and from the study
  selector, keeps every item and attempt, is restorable, and leaves zero items without a topic
  row.
* `tests/eligibility.test.ts` E3 still green after the `DueStats` split.

---

### B3 — Seed metadata integrity (P1.1)

**Files:** `server/seedData.ts` (Tema 7 metadata), `server/seedDataTema15Extra.ts` or a new
`server/seedDataTema15Clusters.ts`, `tests/seed-integrity.test.ts`.

**Work**
1. Backfill `topic_id` on the 15 orphan clusters and 22 orphan pairs (Tema 7).
2. Give Tema 15 and Tema 16 items `cluster_id`/`confusion_pair_id`. Both banks already describe
   their blocks in prose in `implementation_plan.md` §1.14/§1.16–§1.17 — derive ~6 clusters and
   ~5 pairs per topic from those headings, then attach every item (no item left unclustered).
3. Extend `seed-integrity`:
   * **F13:** every cluster/pair has a `topic_id` that resolves to a registered topic.
   * **F14:** for every item with a `cluster_id`, the cluster's `topic_id` equals the item's
     `topic_id` (same for pairs). This is the guard that would have caught P1.1.

**Acceptance:** F13–F14 green; `seed-reconcile` R1 unchanged at 793; topic heatmaps non-empty for
all 14 topics.

**Risk:** editing `seedData.ts` metadata re-runs the boot merge. Cluster/pair sync only fills
missing `topic_id` (`db.ts:167-190`), so existing rows are updated additively — verify with the
two-boot probe pattern already used by `seed-reconcile`.

---

### B4 — Feedback completeness (P1.2)

**Files:** `server/seedDataTema15Extra.ts`, `server/seedDataTema15.ts`,
`tests/seed-integrity.test.ts`, `docs/CONTENT-COVERAGE.md`.

**Work**
1. Author the missing `why_correct` (94) and `corrective_rule` (56) in Spanish, each anchored to
   the BOE article already in the item's `legal_basis`. No new items, no key changes, no option
   edits — this batch must not move any count.
2. Add **F15:** every practice-eligible item has non-empty `why_correct` and `corrective_rule`.
   This is the guard that makes the gap non-recurring.

**Acceptance:** F15 green; R1 still 793; item-by-item diff shows only those two fields.

**Sequencing note:** this is the largest batch by volume and the least risky. It can run in
parallel with B3 by a second worker; both touch `seedDataTema15*.ts`, so serialise the file or
split B3's T15 clusters into its own file.

---

### B5 — Close the taxonomy (P2.5, D2)

**Files:** `src/components/ActivityRunner.tsx`, `src/scoring/evaluateItem.ts`, `server.ts`,
`src/api.ts`, `src/utils/analytics.ts`, `src/types.ts`, `tests/trap-classification.test.ts` (new).

**Work**
1. **Trap picker (step 9).** After an incorrect answer reaches `feedback`, render
   "¿En qué trampa caíste?" listing the `trap_type` of the **distractors only** (2 659 options
   already carry one; 2 206 also carry `condition_if_correct`). Selecting one:
   * writes `trap_selected_by_user` on the attempt,
   * writes `trap_type` on the linked `ErrorLog`,
   * is skippable (no trap selection must not block progression).
   Because the attempt is persisted *before* feedback, add `PATCH /api/attempts/:id/trap`
   (Zod-validated, idempotent, **no SRS recompute** — scheduling stays where it is).
2. **Emission map.** Wire the codes that have a real signal, and document the rest:

   | Code | Source of truth |
   |---|---|
   | E13 | `!generativeMatch && correct` (cover-and-generate) — currently unreachable |
   | E14 | `generativeMatch && !correct` — currently mis-labelled E3 at `evaluateItem.ts:218` |
   | E10 | pacing budget expired (`pacingTimeLeft === 0`) |
   | E11 | selected distractor's `trap_type === 'familiar_wording_trap'` |
   | E12 | selection changed after first choice (track first selection) |
   | E15–E20 | **the trap picker** (already `TrapType` values) |
   | E2 | self-report only — leave unreachable and say so in `types.ts` |

3. Delete the dead `selectedErrorCode` state (never written); keep `selectedTrapType` and make it
   real.
4. **P2.4:** fix `byAtomType` to join item → cluster → atoms, or delete it. Prefer delete: the
   cluster heatmap already carries the signal.

**Acceptance**
* `tests/trap-classification.test.ts`: E13/E14 matrix (4 quadrants), E10 on expiry, E11 from
  distractor metadata, E12 on change; trap picker writes only to the attempt + error log and
  leaves `interval_days`/`stability` byte-identical.
* Confusion matrices in `analytics.ts` now receive non-empty `trap_type`.
* `types.ts` carries a comment naming E2 as deliberately unreachable.

**Risk:** the picker adds a click to every wrong answer. Mitigation: it is optional, collapsed
behind one line, and only rendered when the item's distractors actually carry trap metadata.

---

### B6 — Docs and guard rails (P3)

**Files:** `README.md`, `CODEBASE.md`, `implementation_plan.md`, `docs/ACCEPTANCE.md`,
`tests/doc-freshness.test.ts`, `docs/sessions/2026-11-27-loop-integrity.md` (new).

**Work**
1. Reconcile every count to the post-B5 measurement; fix "trece temas" → catorce.
2. Rewrite `CODEBASE.md` from the new HEAD (it is a discovery snapshot, not history).
3. Refresh `implementation_plan.md` §1.13 to the current baseline and add a §1.24 for this cycle.
4. Extend `doc-freshness`:
   * **X4:** `CODEBASE.md` test-count and item-count claims agree with README.
   * **X5:** the §1.13 baseline agrees with README.
5. Add `docs/CONTENT-COVERAGE.md` Tier B entries for everything deferred here.
6. Session diary entry for the cycle.

**Acceptance:** X1–X5 green; `grep` for stale numbers returns only genuinely historical lines
(which the guards must be told to skip explicitly).

---

## 4. Deferred (record in `docs/CONTENT-COVERAGE.md` Tier B)

| Item | Why |
|---|---|
| Live DB is 139 items behind the seed bank | Not a code defect. Run once with `OPOSILAB_DATA_DIR` to preview the boot merge; document the resulting count jump. |
| E2 ("knew but forgot under pressure") | No signal that is not self-report; deliberately unreachable. |
| Playwright E2E | Still out of scope; criteria 7–14 stay code-verified. |
| Tema 5 parte 2 / Tema 17 lote 2 | Already tracked in Tier B; untouched here. |

---

## 5. Non-goals (unchanged)

No full mock exams · no framework migration · no new dependencies · no AI required · content
never hard-deleted · AI/heuristic output stays `draft` until human validation.

---

## 6. Recommended order

```
B1  scheduler truth        ← foundation; every other metric is measured against it
B2  UI truth + archive     ← small, visible, closes the data-loss risk
B3  seed metadata          ← unblocks T15/T16 analytics
B5  taxonomy               ← highest pedagogical leverage per line
B4  feedback content       ← volume; parallelisable with B3
B6  docs                   ← last, so the counts are final
```
