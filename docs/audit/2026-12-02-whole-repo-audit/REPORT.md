# OposiLab MCQ Trainer — Whole-Repo Strategic Audit

**Date:** 2026-12-02  
**HEAD:** `b0d9c593f24fdcbe8a51e1148e361db0fa3ab66e` (`main`, origin/main)  
**Auditor posture:** Head of Engineering / Lead PM / Lead Learning Designer / Expert UX Researcher & Designer  
**Depth:** Strategic deep-dive (delta from prior baselines, not full 2026-10-23 exhaustive re-verification)  
**Evidence mode:** Static analysis + selective runtime/read-only probes (isolated temp `OPOSILAB_DATA_DIR`, `OPOSILAB_OFFLINE=1`)  

## 1. Executive summary

OposiLab is a **coherent, unusually disciplined local-first learning product** for Spanish oposición MCQ training. The core product bet is clear and mostly respected: cognitive training, not generic quizzing; no full mock exams; AI optional; draft-before-active content; local SQLite source of truth. The current baseline is healthy on paper and in the captured checks: `npm run lint` exit 0, `npm test` **430/430 pass, 57 suites**, `npm run build` exit 0. A read-only runtime smoke in an isolated temp DB booted cleanly, reported 14 topics / 805 items / 15 due items, and rejected invalid bodies on probed mutating endpoints with 400s.

The main risks are not “the app is broken”; they are **trust, maintainability, and pedagogical completeness gaps** that can quietly erode the product’s promise:

1. **Backup restore is structurally permissive and can report success after a persistence failure.** A minimal/partial backup accepted by schema and `restoreData` left in-memory state inconsistent and `saveSync()` swallowed the SQLite persist error while `restoreData` returned `true` (isolated probe, high confidence). This is the highest-severity finding.
2. **Repair pedagogy is incomplete for E10–E20.** The error taxonomy defines E1–E20, but repair routing only maps E1–E9 and falls back to E1; E10–E20 learners get misdirected repair guidance. 
3. **Core UX surfaces are too large and state-heavy to evolve safely.** `ActivityRunner.tsx` (3470 LOC), `ContentStudio.tsx` (1987 LOC), and `App.tsx` (752 LOC) concentrate product behavior, making regression risk and accessibility/learning QA expensive.
4. **Validation/quality logic is split across legacy and modern paths.** `db.validateItemQuality` and `server/validationWarnings.ts` + `learningDesignValidator.ts` encode different rule sets; the API/gate use the modern path, but legacy code/tests still carry divergent semantics.
5. **Release confidence has no CI and limited behavioral/runtime coverage outside unit/integration tests.** There is no `.github` workflow; E2E/manual criteria 7–14 remain partially pending by design.

**Go-forward recommendation:** Before more content expansion, run a short “trust & integrity” hardening pass: backup/import contract hardening, repair-routing completeness, validation unification, and a minimal CI + smoke gate. Then tackle UX decomposition and targeted behavioral tests around the runner/content studio.

### Scorecard

| Lens | Rating | Rationale |
|---|---:|---|
| Engineering / Architecture | **B-** | Clear modular intent, good pure utilities, but large god-components, split validation paths, and permissive restore contract. |
| Product / PM | **B+** | Strong focus and non-goals; good docs/coverage discipline; feature surface is broad and needs prioritization restraint. |
| Learning Design | **B** | Strong cognitive model (SRS, interleaving, confidence, repair, drills); gaps in E10–E20 repair, measurement caveats, and feedback-loop completeness. |
| UX / Research / Design | **B-** | Recent UX cleanup helped; core flows are rich but dense; accessibility is better than average but still contract-heavy/static. |
| Content / Data Governance | **B+** | Draft-before-active, seed reconciliation, content coverage tracking, BOE/legal discipline are strong; backup/import trust needs tightening. |
| QA / Release | **B-** | Good local suite and runtime smoke pass; no CI, limited behavioral E2E, some legacy/divergent tests. |
| Security / Local-first posture | **B** | Local-first by default, offline flags, no secrets in git history scan by tests/scripts patterns; CORS/bind/backup validation are acceptable-risk areas to make explicit. |

## 2. Scope, method, and evidence

### Scope audited

