# Findings seed (to triage into REPORT)

## S0/S1 candidates
- Backup restore contract weakness: server/db.ts restoreData only checks topics/items arrays, sets this.data=backup, saveSync() catches persist errors and logs but does not throw; restoreData returns true. Probe in isolated DB: restoreData({topics:[],items:[]}) returned ok true but persistAll threw "Cannot read properties of undefined (reading 'map')" and persisted state inconsistent (settings false, schedules false). backupInput schema mirrors same minimal contract (topics/items arrays of unknown). Endpoint /api/import/backup validates with backupInput then calls db.restoreData. Risk: corrupted/partial backup can be accepted and leave app in bad in-memory state; persistence failure may be swallowed. Confidence high for probe behavior, medium for real-world exploitability/severity depending on UI flow.
- Repair routing covers E1-E9 only (REPAIR_ROUTES). ErrorTypeCode includes E10-E20. routeForError falls back to E1. ErrorRepairStudio shows all E1-E20 hints. This means E10-E20 get wrong repair recommendation (review_legal_basis/contrast_card) - pedagogical misrouting, not data loss. Severity S2/S1 borderline depending on frequency.

## S2 candidates
- No CI workflow (.github absent). Quality gates are manual.
- CORS * and bind 0.0.0.0 - documented/accepted local-first risk but still a posture finding; should be clearly documented in README/SECURITY note.
- Large monolithic components: ActivityRunner.tsx 3470 LOC, ContentStudio.tsx 1987 LOC, App.tsx 752 LOC - maintainability/testability risk.
- Bundle warning: main JS 1.28MB minified (361KB gzip), build warning suggests code-splitting.
- Duplicate validation logic: db.validateItemQuality (legacy, used in db and tests/oposilab.test.ts) vs server/validationWarnings.ts + src/utils/learningDesignValidator.ts used by API and gate. Rules diverge (db.validateItemQuality has simpler checks). Risk of inconsistent diagnostics.
- Shadow decisions persisted in DB (shadowDecisions table) by default in dev; tests disable. Feature flag OPOSILAB_SHADOW documented. Observational data growth/privacy/size consideration? local-only.
- Firebase/AI Studio artifacts: package name react-example, metadata.json, firebase-applet-config.json, firebase-blueprint.json, DISABLE_HMR comment. Cosmetic/residue but confusing.
- Docs claim 430/430 57 suites and 799/805 counts - baseline verified; but docs are numerous and have freshness burden. implementation_plan next steps pointer name mismatch noted in session close.
- localStorage session persistence has no schema version migration beyond version field in SavedSessionState? need check.
- ExportSettingsMethodModal naming debt (known).
- E1-E20 repair routing incomplete; confident-wrong block uses E8,E3,E4,E5 in db.isBlockedFromGraduation - consistent with spec subset? needs verification.
- restoreData has no schema validation beyond topics/items arrays; can overwrite with arbitrary shape. backupInput passthrough unknown.

## S3 candidates
- command-code-session-01a899e0.html untracked at root (noise).
- react-example package name.
- Vite config warning __dirname with configLoader native.
- Some console.warn/error in production paths.
- TODO/FIXME scan in code returned none (good).

## Strengths
- Baseline green: lint/test/build pass. 430 tests/57 suites.
- Isolation helper exists and OPOSILAB_OFFLINE/SHADOW controls in tests.
- Zod validation broadly applied to POST/PUT routes (31 validateBody call sites across routes; route matrix shows POST/PUT covered except import/items handled by handler).
- Runtime smoke: health ok, 14 topics, 805 items, due queue 15, invalid bodies return 400.
- Persistence transactional patterns: content set save idempotent with rollback test; recordAttempt has idempotency and rollback.
- Eligibility predicate shared (isPracticeEligible) used across scheduler, pools, drills.
- Prior audits closed and tracked with evidence; doc-freshness tests exist.
- A11y contracts tested (modal-a11y, form-labeling), focus trap utility present.
- Learning design validator and validation warnings exist as separate quality layers.
