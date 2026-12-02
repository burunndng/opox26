# Session — 2026-12-02 Tema 17 General lote 2 (test comentado clase 2)

- **Objetivo:** incorporar al banco `topic_procedimiento_tema_17` los matices de la clase 2 (corrección del Test 1, 25-11-2026) a partir del resumen integrado final `tema 17g resumen integrado (pdf + clase + test).md`.
- **Hecho:** 12 MCQs nuevos (`item-t17g-51…62`) en `server/seedDataTema17General.ts` + enriquecimiento de explicaciones/prompts de 12 ítems del lote 1 (arts. 54, 56, 58, 64, 65, 66, 67, 68, 69, 71, 73) sin tocar stems, claves ni textos de opción. Mismo topic, 6 clústeres y 6 pares; `tests/tema17g-bank.test.ts` T1/T2 50→62 y T11/T12 ampliados; R1 793→805. Bookkeeping en README, ACCEPTANCE, CONTENT-COVERAGE, CODEBASE, plan §1.25 y brief pm.
- **Cobertura del Test 1:** Q1→62, Q2→61, Q3→6, Q4→51, Q5→23/52/53, Q6→24/60, Q7→25/26, Q8→33, Q9→54/55/56, Q10→57/58, Q11→20, Q12→21/24, Q13→27, Q14→59, Q15→35.
- **Diferidos:** asides no verificados (movilidad 2 años, notas de corte, ranking, RDL/IMV/20 semanas, CAISS) y la capa de clase de los arts. 84–104, pendiente de la transcripción de la sesión de continuación.
- **Verificado:** `npm run lint` limpio; `tests/tema17g-bank.test.ts` 12/12; R1 805; `npm test` 430/430 en 57 suites; `npm run build` OK; smoke webapp aislado con 62 ítems T17.
- **Siguiente paso:** con la transcripción de la clase de continuación (arts. 79–104), añadir el lote 3 y cerrar el Tier B del Tema 17.

## Cierre /handoff (2026-12-02)

- **Hecho en el cierre:** `/handoff` ejecutado manualmente (el slash no resuelve vía shell, se aplicó el
  protocolo del plugin `oposilab-handoff`: CLOSE_OUT). Se verificó el árbol (limpio excepto WIP local no
  versionado), la diaria (`2026-12-02-tema17-general-lote2.md` existe y es el último), el pointer
  `implementation_plan.md:37` (día `2026-12-02-tema17g-lote2.md`, con lag de nombre vs diaria
  `2026-12-02-tema17-general-lote2.md` — pendiente alinear), el matrix row `docs/CONTENT-COVERAGE.md:25`
  (62, 2026-12-02, §1.25) y el Tier B (`docs/CONTENT-COVERAGE.md:42` — Tema 17 parte 2 pendiente).
- **Verificado en el cierre:** `git status -sb` (solo WIP local sin versionar); `git log -1` = `c1c5c06`;
  `npm run lint` limpio; `tests/tema17g-bank.test.ts` 12/12; `tests/seed-reconcile.test.ts` 19/19 (R1 805);
  `tests/doc-freshness.test.ts` X1–X5 5/5; `npm test` **430/430 en 57 suites**; `npm run build` OK; smoke
  aislado 62 ítems T17.
- **Cierre docs-only:** esta entrada + los puntos que el checklist del handoff pedía (diaria ya escrita,
  matrix/Tier B ya al día, pointer ya escrito, conteo verificado desde HEAD, commit `c1c5c06` + push ya
  hechos). No hubo cambios de código en este cierre.
- **Pendiente menor:** renombrar la referencia del pointer a `docs/sessions/2026-12-02-tema17-general-lote2.md`
  (coherencia diaria↔pointer).