- Product/app code: `src/`, `server.ts`, `server/`
- Tests: `tests/`
- Docs/governance: `README.md`, `AGENTS.md`, `CODEBASE.md`, `implementation_plan.md`, `docs/`
- Skill named by user: `skills/oposilab-material-resumen/`
- Config/build/runtime: `package.json`, `tsconfig.json`, `vite.config.ts`, `.env.example`, `.gitignore`, `opencode.json`, Firebase/AI Studio artifacts

### Out of scope

- Implementing fixes or product changes
- Full mock-exam module (explicit non-goal)
- Stack migration to stale SPEC stack
- Destructive git/history operations
- External hosted pentest beyond local-first threat model

### Baseline commands (captured)

| Command | Result | Evidence |
|---|---|---|
| `npm run lint` | exit 0 | `evidence/lint.txt` |
| `npm test` | exit 0, 430/430 pass, 57 suites | `evidence/test.txt` |
| `npm run build` | exit 0; Vite warning about `__dirname`/native config; JS chunk 1,283.26 kB minified, gzip 360.86 kB; server bundle 2.0mb | `evidence/build.txt` |

### Runtime smoke (isolated, read-only probes)

- Temp dir: `/tmp/oposilab-audit-ItL8Wl` (`OPOSILAB_DATA_DIR`, `OPOSILAB_OFFLINE=1`, `PORT=3211`)
- `GET /api/health` => 200 `ok`
- `GET /api/settings` => 200, `ai_provider=gemini`
- `GET /api/topics` => 14 topics
- `GET /api/items` => 805 items, all `validated`
- `GET /api/schedule/due-queue` => 15 items
- Invalid body probes returned 400 with Zod issues: `POST /api/attempts {}`, `POST /api/import/backup []`, `POST /api/schedule/interleaved-block {"blockSize":"bad"}`

Evidence: `evidence/runtime-*.json`, `evidence/runtime-*.status`, `evidence/runtime-server.log`, `evidence/runtime-restore-probe.txt`.

### Prior-audit delta policy

Used as baselines, not re-proved from scratch unless regression signal:

- `docs/audit/2026-10-23/REPORT.md` — exhaustive audit, FIX 1–9 closed at 183/183 then.
- `docs/AUDIT-UX-LEARNING.md` — 2026-10-31 UX/learning audit; mostly historical.
- `docs/UX-AUDIT-2026-11.md` — F1/P0-P2 closed; used as delta baseline.
- `docs/plans/2026-10-23-exhaustive-audit.md` — method reference.

## 3. What works well

1. **Clear product identity and constraints.** The repo repeatedly enforces its non-goals: no mock exams, no stack migration to stale SPEC, AI optional, draft-before-active. This is rare and valuable (`AGENTS.md`, `README.md`, `docs/SPEC.md` staleness notice).
2. **Healthy baseline and fast feedback.** Lint/typecheck, 430 tests/57 suites, and build all pass. Test runtime is ~7.5s in this run.
3. **Local-first operational model is real.** SQLite lazy init, `OPOSILAB_DATA_DIR` isolation, `OPOSILAB_OFFLINE=1`, and temp-dir smoke probes work. No writes to live `data/oposilab.db` were needed.
4. **Good domain modeling for learning.** `src/types.ts` captures atoms/clusters/confusion pairs, cognitive operations, trap types, error codes E1–E20, SRS/review schedule, and practice eligibility.
5. **Eligibility and scope discipline improved.** `isPracticeEligible` is shared across scheduler/pools/drills; `topicScope`/`topicStats`/topic-count regression tests guard against the old phantom-zero/count-scope bug class.
6. **Validation and safety gates exist in key paths.** POST/PUT routes broadly use Zod `validateBody`; import/items handler validates; content-set save is idempotent/transactional with rollback tests; attempt recording has idempotency and rollback behavior.
7. **Pedagogical intent is visible in code, not just docs.** `evaluateItem.ts`, `repairRouting.ts`, `learningDesignValidator.ts`, scheduler shadow mode, drills, pretest diagnostic map, and calibration/analytics utilities show deliberate learning design.
8. **Docs and process maturity are above average.** Acceptance criteria, session diaries, content coverage matrix, design docs, and `doc-freshness` tests create an audit trail. Prior audit closures are documented.
9. **Accessibility baseline has concrete contracts.** `useFocusTrap`, modal a11y test, form-labeling test, skip-link/contrast/reduced-motion conventions in AGENTS and CSS indicate intentionality.

