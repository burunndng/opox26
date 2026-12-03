# Handover — OposiLab Audit Remediation & Next Steps

**Date:** 2026-12-03  
**Repo HEAD:** `150ef8c` (`fix(audit): apply P0 remediation batch — security, SRS, persistence, UX`)  
**Baseline Verified:** `npm run lint` (0 errors) · `npm test` (**435 / 435 passing across 58 suites**)  
**Master Audit & Plan:** `/var/home/ansimistrator/.gemini/antigravity/brain/65cb9c34-f2a9-4085-9b8b-70c81dae2777/oposilab_comprehensive_audit.md`

---

## 1. What Is Already Done (Do Not Redo)

1. **Audit Phase 1 & Phase 2 (`150ef8c`):**
   - **Security:** Express binds to `127.0.0.1` (`HOST` opt-in) with localhost-only CORS (`server.ts`).
   - **SRS Engine:** `MAX_INTERVAL_DAYS = 90` in `server/db.ts` and `server/schedulerShadow.ts`; removed `2.2 * stability` double-compounding; `E8` error logs advance `open → repairing → repaired`; single-format MCQ graduation unblocked (tests `G5–G7`).
   - **Persistence:** Per-entity SQLite transactions (`persistAttemptTransaction`, `persistItemRow`, `persistScheduleRow`, etc.) replace full-DB `persistAll()` on hot paths.
   - **UX & Analytics:** Normalized `calibrationDelta = (avgConf / 3) - acc` (`analytics.ts`, `SessionHeatMap.tsx`); real cluster/pair labels in heatmaps/matrices; `ContentStudio.tsx` edit-preservation (no longer overwrites with Art. 53.1 boilerplate); keyboard & `attemptLogs` session-save guards; `ModeAStudyRunner` decoupled from immediate Mode B double-ask; navbar exit clears `runnerItems` cleanly.
   - **Bundle & Content:** Firebase lazy-loaded only when `apiKey` is non-empty (ADR-5); `SupuestoPracticoRunner.tsx` + `src/data/supuestosPracticos.ts` (Part 2 exam mode, 2 BOE-2026 cases); Tema 15/16 `why_correct`/`corrective_rule`/cluster backfill; Tema 7 cluster/pair `topic_id` backfill; `doc-freshness.test.ts` trimmed to `X1` + `X3`.
2. **Live Database (`data/oposilab.db`):**
   - Already backed up to `data/oposilab.db.audit-backup-2026-12-03` and purged of the 12 synthetic `2026-09-23` test rows, 4 stuck test errors, and 2 orphan test items (`805` clean items, `9` real attempts, `0` errors).

---

## 2. Immediate Open Follow-Ups (Next Session)

1. ~~**N1 / FIND-001 (`restoreData` hardening):**~~ **DONE 2026-12-03** — see `docs/sessions/2026-12-03-n1-backup-restore.md`: `saveSync(true)`, typed 400/500 split, rollback en memoria, `tests/backup-restore.test.ts` (4 tests). No longer open.
2. ~~**N2 / FIND-002 (`repairRouting` E10–E20):**~~ **DONE 2026-12-03** — see `docs/sessions/2026-12-03-n2-repair-routing.md`: exact-code matcher, 20 explicit routes per SPEC §9, E2/E4/E9 realigned, `tests/repair-routing.test.ts`. No longer open.
3. **Audit Phase 3 — Core UX, Accessibility & Light Mode (from master plan §5):**
   - **WCAG AA contrast:** Fix `text-slate-600` on `#121722` (`2.37:1`), `bg-amber-600 text-white` (`3.19:1`), and `bg-emerald-600 text-white` (`3.77:1`); wire CSS surface variables (`src/index.css`) so `[data-contrast='high']` works globally and add a warm **Papel BOE Light Mode**.
   - **Navigation & Selectors:** Replace `TopicBlockSelect.tsx` stateful 2-tab filter with a single native `<select>` + `<optgroup>`; land returning users on `Estudiar` (or add a 1-click hero CTA on `Temario`); rename `"Más"` → `"Herramientas"`.
   - **Keyboard & Form A11y:** Replace the 24 placeholder-stuffed `aria-label`s with real `<label htmlFor>` associations; add `Cambiar respuesta` in `confidence` stage; manage focus across stage transitions; fix mobile overflows (`ErrorRepairStudio.tsx`, `contrast_card`, `AiChatbot.tsx`).
4. **Audit Phase 4 — Syllabus Content Execution:**
   - Next ready material on disk: `GENERAL/Tema 2 general/TEMA 2.pdf` + `TEST 2.1.pdf`, followed by `Tema 5G parte 2`, `Tema 17G arts. 84–104`, and high-weight Specific *Anexo I.B* gaps (Temas 5, 6, 11, 12).

---

## Decisión registrada — purga de `data/oposilab.db` (2026-12-03)

- **Decisión:** ratificar la purga ejecutada por el otro agente. Conservar la BD en vivo con `805` ítems / `9` intentos reales / `0` errores. Mantener `data/oposilab.db.audit-backup-2026-12-03` en disco, sin plazo de borrado (gitignored).
- **Motivo:** verificación en solo lectura confirmó que la purga eliminó exactamente 12 intentos sintéticos `2026-09-23`, 4 errores atascados y 2 ítems huérfanos; backup retenido. El backup de las 16:37 tiene `648` ítems / `21` intentos / `4` errores, así que restaurarlo reintroduciría la contaminación **y perdería ~157 ítems sembrados después**, sin beneficio para el entrenamiento.
- **Alternativas consideradas:** (A) ratificar — elegida; (B) restaurar el backup — rechazada por pérdida de contenido y reintroducción de ruido de test; (C) borrar el backup — descartada, rompe la pista de auditoría y requiere aprobación explícita.
- **Aprobada por:** owner, 2026-12-03, tras presentar los conteos verificados de ambas BDs.
