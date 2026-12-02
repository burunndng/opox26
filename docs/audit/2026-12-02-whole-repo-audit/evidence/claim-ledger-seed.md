# Claim ledger seed (to be adjudicated in report)

## README
- "Node.js ≥ 22.5" / Node 24 recommended
- "npm install --legacy-peer-deps && npm run dev" -> http://localhost:3000
- SQLite at data/oposilab.db, WAL, not uploaded anywhere
- Seeds 14 topics, 799 seeded items, 805 eligible (incl retrieval/pretest)
- "npm run lint" tsc --noEmit 0 errors; "npm test" 430/57; "npm run build"
- AI optional, 100% works without API keys
- All generated AI/heuristic content starts as draft
- "430 pruebas en 57 suites con node:test"

## CODEBASE
- 799 seeded / 805 eligible in 14 topics + retrieval/pretest
- 430/430 57 suites, lint clean, build OK (HEAD d1c0d2d note? header says 2026-11-27)
- No mock exams, local-first, Spanish UI

## ACCEPTANCE
- 35 criteria, 430/430 57 suites verified 2026-11-27
- Criteria 7-14 manual coverage pending
- Playwright E2E not implemented

## implementation_plan
- P1-P6 complete, 430/430 57 suites
- Next steps: smoke visual pending; Tier B parts pending
- 799/805 counts

## CONTENT-COVERAGE
- Matrix totals align? Tema 17 62, total should match 799/805

## SPEC
- Stack section stale (explicitly warned in AGENTS/CODEBASE) - behavior authoritative