## 4. Findings register

Severity: **S0** critical/data loss/security/privacy/systematically misleading; **S1** high/core trust or major learning flaw; **S2** medium/significant debt with workaround; **S3** low/hygiene/polish. Confidence: **High** verified by code+runtime/test, **Medium** strong static signal, **Low** inference.

| ID | Sev | Conf | Lens | Finding | Evidence | Recommendation |
|---|---|---:|---|---|---|---|
| FIND-001 | S1 | High | Data/Trust | Backup restore accepts partial/invalid-shaped backups, can swallow persist failure, and still returns success | `server/db.ts:1121-1129`, `server/db.ts:346-355`, `server/sqlite/persist.ts:296-344`, `src/schemas/index.ts:399-405`, `server.ts:490-499`, `tests/schema-contracts.test.ts:133-140`, `evidence/runtime-restore-probe.txt` | Make restore transactional/strict: validate full `DatabaseSchema` (or versioned backup schema), deep-normalize defaults, call `saveSync(true)`, and return 4xx/5xx on persist failure. Add route-level restore tests. |
| FIND-002 | S1 | High | Learning Design | Repair routing covers only E1–E9; E10–E20 fall back to E1, misdirecting repair for half the taxonomy | `src/types.ts:75-95`, `src/utils/repairRouting.ts:19-52`, `server/db.ts:815-834,912-920`, `src/components/ErrorRepairStudio.tsx:26-52` | Complete E10–E20 routing table (or explicit “unmapped” state) with pedagogically correct activities; add tests per code and UI copy alignment. |
| FIND-003 | S2 | High | Engineering/Maintainability | Core interaction surfaces are monolithic, concentrating behavior and regression risk | `src/components/ActivityRunner.tsx` (3470), `src/components/ContentStudio.tsx` (1987), `server/db.ts` (1150), `server/ai.ts` (1438), `src/App.tsx` (752) | Decompose by domain slices (runner stage engine, feedback renderer, session persistence; content import/generate/validate; db repositories). Prioritize behavior-preserving extraction with tests. |
| FIND-004 | S2 | High | Data Quality/Architecture | Validation logic is duplicated and divergent (`db.validateItemQuality` legacy vs modern validationWarnings/learningDesignValidator) | `server/db.ts:1017-1115`, `server/validationWarnings.ts:7-187`, `tests/oposilab.test.ts:112` uses legacy; route uses `buildValidationWarnings` `server.ts:252-254` | Pick one canonical validation pipeline. Either remove legacy `validateItemQuality` or reimplement it atop `buildValidationWarnings` and migrate tests. |
| FIND-005 | S2 | High | QA/Release | No CI workflow; release confidence depends on manual local runs and partial manual UX acceptance | no `.github/` directory; `package.json` scripts only lint/test/build; `docs/ACCEPTANCE.md` marks 7–14 manual pending | Add minimal CI: install, lint, test, build, optional isolated smoke server. Track manual E2E checklist artifact for criteria 7–14. |
| FIND-006 | S2 | Medium | Security/Posture | Local-first posture is sensible but under-documented/under-enforced: CORS `*`, bind `0.0.0.0`, no auth/rate limit | `server.ts:66-74,549-551`, README has no explicit local-network warning | Document threat model explicitly in README/SECURITY. If exposed beyond localhost, require opt-in host/CORS config and/or token. |
| FIND-007 | S2 | Medium | Product/UX | Study/authoring surfaces are feature-rich but cognitively dense; key workflows depend on large all-in-one screens | `StudySetup.tsx`, `ActivityRunner.tsx`, `ContentStudio.tsx`, `ItemBank.tsx`, `ErrorRepairStudio.tsx` | Run task-based usability pass on top 3 journeys (daily study, repair, import->validate->activate). Use progressive disclosure and task checkpoints. |
| FIND-008 | S2 | Medium | Learning Measurement | Analytics/calibration are useful but can be over-interpreted; confidence and “mastered/lucky” labels need clearer learner framing and caveats | `src/utils/analytics.ts`, `src/scoring/evaluateItem.ts`, `ActivityRunner.tsx` confidence UI | Add explanatory microcopy and confidence calibration caveats; distinguish diagnostic signals from certainties; add tests for misleading edge cases. |
| FIND-009 | S2 | Medium | Performance/Maintainability | Build emits large-chunk warning; single JS bundle is 1.28MB minified | `evidence/build.txt` | Code-split heavy routes/modals/content studio/analytics/export surfaces; lazy-load admin/AI panels. Set budget in CI after baseline. |
| FIND-010 | S2 | Medium | Data/Privacy Ops | Shadow decision telemetry is persisted by default in dev/runtime unless disabled; local-only but unbounded growth/intent not surfaced to user | `server/schedulerShadow.ts:39-41`, `server/db.ts:85,139,942-956`, schema `shadow_decisions`, `.env.example` | Make shadow mode clearly dev-only or add retention cap/visibility/reset control. Document in README/settings. |
| FIND-011 | S3 | High | Docs/Hygiene | Product/package identity still carries AI Studio residue and minor doc pointer drift | `package.json` name `react-example`, `metadata.json`, `firebase-*`, `vite.config.ts` DISABLE_HMR comment, session pointer name mismatch in `implementation_plan.md:37` vs actual diary filename | Clean cosmetic residue where safe, align plan pointer, keep AI Studio artifact note only if still needed. |
| FIND-012 | S3 | Medium | QA Coverage | Static a11y tests don’t prove keyboard/screen-reader behavior; criteria 7–14 remain manual | `tests/modal-a11y.test.ts` static checks, `docs/ACCEPTANCE.md` 7–14 manual note | Add Playwright/keyboard smoke for core runner and modal flows; keep static tests as guardrails. |

## 5. Detailed findings by lens

### W1 — Product/PM & documentation integrity

**What’s strong**
- The README, AGENTS, CODEBASE, SPEC staleness notice, and acceptance matrix are mostly aligned. The current high-signal counts are consistent: 799 seeded / 805 eligible, 430 tests / 57 suites / 41 files (`README.md`, `docs/ACCEPTANCE.md`, `tests/doc-freshness.test.ts`, `tests/seed-reconcile.test.ts`).
- Prior audits are preserved as baselines, not silently overwritten. The 2026-10-23 report is explicit about scope, remediated fixes, and open items.
- Product scope discipline is clear: no mock exams; AI optional; draft-first generated content; local-first.

**Gaps / risks**
- **Doc volume creates freshness tax.** The project carries README, AGENTS, CODEBASE, SPEC, ACCEPTANCE, CONTENT-COVERAGE, implementation_plan, sessions, audit/design plans. `doc-freshness` tests mitigate drift, but they also encode a maintenance burden.
- **Historical vs. live claims can confuse contributors.** `implementation_plan.md` includes long historical sections; live status is correct near top, but the file is very large. Pointer naming drift was already noted by recent session close (minor).
- **AI Studio residue muddies identity.** `package.json` name `react-example`, `metadata.json`, Firebase applet config, and `DISABLE_HMR` comment are understood internally but look unfinished externally.

**PM judgment**
- The product is past MVP and in a feature/content expansion phase. The biggest PM risk is **breadth without consolidation**: many modes/surfaces/tests/docs exist; the next leverage is trust/quality/flow consolidation, not more surface area.

### W2 — Learner journey & UX research

**Primary journeys traced**
- First run/onboarding: `App.tsx`, `StudySetup.tsx`, `OnboardingModal.tsx`
- Daily study/SRS/interleaved/drills: `StudySetup.tsx`, `App.tsx`, `ActivityRunner.tsx`, `scheduler.ts`, `queueOrder.ts`
- Repair/confident-wrong: `ErrorRepairStudio.tsx`, `repairRouting.ts`, `db.recordAttempt`
- Content lifecycle: `ContentStudio.tsx`, `ItemBank.tsx`, `validationWarnings.ts`, `importItems.ts`, `pdfImport.ts`
- Export/settings/AI: `ExportSettingsMethodModal.tsx`, `AiChatbot.tsx`, `server/exporter.ts`, `server/ai.ts`, `server/jev.ts`

**What works**
- Scope/count truth had a real fix path (`topicScope`, `topicStats`, topic-count tests) — good regression learning.
- Modal/focus-trap utility exists and is reused. Dialogs generally follow a consistent contract.
- Study setup exposes a smart default while keeping advanced drills behind progressive disclosure.

**Friction / risk**
- **Cognitive load remains high in power surfaces.** `ActivityRunner` handles many item types, session states, pacing, confidence, repair, pretest, keyboard shortcuts, and session resume. This is powerful but hard to learn, test, and keep accessible.
- **Naming debt leaks into UX architecture.** `ExportSettingsMethodModal.tsx` is used as a page-like settings/export surface (name implies modal). Not user-facing by itself, but it signals conceptual blur.
- **A11y confidence is partially static.** There are modal and form-label tests, but no runtime keyboard/screen-reader journey evidence in this audit. Static checks can miss focus order, announcement timing, and live-region issues.
- **Error recovery UX depends on toasts and local state.** The backup restore probe showed server-side trust issues; UI should also make destructive import/restore consequences unmistakable.

**UX opportunities**
- Create a “daily loop” dashboard: Start due, repair top misconception, see 1-2 calibration insights. Avoid making the user choose among many modes too early.
- Add “why this next” explanations in learner language (already partially present via SRS metadata; surface it consistently).
- Separate author/admin tools more strongly from learner mode; Content Studio/Item Bank/JevLab should feel like a workshop, not the default path.

### W3 — Learning design & cognitive-science audit

**What works**
- The system encodes core desirable difficulties: retrieval, spacing/SRS, interleaving, confidence calibration, confusion pairs, repair, and mixed item formats.
- `evaluateItem.ts` includes nuanced states (e.g., lucky recognition, confident misconception, near-miss diagnostics, two-tier quadrant).
- `recordAttempt` implements successive relearning/graduation constraints and blocks graduation for critical confident-wrong open errors (E8/E3/E4/E5) — aligned with misconception repair.
- Drills target specific interference types: plazos/cuantías, duelo de conceptos, sniper.

**Gaps / risks**
- **FIND-002 (S1): E10–E20 repair mapping is incomplete.** The taxonomy is richer than the repair engine. Users who make E10–E20 errors are routed to E1/default repair, which can feel plausible but pedagogically wrong. This undermines trust in the “repair studio” promise.
- **Confidence and correctness are coupled, but interpretation is delicate.** Low-confidence correct is treated as fragile knowledge; high-confidence wrong as misconception. Good direction, but UI must avoid moralizing or overclaiming certainty.
- **Generative before options is valuable but easy to game by UI habits.** The product should keep measuring whether users engage authentically with generation vs. skipping.
- **Shadow scheduler exists but is observational.** Good engineering practice; product should define promotion criteria before changing learner-visible scheduling.

**Learning-design recommendations**
- Complete the error taxonomy loop end-to-end: detection → label → learner explanation → repair activity → graduation rule.
- Add “repair quality” metrics: was the same misconception repeated after repair? time-to-repair? transfer to interleaved item?
- Make “explanation before/after answer” policy explicit by item type; keep feedback actionable and norm-grounded.

### W4 — Engineering architecture & maintainability

**What works**
- Clear server/client split with shared types. `src/types.ts` is a useful domain contract.
- Pure utilities are testable (`scoring`, `queueOrder`, `drillSelectors`, `topicScope`, `topicStats`, `validationWarnings`).
- SQLite persistence has transaction boundaries in key places (`persistAll`, content set save, attempt rollback on error).

**Risks**
- **FIND-003 (S2): monoliths.** Large files combine rendering, state, business rules, and persistence orchestration. `ActivityRunner.tsx` is especially risky.
- **FIND-004 (S2): validation split-brain.** `db.validateItemQuality` uses older rule names (`legal_basis_required`, `options_count`, `answer_in_stem`, `overloaded_concepts`) while `server/validationWarnings.ts` uses canonicalized/more complete checks and integrates `learningDesignValidator`. The API uses modern warnings; legacy validator remains in DB class and tests.
- **Route inventory is decent but hand-grown.** `server.ts` centralizes all routes. Validation is broad, but route-level tests are not comprehensive; schema-contract tests cover schema shapes, not endpoint behavior for every route.
- **Client API wrapper is simple and robust enough, but retries on GET-like requests only.** Mutations use retries=0 — good to avoid duplicate writes, but requires good idempotency messaging.

**Engineering priorities**
- Extract domain services/repositories from `server/db.ts`.
- Introduce route modules by concern (content, study, import/export, ai/jev).
- Make validation canonical and delete legacy duplicate.
- Add typed API contracts/generated client or shared Zod response schemas where practical.

### W5 — Data, content pipeline, and trust

**What works**
- Seed reconciliation and content coverage tracking are strong project-specific governance.
- Draft-before-active policy is reinforced in docs and validation gate.
- PDF import is local (`pdfjs-dist`) and has clear error handling.
- `content-set-save` has idempotency key and rollback test.

**Risks**
- **FIND-001 (S1): backup restore trust boundary is weak.** `backupInput` allows `topics/items` arrays of unknown and passes through extra keys. `restoreData` only checks arrays, assigns `this.data = backup`, calls `saveSync()` (default swallow), returns `true`. Probe showed persist error and inconsistent state while returning success. Even if UI rarely uses it, backup/import is a trust-critical feature.
- **`restoreData` can replace entire in-memory DB shape.** Missing fields (settings, reviewSchedules, shadowDecisions, etc.) can violate assumptions elsewhere. `loadAll`/mappers expect normalized structures.
- **Shadow decisions accumulate in SQLite.** Local-only, but no retention policy. For long-running dev usage, table growth is unbounded.

**Data recommendations**
- Define a versioned backup schema (`version`, required arrays/maps, defaults, migration).
- On import, validate deeply, rebuild missing derived structures, write in transaction, and only acknowledge success after durable commit.
- Add backup round-trip + corrupt/partial backup tests at route level.

### W6 — Test strategy, quality gates, and CI readiness

**What works**
- 430/430 passing tests across 57 suites; fast execution.
- Good mix: scoring, scheduling, sqlite/migrations, seed integrity/reconcile, validation, a11y contracts, doc freshness.
- Isolation helper prevents live DB pollution and disables network/AI/shadow in tests.

**Gaps**
- **FIND-005 (S2): no CI.** This is the biggest process gap. Baseline is green now, but there is no automated gate on PR/push.
- **Behavioral coverage is thinner than unit count suggests.** Many tests are pure/unit/static. Route-level behavior, restore/import sad paths, ActivityRunner end-to-end flows, and keyboard a11y remain lightly covered.
- **Legacy test coupling.** `tests/oposilab.test.ts` still uses `db.validateItemQuality`; that preserves legacy behavior but can block cleanup.
- **Static a11y tests are necessary but insufficient.** `modal-a11y` checks markup pattern; it cannot prove focus trap behavior in browser, announcements, or mobile keyboard nav.

**QA recommendations**
- CI minimum: `npm ci --legacy-peer-deps`, lint, test, build. Cache npm. Upload artifacts on failure.
- Add 5–10 Playwright smoke tests: first run, start due, answer + confidence, repair flow, import backup invalid/valid, modal keyboard escape/focus restore.
- Add route tests for backup restore, export/import, and attempt idempotency through HTTP.

## 6. Prior audit delta

| Prior item | Prior status | Current status | Notes |
|---|---|---|---|
| 2026-10-23 FIX 1–5 (scorer, shortcuts, exporter, SRS, validation) | Closed | **Confirmed closed (no regression signal)** | Code/tests still present; route validation broadly applied; scorer hardening tests pass. |
| 2026-10-23 FIX 6–9 (scheduler determinism, migrations, ops, docs drift) | Closed | **Confirmed closed** | `queueOrder` deterministic caps/interleaving, sqlite migrations present, PORT/env handling, doc-freshness tests. |
| 2026-10-23 F-010 content metadata gaps (61 missing explanation, 67 missing trap) | Open backlog | **Not re-audited exhaustively** | Would require current seed-quality run; treat as follow-up content-quality audit. |
| 2026-11 UX F1 count truth / P0-P2 | Closed | **Mostly confirmed, with residual complexity** | `topicScope/topicStats/topic-counts` guards exist; global counts and scope handling improved. UX still dense. |
| 2026-11 UX naming debt `ExportSettingsMethodModal` | Known | **Still open (S3)** | File still named modal but used as page. |
| Acceptance criteria 7–14 manual E2E | Partial/manual | **Still partial** | No Playwright E2E; static and unit coverage exists. |

## 7. Prioritized backlog

### Now (trust & integrity, 1–2 weeks)

| Priority | Item | Owner | Effort | Impact | Depends on | Finding |
|---|---|---|---:|---:|---|---|
| N1 | Harden backup import/restore: deep schema validation, versioned backup contract, `saveSync(true)`, transactional restore, clear 4xx/5xx; add HTTP tests | Eng | M | Very high | — | FIND-001 |
| N2 | Complete E10–E20 repair routing and learner copy; add taxonomy tests | Learning Design + Eng | M | High | — | FIND-002 |
| N3 | Unify validation pipeline; deprecate/remove `db.validateItemQuality` divergence | Eng | M | High | N1 not required | FIND-004 |
| N4 | Add minimal CI (lint/test/build) | Eng/DevEx | S | High | — | FIND-005 |

### Next (consolidation, 2–6 weeks)

| Priority | Item | Owner | Effort | Impact | Depends on | Finding |
|---|---|---|---:|---:|---|---|
| X1 | Decompose `ActivityRunner` into state machine/hooks/render slices; add smoke tests per item type | Frontend Eng | L | High | N4 | FIND-003 |
| X2 | Split `ContentStudio` workflow into import, draft, validate, publish submodules | Frontend Eng + PM | L | Medium-High | N3 | FIND-003,FIND-007 |
| X3 | Add Playwright smoke suite for core learner journeys and modal keyboard behavior | QA/Eng | M | High | N4 | FIND-005,FIND-012 |
| X4 | Add local-first security posture doc and configurable bind/CORS for non-localhost use | Eng/PM | S | Medium | — | FIND-006 |
| X5 | Bundle code-splitting/lazy loading for heavy surfaces | Frontend Eng | M | Medium | X1/X2 easier | FIND-009 |

### Later (product leverage, 6+ weeks)

| Priority | Item | Owner | Effort | Impact | Depends on | Finding |
|---|---|---|---:|---:|---|---|
| L1 | Learning analytics v2: repair effectiveness, misconception recurrence, confidence calibration coaching | Learning Design + Data/Eng | L | High | N2 | FIND-008 |
| L2 | Shadow scheduler promotion criteria + retention/visibility controls | Eng/Learning Science | M | Medium | — | FIND-010 |
| L3 | Product polish pass: rename residual artifacts, align docs pointers, simplify nav labels | PM/UX/Eng | S | Medium | — | FIND-011 |
| L4 | Content quality audit rerun (explanations/traps/legal basis completeness by topic) | Learning Design/Content | M | Medium-High | N3 | prior F-010 |

## 8. Open questions / assumptions

- **Backup UX:** Is backup import used by real learners today, or mainly dev/power-user? If active, FIND-001 should be treated as urgent.
- **E10–E20 intended scope:** Are all E10–E20 codes actively emitted in production flows? If some are dormant, fix still needed but priority can be tuned.
- **Shadow mode intent:** Is `shadow_decisions` meant only for dev/diagnostic windows? If yes, default-on persistence should change.
- **Local-only threat model:** Is localhost-only a hard product constraint? If users expose it on LAN, CORS/bind/auth posture needs tightening.
- **Manual acceptance:** Criteria 7–14 are explicitly manual today. Who owns that checklist before releases?

## 9. Audit artifacts

- `REPORT.md` (this file)
- `evidence/metadata.txt`
- `evidence/lint.txt`, `evidence/test.txt`, `evidence/build.txt`
- `evidence/runtime-health.json`, `evidence/runtime-settings.json`, `evidence/runtime-topics.json`, `evidence/runtime-items.status`, `evidence/runtime-due.status`
- `evidence/runtime-bad-attempt.json`, `evidence/runtime-bad-backup.json`, `evidence/runtime-bad-block.json`
- `evidence/runtime-restore-probe.txt`
- `evidence/route-matrix.md`
- `evidence/claim-ledger-seed.md`
- `evidence/findings-seed.md`

## 10. Bottom line

OposiLab is **not** a fragile prototype; it’s a thoughtful, maturing cognitive trainer with real engineering and pedagogical craft. The audit’s main message is: **protect trust before adding breadth**. Harden backup/import and repair semantics, unify validation, add CI/smoke coverage, then pay down the runner/content-studio complexity so the product can keep growing without losing the clarity that makes it valuable.
