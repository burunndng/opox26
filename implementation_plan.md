# OposiLab MCQ Trainer — Implementation Plan v4

> **For agentic workers:** Execute the priorities in order, use the listed verification commands, and stop at each acceptance gate before starting the next priority.

**Date:** 2026-11-10 (rev 5)
**Scope:** Complete the existing app against `docs/SPEC.md` (§1–§22).
**North star:** cognitive training for MCQ discrimination (NOT a generic quiz app; NO full mock exams).

> **Rev 5 changes (2026-11-10):** Documentation-system pass — §1.9 heading restored; Verification Evidence renumbered §1.13 (ADRs keep §2); session diary (`docs/sessions/`) + content-coverage tracker (`docs/CONTENT-COVERAGE.md`) added; header dates refreshed. Design: `docs/design/2026-11-10-doc-system-design.md`.
>
> **Rev 4 changes (2026-11-03):** P4, P5 and P6 are marked complete with
> current evidence; the verified baseline is **210/210 tests in 40 suites**,
> `tsc --noEmit` clean and `npm run build` OK. New §1.9 records the
> UX/accessibility pass (onboarding, focus trap, distilled study setup and
> collapsible runner controls). Content is now eight seed topics / 402 seeded
> items / 408 practice-eligible items. The rev 3 priorities and historical
> counts below are kept as an audit trail; §1.8's note about blocked lint/build
> is superseded by §1.9.

> **Rev 3 changes:** remaining work re-ordered by user priority (§6): security
> work is **explicitly deferred**; active priorities are (a) restart data loss,
> (b) test isolation, (c) validation/seed integrity, (d) core activity
> correctness, (e) SRS/interleaving/repair, (f) import/export/UX/docs. The v2
> phase history is consolidated into the Completed baseline. Architecture
> decisions (§2) are unchanged. Status ✅ is only claimed where the listed
> verify command was actually run.

> The previous plan (Modo A/B batch learning flow) is archived at
> `docs/plans/2026-09-modo-ab-batch-learning.md` and is **already implemented** (tests 18–19).

---

## 1. Current State (verified 2026-09-23 · refreshed 2026-11-27)

The app is a complete local-first implementation: P1–P6 are closed and the table below records verified behavior with its evidence. Historical phase notes are audit trail, not acceptance evidence.

> **Próximos pasos:** latest session diary `docs/sessions/2026-12-17-closeout.md`; execution diaries `docs/sessions/2026-12-17-tema4-parte2.md`, `docs/sessions/2026-12-15-tema18g-lote1.md`, `docs/sessions/2026-12-15-tema5g-parte2.md` y `docs/sessions/2026-12-15-tema2g-bank.md`; previous closeout `docs/sessions/2026-12-16-closeout.md`. **Cerrado hoy (2026-12-15):** Tema 5 General parte 2 completo — 65 ítems `item-t5g-51…115` desde la clase del 30-11 (resto de 1.13 + art. 135 CE, Comisiones y Tribunal de Cuentas, Bloques 2‑4 con el Defensor del Pueblo, §1.34); **Tema 2 General completo** — banco nuevo `topic_constitucion_tema_2` con 28 ítems `item-t2g-1…28` solo-del-PDF (Título I arts. 10-55, TEST 2.1 P4/P6 reescritos en positivo, art. 49 en redacción de 2024, §1.35); **Tema 4 específico parte 2 completo (2026-12-17)** — 47 ítems `item-t4-49…95` desde la clase 14-12 + TEST 4 (§1.36), R1 1013/1013; commit `e12c13a` publicado en `origin/main` (cierre 2026-12-16); `npm run lint` limpio, `npm test` 464/464 en 61 suites y `npm run build` OK. Sigue cerrado lo anterior: Tema 18 General lote 1 (`topic_procedimiento_tema_18`, 24 ítems `item-t18g-1…24`, §1.33; commits `735ca52`+`5bee989`). El bloque contencioso-administrativo (LJCA, diapositivas 18-31) no se impartió el 10-12 y abre la siguiente clase con el test del Tema 18 y el Tema 19, aún no celebrada a 2026-12-15. **Abiertos:** Fase 3 WCAG/light mode (aplazada), Fase 4 contenido (Anexo I.B Temas 5, 6, 11, 12 cuando exista material fuente; Tema 5G pt2 cerrado en §1.34 y Tema 2 General en §1.35), Tema 18G pt2 (LJCA + test de clase) y art. 116.a sin ítem, contraste BOE de jubilación flexible (Tema 10) y orfandad RDL 31/2026 (ventana anunciada 22-12 → 7/8-01), y diferidos T17G (arts. 86/89/97/101, pregunta paireada y ausencia-de-plazo, resto de conversión del Test II, tercera causa art. 22.2; la lista del art. 24 ya contrastada en T18G §7.8). Auditoría whole-repo 2026-12-02 en `docs/audit/2026-12-02-whole-repo-audit/REPORT.md`. BD en vivo purgada y ratificada por el owner el 2026-12-03 (ver handover).
> Diary entry = source of truth; update this pointer in the same commit as the next diary entry.

| Area | Current status | Evidence / next focus |
|---|---|---|
| Stack | Vite 8 + React 19 + Express 4 + TypeScript, `npm run dev` = `tsx server.ts` | `package.json` |
| Persistence | SQLite exists; restart behavior now covered by an isolated two-boot regression test | `server/db.ts`, `tests/persistence.test.ts` |
| Tests | Full suite green — **464 tests / 61 suites** (2026-12-15; `npm run lint`, `npm test`, `npm run build` OK) | `npm test`, `tests/helpers/isolation.ts`, P2.3 regression guard |
| Data model | Core types and SQLite tables stable; seed relationships are guarded by the integrity/reconcile suites | `src/types.ts`, `server/sqlite/connection.ts`, `tests/seed-integrity.test.ts` F1–F12, `tests/seed-reconcile.test.ts` R1–R18 |
| Activity surfaces | All required formats wired to production scorers; cognitive-state / near-miss / quadrant evaluation complete (P4) | `src/components/ActivityRunner.tsx`, `src/scoring/evaluateItem.ts`, `tests/non-mcq-evaluation.test.ts`, `tests/scorer-hardening.test.ts` |
| Content pipeline | Text/PDF import, offline atom suggestions, eligibility filter, quality-gated promotion and atomic/idempotent full-set saving enforced (P3) | `server/pdfImport.ts`, `server/heuristics.ts`, `server/validationWarnings.ts`, `ContentStudio.tsx`, `server/db.ts:createContentSet`, `tests/content-set-save.test.ts` |
| Scheduler | Due filter, daily new-item cap, graduation flags, maintenance and deterministic interleaving covered (P5) | `server/scheduler.ts`, `server/queueOrder.ts`, `tests/queue-order.test.ts` G1–G7, `tests/srs-graduation.test.ts`, `tests/interleaving-hardening.test.ts` |
| Seed | 1013 seeded items / 1013 practice-eligible across 16 topics + retrieval/pretest + 2 supuestos prácticos | `server/seedData*.ts`, `src/data/supuestosPracticos.ts`, `tests/seed-integrity.test.ts` F11–F12, `tests/seed-reconcile.test.ts` R1/R18 |
| Export/import | Anki/CSV/Quizlet/Markdown/backup plus validated JSON/CSV item import (P6) | `server/exporter.ts`, `server/importItems.ts`, `tests/oposilab.test.ts` 12, 15–15d |

### 1.19 Content — Tema 4 (cotización) new bank from class 16-11 (2026-11-19)

New topic `topic_seguridad_social_tema_4` + bank `server/seedDataTema4.ts` with 48 validated MCQs (`item-t4-1…48`) authored from the 2026-11-16 class summary (transcript from `ESPECIFICO/T4 E/lesson transcript.txt`, `TEMA 4 especi.pdf`, `NORMATIVA.pdf`) + BOE-verified anchors (RDL 2/2023, RDL 3/2026, RD 126/2026, OC PJC/297/2026, RD 643/2026). Gaps closed: caja única/Art. 40 CE/recursos art. 109; base de cotización (computables, especie, locomoción/manutención, prorrateo y retroactivo); CC vs CP y topes; MEI y solidaridad; dinámica y liquidación; plus the 10 class-test items on altas/bajas effects (arts. 32/35/36 RIA). Anchors verified in BOE; some professor claims flagged `⚠️` in the resumen were not encoded (e.g. FNAE sigla, México-style dates). `npm run lint` clean; `tests/tema4-bank.test.ts` 10/10; `npm test` 368/368 across 49 suites.

### 1.3 Content — Tema 8 (II) IP gap audit vs. class 21-10 (2026-10-31)

Audit of resúmenes 21-10 pt1/pt2 against `topic_seguridad_social_tema_8_ip` (40 validated MCQs). Gaps closed by adding 12 manually authored, validated items (`item-t8ip-41…52`): días restantes de IT como cotizados para la carencia; HC sin alta = fecha de solicitud; transformación EC→jubilación vs profesional continúa; 15 años = requisito de alta (no carencia); cualificada 55↔75 % al trabajar/perder empleo; IPT compatible con desempleo involuntario; dictamen-propuesta complementario tras alegaciones; plazos 15 (alegaciones) / 180 (observación EP); ponente facultativo médico del INSS; IPA incompatible salvo art. 128 LGSS; resolución fija plazo de revisión encadenado; reclamación previa → Juzgado de lo Social vs. Ley 39 para afiliación/alta/baja. Defered: esquema comparativo (awaits temas 9-11) y las cinco grandes preguntas (solving framework, no MCQ). Bank now 52 items, keys 13/13/13/13; `npm run lint` clean; `npm test` 197/197 across 39 suites.

### 1.4 Content — Tema 15 (Ley 40/2015) gap audit vs. class 28-10 pt1 (2026-10-31)

Audit of `resumen 28-10 pt1` (Tema 15, §§3–5) against `topic_tema15` (61 items). Confirmed gaps G1–G9: desconcentración art. 8.2 (no item); delegación scope art. 9.1 (only irrenunciabilidad covered); revocación art. 9.3/9.6 (no item); encomienda formalización art. 11.3 (no item); avocación impugnación art. 10.2 (only notification covered by item 50); suplencia prelación art. 13.2 (only causes by item 54); secretario elegibilidad art. 16.1 (only functions by item 61); sesiones a distancia art. 17.1 (no item); instrucciones publicación art. 6.1 (only incumplimiento by item 44). Also fixed item-t15-45 `legal_basis`: `Art. 8.1` (was `9.1`). Added 9 validated items (`item-t15-62…70`): G1 desconcentración, G2 delegación scope, G3 revocación, G4 encomienda formalización, G5 avocación recurso, G6 suplencia prelación, G7 secretario elegibilidad, G8 sesiones a distancia, G9 instrucciones publicación. Bank now 70 items (keys A16/B18/C18/D18, ≤40% per position, no exact-balance test for Tema 15); `npm run lint` clean; `seed-integrity` 10/10; `seed-reconcile` 360/360; `npm test` passes.

### 1.5 Content — Tema 15 (Ley 39/2015 procedimental) gap audit vs. class 28-10 pt2 + remaining pt1 (2026-11-01, combined batch)

Audit of `resumen 28-10 pt2` (Ley 39/2015: registro, archivo, silencio, plazos, urgencia, comparecencia) combined with unresolved pt1 gaps. Added 6 validated items (`item-t15-71…76`) to `topic_tema15`: delegación/delegación-firma (C); órganos-colegiados-quórum (D); silencio-administrativo (A); cómputo-plazos/días-inhábiles (B); urgencia-plazos (C); comparecencia-obligatoria (D). Keys: C,D,A,B,C,D (no exact-balance test; no run >2). Legal anchors: Arts. 9.1/12, 17.2, 24.1, 30.2, 33.2, 19.1/14.2 (Ley 40/39). Deferred: dedicated `tema16` topic + bank for full Ley 39 separation (requires new topic + `seedData.ts` wiring). Bank now 76 items; `npm run lint` clean; `seed-reconcile` 366/366; validation-gate W1–W7 pass; `npm test` passes.

### 1.6 Content — Tema 16 separation: Ley 39/2015 gets its own topic (2026-11-03)

Closes the §1.5 deferral. New `topic_tema16` ("Tema 16 (bloque general) — Procedimiento administrativo común (Ley 39/2015)") registered in `seedTopics`; `seedDataTema15.ts` now derives topic placement from the item's legal anchor (`39/2015`/`203/2021` → Tema 16, else Tema 15), moving 40 items (acto administrativo concepto/clases/elementos, invalidez arts. 47-52, eficacia/motivación arts. 35/39/50, notificación/publicación arts. 40-46, silencio art. 24, plazos art. 30, urgencia art. 33, comparecencia art. 19 + RD 203/2021) and leaving 36 Ley 40/2015 items in Tema 15 (órganos, competencia, delegación/desconcentración/avocación/encomienda/suplencia, abstención/recusación, colegiados). Boot merge syncs seed topic placement for existing DBs — including attempted items (atom-style seed ownership) — and syncs seed topic name/description renames. `topicBadge` labels both as "Derecho Administrativo". Guards: seed-integrity F11 (every seed item resolves to a registered topic), F12 (split follows the legal anchor), seed-reconcile R18 (legacy `topic_tema15` + attempt is re-homed to `topic_tema16` on boot, attempt preserved); total unchanged at 366 (36 + 40).

### 1.7 Content — Tema 3 General (Tribunal Constitucional) new bank from class 26-10 (2026-11-03)

New topic `topic_constitucion_tema_3` ("Constitución Española - Tema 3: Bloque General - El Tribunal Constitucional") with a new bank file `server/seedDataTema3General.ts` (source of truth: resumen/clase 26-10 pt1 + `GENERAL/tema 3 general/TEMA 3.pdf` + `TEST 3.1.pdf`, preparador MAM). 24 manually authored, validated items (`item-t3g-1…24`) covering the 8 sections of the class: regulación (Título IX CE, LO 2/1979); composición y nombramiento (12 magistrados, 4+4+2+2, 3/5, ≥40 % paridad, juristas >15 años, incompatibilidades); requisitos e incompatibilidades; elección del Presidente (absoluta → 2ª votación → mayor antigüedad → mayor edad) y Vicepresidente; competencias (recurso de inconstitucionalidad 3 meses; cuestión sin plazo propio; amparo legitimados y plazos 20/30 días hábiles; conflictos de competencia y de protección de autonomía local; disposiciones sin fuerza de ley; tratados internacionales); organización interna (Pleno/Salas/Secciones, quórums, sentencias y recursos); efectos de las sentencias. Clusters `cluster_tc_*` (6), confusion pairs `pair_tc_*` (5), atoms `atom-t3g-*` (valid `AtomType` values only). New clusters/pairs/atoms wired into `seedClusters`/`seedConfusionPairs`/`seedAtoms`; `seedItemsTema3General` appended **last** in `seedItems` so `rebalanceCanonicalMcqOptions` does not reshuffle existing topics. Key balance 6/6/6/6, no run >2. Totals: seed-reconcile R1 366→**390** practice-eligible. `npm run lint` clean; `npm test` 210/210 across 40 suites. Note: no `tests/tema3-general-bank.test.ts` yet (per-bank integrity guard optional, cf. `tema8-bank.test.ts` / `tema8ip-bank.test.ts`).

### 1.8 Content — Tema 16 gap audit vs. class 28-10 pt2 (2026-11-03)

Audit of `resumen 28-10 pt2` (Ley 39/2015: arts. 13-14, 19, 21-25, 30-33 y 53) against `topic_tema16` (40 items). Closed 18 gaps with manually authored, validated items (`item-t15-77…94`) in `server/seedDataTema15.ts` (`seedItemsTema16Extra`, appended last in `seedItems`): plazo supletorio de 3 meses (21.3); dies a quo de oficio = fecha del acuerdo (21.3.a, caso 10/4→10/8); dies a quo a solicitud = entrada en registro competente (21.3.b, caso 10/4→12/4); excepciones de silencio desestimatorio (24.1); silencio estimatorio = acto finalizador y resolución posterior confirmatoria (24.2-24.3); certificado de silencio a petición = 15 días desde el día siguiente a la entrada en registro competente (24.4, caso 24/29-10); caducidad y archivo en procedimientos de gravamen (25.1.b); suspensión obligatoria por recusación/actuaciones complementarias (22.2); tope de 3 meses del informe preceptivo (22.1.d); ampliación del art. 23 limitada al plazo de tramitación y sin recurso; ampliación del art. 32 = mitad del plazo y antes del vencimiento; inimpugnabilidad del acuerdo de urgencia (33.2); días hábiles salvo ley/UE (30.2); último día inhábil → primer día hábil siguiente (30.5); presentación en registro electrónico inhábil → primera hora del primer día hábil (31.2.b); art. 14.2.c limitado al ejercicio de la actividad profesional; art. 13 vs. 53.1.f (trampa recurrente); art. 14.3 basta reglamento. BOE-verified anchors (Ley 39/2015, arts. 21-25, 30-33, 53). Totals: seed-reconcile R1 390→**408** (36 Tema 15 + 58 Tema 16). `npm test` 210/210 across 40 suites and the targeted seed suites 42/42 pass; at commit time `npm run lint` and `npm run build` were blocked only by unrelated uncommitted component work from a parallel workstream (`OnboardingModal.tsx`, `StudySetup.tsx`), not by this batch. **Resuelto el 2026-11-03:** lint, build y 210/210 verdes con ese trabajo integrado (ver §1.9).

### 1.10 Content — Tema 9 (Nacimiento y cuidado) gap audit vs. clase 4-11 + supuesto de repaso + parte 2 (2026-11-04)

Banco `seedDataTema9.ts` + meta `seedDataTema9Meta.ts` + registro en `seedData.ts`. **56 MCQs (`item-t9-1…56`)** cubriendo cobertura completa verificada contra el resumen/notas (`RESUMEN Y NOTAS TEMA 9 especifico 4-11.txt` §§1-5 + parte 2 11-04), las diapositivas (`Diaposiivas tema 9 ss.md`) y el supuesto oficial (`Supuesto repaso t. 9 especif,.pdf.md`): lote inicial1-24 (BR A1-2, anticipación A3, distribución A4, hospitalización A5, sin pago delegado A6, desempleo A7, fallecimiento menor A8, no contributivo B1-2, lactante C1-2, riesgos D1-3, asignación E1-3, pagos únicos F1-2, cáncer G1-4) + ampliación 25-32 (situaciones protegidas, hecho causante internacional/nacional, cuantía exenta IRPF, IPREM inferior, no acumulación 56 días, lactante 100% BR comunes, reubicación 7 meses) + cierre 33-56: requisitos del menor adoptado/acogido <6/6-18 ≥33% o dificultades (33), alta inexcusable (34), carencia 21-25 90/180 y 26+ 180/360 con regla del doble (35-36), resolución provisional→definitiva 3 meses (37), monoparental 32=6+22+4 (38), reglas de disfrute 15 días/semanas completas/intransferible/limitación (39), subsidio especial múltiple contributivo 6 semanas pago único tras 6 solo uno (40), diferimiento desde el alta excluidas 6 (41), fallecimiento progenitor acumulación (42), cotización patronal/obrera (43), desempleo 2ª dirección suspende/reanuda (44), no contributivo beneficiarios alta sin carencia (45), lactante requisitos/certificación/exclusión funcionarios (46), riesgo embarazo inicio/extinción/gestión (47), asignación competencias CCAA/IMSERSO vs INSS (48), efectos trimestrales/pago semestral-mensual/30 días (49), pago único requisitos contrast 1.000€ vs múltiple (50), cáncer matrimonio/novedades residencia/escolarización (51), BR ingreso reciente mes anterior/mismo mes (52), cáncer cuantía individual 100% proporcional/gestión Mutua/extinción SPS (53), TREBEP vs general semana 37 (54), asignación beneficiarios adicionales huérfanos/custodia/acuerdo (55), extinción nacimiento art. 8.12 (56). Clusters `cluster_*` (13), confusion pairs `pair_*` (5) registrados; topic `topic_seguridad_social_tema_9`. Key balance exacto 14/14/14/14, sin runs >2; duplicados eliminados (F6) y longitud ≤1,25× (F3). `npm run lint` limpio; `npm test` con R1 actualizado (432→464). BOE-verified anchors: arts. 177-192, 248, 284, 351-360 TRLGSS; RD 295/2009 arts. 7-8,12; RD 1335/2005 arts. 9-11; arts. 37.4/37.6 ET; TREBEP arts. 48.f/49.a/49.e. **No BOE-verificados independientemente**: importes LPGE (IPREM/SMI/1.000 €) como referencia normativa; anclas nuevas `art. 7 RD 295/2009` y `art. 49.a TREBEP` marcadas como fuente interna. Definidos como `validated` manual; nada en `draft`. Diferido (baja prioridad docente, no MCQ): fraude/pérdida-suspensión procesal y mecánica de liquidación patronal, artistas/taurinos con descubierto, transitoria de permisos parentales, esquema comparativo completo (espera temas 10-11) y 5 grandes preguntas (marco, no MCQ). **Nota técnica**: inserción al final de `seedItems` para preservar `rebalanceCanonicalMcqOptions`; actualizados `seed-reconcile` R1 (408→464), `README.md` (458/464), `docs/ACCEPTANCE.md` (458/464).

> **Actualizado:** `tests/seed-reconcile.test.ts` R1 (432→464); `implementation_plan.md` §1.10; `server/seedDataTema9.ts` (56, duplicados depurados); `README.md` y `docs/ACCEPTANCE.md` sincronizados.

### 1.11 Content — Tema 9 parte-2 gap audit vs. resumen parte 2 (2026-11-09)

Auditoría de `RESUMEN Y NOTAS TTEMA 9 especifico 4-11 parte 2.txt` contra el banco de 56 ítems (baseline `7a2605b`), re-audito ítem a ítem antes de escribir: de los 12 gaps aprobados, 7 los cerró ya la ampliación `7a2605b` (parto múltiple, tramos de carencia, pago único, lactante, asignación, custodia/huérfanos, escolarización). Añadidos 5 ítems validados (`item-t9-57…61`): **57 (A)** carencia agrupada — IT semana 39 (art. 172.a remite al art. 178.1), corresponsable del lactante (art. 184, «mismos requisitos») y CUME (art. 191.1) comparten los tramos del art. 178 con exención <21 años; **58 (B)** ventana de bases con antigüedad <12 meses — alta 8-ene → hecho causante 8-nov → [8 ene, 30 sep], con distractor-trampa «de septiembre a septiembre = 13 meses» (art. 248.1.b); **59 (C)** informe del CUME = facultativo de atención primaria **o especializada** del SPS de la CA (art. 190.2); la versión más estrecha del profesor («solo primaria») va como distractor `hyper_narrow_statement`; **60 (D)** modos del art. 191.2 — a favor de una o de ambas de forma alternativa o simultánea; el requisito de «personas distintas» solo concurre con más de una persona a cargo; **61 (A)** secuencia del art. 186 + art. 26.3 LPRL — deber de cambio propuesto → imposibilidad o no exigibilidad razonable (incluye el segundo supuesto, ausente en `item-t9-13`). Anclas verificadas una sola vez contra BOE-A-2015-11724 (arts. 172/178/184/186/190.2/191.2/192/248.1.b) y art. 26.3 LPRL; slips del profesor codificados como distractores, nunca como clave. Keys A16/B15/C15/D15, sin runs >2; F3 ≤1,25× comprobado a mano. Totals: R1 464→**469**; `README.md`/`docs/ACCEPTANCE.md` 458/464→463/469. Diferido (acordado): G13 cónyuge si se casa (cubierto por `item-t9-51`), G14 CCAA/IMSERSO (`item-t9-48`), G15 intervalo 9-12 meses (resuelto 2026-11-19: etiqueta ambigua, ver docs/CONTENT-COVERAGE.md Tier B), tabla RG/TREBEP del §3.6 y contradicciones del profesor (360/180, redacción del 50 %, cifras del SMI, Victoria 4× SMI). Verificación: `npm run lint` limpio; `npm test` **318/318 en 43 suites** (un `answer_in_stem` crítico detectado en `item-t9-58` en la pasada de puertas se corrigió reescribiendo la ventana como «desde la fecha de alta»); `npm run build` OK.

> **Actualizado:** `server/seedDataTema9.ts` (61; clave A16/B15/C15/D15); `server/seedDataTema9Meta.ts` (`source_file` con la parte 2); `tests/seed-reconcile.test.ts` R1 (464→469); `implementation_plan.md` §1.11; `README.md` y `docs/ACCEPTANCE.md` (463/469).

### 1.12 Content — Tema 3 parte-2 gap audit vs. resumen clase 9-11 T3&T4 (2026-11-10)

Auditoría de `ESPECIFICO/Tema 3/resumen gemini.txt` (clase 9-11-26) contra el banco de 49 ítems (baseline `11b3d71`), deduplicada contra el TEST 3.1 (ya cubierto por los ítems 31-40) y contra las 10 preguntas del test en directo (§5 del resumen); §1 (logística) ignorada. Añadidos 12 ítems validados (`item-t3-50…61`) en `server/seedDataTema3.ts` (`seedItemsTema3Parte2`, concatena al final de `seedItems` para no alterar el ciclo canónico F2): **50** variación de datos de la afiliación = 3 días naturales ante cualquier Administración (art. 28 RIA; contraste con los 6 días del art. 32.3.2, par `pair_variacion_afiliacion_3d_vs_baja_variacion_6d`); **51** alta presunta en enfermedad común = asistencia sanitaria pero no subsidio por IT (art. 166.4 TRLGSS); **52** plazo sin precisar el cómputo → días hábiles supletorios (art. 30.2 LPAC); **53** en el RETA no cabe pluriempleo, alta única (art. 7 RIA verbatim + flag internal-source); **54** pluriactividad = alta obligatoria en dos o más regímenes distintos (art. 7 RIA, par `pair_pluriempleo_vs_pluriactividad`); **55** no solicitar la afiliación preceptiva = infracción administrativa LISOS (flag interno, sin artículo puntualizado); **56** NUSS ante la DP de la TGSS o Administración de la Seguridad Social (arts. 7 y 15 TRLGSS, par `pair_nuss_vs_ccc`); **57** convenio especial: 1 año para solicitarlo desde la baja (art. 3.1 Orden TAS/2865/2003 verificado; el chunk interno cita «arts. 4 y 5» para el mismo requisito — discrepancia anotada, chunk intacto); **58** causas tasadas del recurso de revisión (art. 125 LPAC, verbatim `RECURSOS.pdf`: error de hecho de los propios documentos, documentos posteriores esenciales, documentos/testimonios falsos, conducta punible en sentencia firme); **59** reposición: resolución y notificación en 1 mes (art. 124 LPAC, par `pair_alzada_vs_reposicion`); **60** el INSS no revoca por sí sus actos declarativos de derechos → declaración de lesividad y vía judicial, límite de 4 años (arts. 146.1 y 146.3 LRJS, ancla nueva); **61** solo la ITSS sanciona: la TGSS gestiona y recauda pero no multa (LISOS genérico, flag interno). Anclas BOE verificadas una sola vez: art. 28 RIA (BOE-A-1996-4447), art. 3.1 Orden TAS/2865/2003 (BOE-A-2003-19281), art. 30.2 LPAC y arts. 146.1/146.3 LRJS. Sin cifras €/% anuales (F7); F3 comprobado a mano (ratios 0,72-0,92) y sin fugas de la respuesta en los enunciados. Totals: R1 469→**481**; `README.md`/`docs/ACCEPTANCE.md` 463/469→475/481. Tier B diferido (acordado): afiliación indebida/devolución de cuotas, retención de la cuota obrera en el mes de pago, test P4 lugar del autónomo, legitimación de oficio, exclusiones art. 1.3 ET, presunción de laboralidad, CCC secundarios, baja temporal 56/59, caso 2 conocimiento previo, «no huelga → alta real»; fuera de alcance: tipos 28,30 %/MEI (Tema 4, cifras 2027 pendientes) y sucesión solidaria (Tema 5). Verificación: `npm run lint` limpio; `npm test` **318/318 en 43 suites**.

> **Actualizado:** `server/seedDataTema3.ts` (61; nuevo export `seedItemsTema3Parte2`); `server/seedData.ts` (import + spread final); `tests/seed-reconcile.test.ts` R1 (469→481); `implementation_plan.md` §1.12; `README.md` y `docs/ACCEPTANCE.md` (475/481).

### 1.14 Content — Tema 15 general gap audit vs. carpeta "Tema 15 general" (2026-11-10)

Auditoría de la carpeta `GENERAL/Tema  15  general` (43 láminas de diapositivas que reproducen **verbatim** los arts. 5–52 L40/2015, arts. 40–46 + RD 203/2021, el `Comprehensive summary`, el `MASTER SCHEMA` con su tabla de trampas, el `tema15_test_61_questions.md` y el test de la academia con clave oficial) contra los dos bancos del bloque general: `topic_tema15` (Ley 40/2015, 36 ítems) y `topic_tema16` (Ley 39/2015, 58 ítems), más el resumen de clase `28-10 pt1` (Ley 40/2015) y `28-10 pt2` (Ley 39/2015). Añadidos **51 ítems validados** en `server/seedDataTema15Extra.ts` (`seedItemsTema15Extra` + `seedItemsTema16Extra2`, ambos añadidos al final de `seedItems` para no alterar el ciclo canónico F2).

**40 ítems de Ley 40/2015** (`item-t15-95…134`): **95** art. 5.1 condición alternativa («o» entre efectos jurídicos frente a terceros y carácter preceptivo); **96** art. 5.4 duplicación (misma Administración + función + territorio + población); **97** art. 6.1 las instrucciones y órdenes de servicio no son fuentes del derecho; **98** art. 7 órganos consultivos (independencia y actuación colegiada de los servicios de asistencia jurídica); **99** art. 8.1 ninguna de las cuatro técnicas altera la titularidad; **100** art. 8.3 atribución sin órgano (inferiores por materia y territorio; superior jerárquico común); **101** art. 9.1 aprobación previa en la AGE (Ministerios distintos); **102** art. 9.3 publicación de la delegación y su revocación; **103** art. 9.7 quórum o mayoría especial en el acuerdo de delegación; **104** art. 12.1 la firma solo se delega en dependientes; **105** art. 10.2 el acuerdo de avocación se notifica antes **o simultáneamente** a la resolución final; **106** art. 11.1 requisitos habilitantes de la encomienda; **107** art. 11.3.a misma Administración (normativa propia o acuerdo expreso, publicado para eficacia); **108** arts. 12.3 y 13.4 mención en la resolución; **109** art. 13.2 la suplencia no altera la competencia ni exige publicación; **110** art. 14.1 remisión directa del incompetente; **111** art. 14.2 declinación o requerimiento de inhibición; **112** art. 14.3 conflictos de atribución (misma Administración, sin jerarquía, procedimiento vivo); **113** art. 23.2.b 4.º grado de consanguinidad / 2.º de afinidad; **114** art. 23.2.e servicios profesionales en los dos últimos años (frente a la relación de servicio, sin plazo); **115** art. 23.3 el superior puede ordenar la abstención; **116** art. 24.1 recusación en cualquier momento de la tramitación; **117** art. 24.2 por escrito, expresando la causa; **118** art. 24.3 sustitución acto seguido; **119** art. 15.2 colegiados integrados sin participar en la estructura jerárquica; **120** art. 15.3 publicidad del acuerdo de creación (efectos frente a terceros); **121** art. 16.3 el miembro que suple al Secretario no miembro conserva sus derechos; **122** art. 17.2 constitución sin convocatoria previa; **123** art. 17.5 lugar de adopción de los acuerdos a distancia; **124** art. 17.6 exención de responsabilidad de quienes votan en contra o se abstienen; **125** art. 18.2 aprobación del acta (misma reunión o inmediata siguiente); **126** art. 19.2.d voto dirimente del Presidente; **127** art. 19.3.a antelación mínima de dos días para la convocatoria; **128** art. 19.3.c los miembros natos no pueden abstenerse; **129** art. 20.2 presupuesto indispensable para constituir un colegiado; **130** art. 21.1 interministeriales vs. ministeriales; **131** art. 21.2 representantes de otras Administraciones; **132** art. 22.4 modificación y supresión (misma forma; extinción automática si se fijó plazo); **133** art. 9.1 aprobación previa (mismo Ministerio, superior común); **134** art. 17.1 garantías de la sesión a distancia.

**11 ítems de Ley 39/2015** (`item-t15-135…145`): **135** art. 112.1 acto de trámite cualificado (el único recurrible por separado); **136** art. 49.1 la nulidad no se extiende a los sucesivos independientes; **137** art. 49.2 nulidad parcial (parte determinante); **138** art. 51 conservación de actos y trámites; **139** art. 38 ejecutividad; **140** art. 39.4 observancia de los actos propios aunque no haya jerarquía; **141** art. 39.5 requerimiento previo a otra Administración (art. 44 LJCA) y suspensión del procedimiento; **142** art. 41.5 rechazo de la notificación; **143** art. 43.3 cumplimiento del cómputo con la puesta a disposición; **144** art. 39.2 eficacia demorada; **145** art. 2.2.b) ámbito subjetivo (entidades privadas vinculadas).

**Hallazgos de la auditoría.** (a) Los **arts. 18 y 19 L40/2015** (actas; régimen de los colegiados de la AGE) no aparecen en ninguna lámina de las diapositivas —que saltan del art. 17 al 20— pese a que el profesor los declara «materia oficial de examen» (resumen 28-10 pt1): eran el mayor hueco del banco. (b) La **numeración consolidada vigente** sitúa la competencia en el art. 8 (las diapositivas la rotulan «Art. 9») y la delegación en el art. 9 L40/2015 (la diapositiva 30 rotula «Art. 9 Ley 39/2015»); los ítems usan la numeración consolidada, que el banco ya seguía desde §1.4. (c) El **art. 14 L40/2015** (decisiones sobre competencia) y el **art. 7** (órganos consultivos) no tenían ningún ítem. (d) El bloque de **cifras de abstención** de la guía de estudio (4.º/2.º grado, dos años) nunca se había itemizado. (e) **Diferido**: firmeza del acto (solo aparece en el art. 122 L39/2015, bloque de recursos de otro tema) y ámbito subjetivo de la Ley 39/2015 (arts. 1–12, fuera de las clases 28-10). Ver `docs/CONTENT-COVERAGE.md` §Tier B.

**Verificación.** `npm run lint` limpio; `npm test` **331/331 en 44 suites** (nuevo `tests/tema15-bank.test.ts`, B1–B12: recuentos 76/69, serie de ids contigua 1–145, 4 opciones con una sola clave, sin fuga de respuesta en el enunciado, sin caracteres fuera del latín, explicación y tipo de trampa por distractor, correct ≤1,25× la media de distractores, clave ≤40 % en el banco combinado, rachas ≤2, y ancla legal coherente con el topic); `seed-reconcile` R1 481→**532**; `npm run build` OK. Anclas contrastadas contra el texto consolidado del BOE (Ley 40/2015 BOE-A-2015-10566, actualización 02/08/2024; Ley 39/2015 BOE-A-2015-10565, 06/11/2024).

> **Actualizado:** `server/seedDataTema15Extra.ts` (nuevo, 51 ítems); `server/seedData.ts` (import + spread final); `tests/tema15-bank.test.ts` (nuevo, B1–B12); `tests/seed-reconcile.test.ts` R1 (481→532); `implementation_plan.md` §1.14; `README.md` y `docs/ACCEPTANCE.md` (526/532, 331/44); `docs/CONTENT-COVERAGE.md` (matriz Tema 15/16 + Tier B); `docs/sessions/2026-11-10-tema15-general.md`.

### 1.15 Content — Tema 3 actos indebidos y devolución de cuotas vs. clase 9-11 (2026-11-11)

Auditoría del bloque de **efectos de los actos indebidos** de la clase 9-11 (`ESPECIFICO/Tema 3/resumen gemini.txt` §3.9, `Resumen clase 9-11 T3&T4 comun.txt` §4.9 y transcript 02:30–02:46) contra el banco de 61 ítems, deduplicada contra `TEST 3.1` (10 preguntas, sin contenido de actos indebidos) y contra las 10 preguntas del test en directo. Cierra el headliner de Tier B «afiliación indebida + devolución de cuotas». Añadidos **8 ítems validados** (`item-t3-62…69`) en `server/seedDataTema3.ts` (`seedItemsTema3Parte3`, añadido al final de `seedItems` para no alterar el ciclo canónico F2).

**Los 8 ítems** (anclas verificadas contra el texto consolidado del BOE, RD 84/1996 BOE-A-1996-4447, actualización 30/07/2026, arts. 57–63 RIA): **62** afiliación indebida de persona excluida del campo de aplicación → reposición a la situación anterior y cuotas sin efecto alguno, hayan causado o no prestaciones (art. 59.1–2); **63** devolución de cuotas de buena fe → no anteriores a 4 años, deducidas las prestaciones indebidamente percibidas (art. 59.2); **64** compra de prestaciones (subida fraudulenta de la base) → ingreso malicioso, sin devolución (art. 59.2 in fine); **65** inscripción indebida con dolo/negligencia/morosidad → la TGSS da cuenta a la ITSS para el acta de infracción, nunca multa por sí misma (art. 57.2); **66** alta indebida de quien no debe figurar en ningún régimen → efectos del art. 59, frente al cómputo recíproco del art. 60.2 cuando sí procede otro régimen (art. 60.1); **67** variación de datos indebida → efectos desde la comunicación rectificadora o desde la fecha de la resolución (art. 62); **68** tarifación indebida por error de la TGSS → sin recargo y devolución del exceso, frente al régimen imputable al empresario (art. 58.1.1.º vs .2.º); **69** baja indebida con actividad continuada → no se interrumpe la obligación de cotizar, reclamación de cuotas ≤ 4 años, sea cual sea la causa (art. 61.3.º).

**Hallazgos de la auditoría.** (a) El banco solo cubría los efectos temporales de la baja indebida (art. 61.2) y del alta indebida con otro régimen (art. 60.2); la **afiliación indebida (art. 59)**, la **devolución de cuotas** y la **derivación a la ITSS (art. 57.2)** no tenían ningún ítem. (b) El resumen mezcla los efectos de cada acto; los ítems los separan por acto (inscripción, afiliación, alta, variación, tarifación, baja) para que la discriminación sea testable. (c) **Diferido**: revisión de oficio por la TGSS (rectificación de errores materiales), sin ancla BOE puntual verificada en este lote — anotado en `docs/CONTENT-COVERAGE.md` §Tier B.

**Verificación.** `npm run lint` limpio; `npm test` **347/347 en 45 suites** (nuevo `tests/tema3-bank.test.ts`, T1–T12: 69 ítems, serie de ids contigua 1–69, 4 opciones con una sola clave, sin fuga de respuesta en el enunciado, sin caracteres fuera del latín, explicación y tipo de trampa por distractor, trampas distintas en el lote, correct ≤1,25× la media de distractores, posición canónica ≤40 % y lote equilibrado 2/2/2/2, sin rachas ≥3, ancla RIA y clúster propios, y lote añadido al final de `seedItems`); `seed-reconcile` R1 532→**540**; `npm run build` OK.

> **Actualizado:** `server/seedDataTema3.ts` (69; nuevo export `seedItemsTema3Parte3`); `server/seedData.ts` (import + spread final); `tests/tema3-bank.test.ts` (nuevo, T1–T12); `tests/seed-reconcile.test.ts` R1 (532→540); `implementation_plan.md` §1.15; `README.md` y `docs/ACCEPTANCE.md` (534/540, 347/45); `docs/CONTENT-COVERAGE.md` (matriz Tema 3 + Tier B); `AGENTS.md` y `.opencode/agent/oposilab-guardian.md` (347/45, 31 archivos); `docs/sessions/2026-11-11-tema3-actos-indebidos.md`.

### 1.16 Content — Tema 16 fin de vía administrativa y firmeza (Ley 39/2015, 2026-11-18)

Micro-lote aprobado (A2, LO5/LO1) para cerrar la fila Tier B «firmeza del acto administrativo y fin de vía» (Tema 16) con anclaje literal en **BOE-A-2015-10565** (Ley 39/2015, consolidado). Añadidos **3 ítems validados** (`item-t15-146…148`) a `topic_tema16` en `server/seedDataTema15Extra.ts` (`seedItemsTema16Extra2`, añadido al final del batch para no alterar el orden previo).

**Los 3 ítems:** **146 (D)** actos que ponen fin a la vía (art. 114.1.c): resoluciones de órganos sin superior jerárquico, salvo ley en contrario; **147 (A)** ámbito estatal (art. 114.2): actos del Gobierno y de Ministros/Secretarios de Estado en ejercicio de sus competencias; **148 (C)** firmeza por no interponer alzada en plazo contra acto expreso (arts. 121.1 y 122.1): la resolución será firme a todos los efectos. Sin solape con `item-t15-26` (notificación, art. 40.2) ni con los ítems de recursos de Tema 3.

**Anclas BOE verificadas (texto consolidado):** art. 114.1 («Ponen fin a la vía administrativa: … c) Las resoluciones de los órganos administrativos que carezcan de superior jerárquico, salvo que una Ley establezca lo contrario.»); art. 114.2 («En el ámbito estatal ponen fin a la vía administrativa… a) Los actos administrativos de los miembros y órganos del Gobierno. b) Los emanados de los Ministros y los Secretarios de Estado en el ejercicio de las competencias que tienen atribuidas los órganos de los que son titulares.»); art. 121.1 (objeto del recurso de alzada frente a actos que no ponen fin a la vía) y art. 122.1 («El plazo para la interposición del recurso de alzada será de un mes, si el acto fuera expreso. Transcurrido dicho plazo sin haberse interpuesto el recurso, la resolución será firme a todos los efectos.»).

**Actualizaciones:** `server/seedDataTema15Extra.ts` (`seedItemsTema16Extra2` 11→14, serie hasta `item-t15-148`); `tests/tema15-bank.test.ts` (B1 69→72, B9 claves `{A:14,B:13,C:14,D:13}`, B12 14/148); `tests/seed-reconcile.test.ts` R1 540→543; `README.md`, `docs/ACCEPTANCE.md`, `docs/CONTENT-COVERAGE.md` (Tema 16 72, Tier B firmeza/fin de vía cerrado), `implementation_plan.md` (§1/§1.13/§1.16 y puntero de próximos pasos), `docs/sessions/2026-11-18-tema16-fin-via.md`.

**Verificación:** `npm run lint` limpio (exit 0). Focales verdes: `tests/tema15-bank.test.ts`, `tests/seed-integrity.test.ts`, `tests/seed-reconcile.test.ts`, `tests/doc-freshness.test.ts` (ajuste previo: longitud de opciones en `item-t15-147` para cumplir F3/B8 ≤1,25×). `npm test` **358/358 en 48 suites** (32 ficheros, 0 fallos, ~10,3 s, exit 0). `npm run build` OK (exit 0; avisos no bloqueantes de chunk size y `import.meta` en bundle CJS de `server/pdfImport.ts`).

### 1.17 Content — Tema 16 ámbito subjetivo de la Ley 39/2015 (arts. 1, 3, 4, 5.3 y 7, 2026-11-19)

Micro-lote (Tier B) para cerrar la fila «Ámbito subjetivo de la Ley 39/2015 (arts. 1–12)». Añadidos **5 ítems validados** (`item-t15-149…153`) a `topic_tema16` en `server/seedDataTema15Extra.ts` (`seedItemsTema16Extra2`, 14→19 ítems, serie hasta 153), todos anclados en BOE-A-2015-10565 (texto consolidado, consultado 2026-11-19): **149 (B)** art. 1 objeto de la Ley; **150 (C)** art. 4 concepto de interesado (tres categorías); **151 (D)** art. 5.3 acreditación de la representación (actos que la exigen vs. mero trámite); **152 (A)** art. 7 pluralidad de interesados (prelación); **153 (B)** art. 3 capacidad de obrar (tres categorías). Sin solape con `item-t15-145` (art. 2.2.b) ni con otros ítems del banco.

**Actualizaciones:** `server/seedDataTema15Extra.ts` (`seedItemsTema16Extra2` 14→19, serie hasta `item-t15-153`); `tests/tema15-bank.test.ts` (B1 72→77, B9 claves `{A:15,B:15,C:15,D:14}`, B12 19/153); `tests/seed-reconcile.test.ts` R1 543→548; `README.md`, `docs/ACCEPTANCE.md`, `docs/CONTENT-COVERAGE.md` (Tema 16 77, Tier B ámbito subjetivo cerrado), `implementation_plan.md` (§1/§1.13/§1.17 y puntero de próximos pasos), `docs/sessions/2026-11-19-tema16-ambito-subjetivo.md`.

**Verificación:** `npm run lint` limpio (exit 0). Focales verdes: `tests/tema15-bank.test.ts`, `tests/seed-integrity.test.ts`, `tests/seed-reconcile.test.ts`, `tests/doc-freshness.test.ts`. `npm test` **358/358 en 48 suites** (32 ficheros, 0 fallos, ~9 s, exit 0). `npm run build` OK (exit 0).

---

### 1.13 Verification Evidence (current verified baseline)

- `npm run lint`: `tsc --noEmit` limpio (2026-12-15).
- `npm test`: **464/464 en 61 suites** (46 ficheros `tests/*.test.ts`, 0 fallos, ~6 s, 2026-12-15).
- `npm run build`: OK (2026-12-15, `vite build` + `esbuild server.ts` → `dist/server.cjs`; aviso no bloqueante de chunk >500 kB).
- Contenido: `tests/seed-reconcile.test.ts` R1 confirma 1013 sembrados / 1013 elegibles; `tests/doc-freshness.test.ts` X1/X3 verdes (conteos y matriz alineados). Integridad de bancos/semillas y puertas de validación/a11y verdes en la suite completa.

> **Nota histórica:** las verificaciones registradas en §1.3–§1.12, §1.14–§1.15 corresponden a sus fechas/lotes respectivos (p.ej. §1.15: 347/347 en 45 suites el 2026-11-11). Este apartado refleja la línea base verificada más reciente.

### 1.9 Content/UX — onboarding, diálogos accesibles y StudySetup destilado (2026-11-03)

Pasada de diseño/UX sobre `src/App.tsx` y los componentes compuestos. Cambios verificados en el árbol (sin commit al cierre de esta revisión):

- **Onboarding de primer arranque:** `OnboardingModal.tsx` (4 pasos: bienvenida, baremo +1/−0,25, confianza 0–3 y arranque del primer test) disparado desde `StudySetup.tsx` y recordado en `localStorage` (`oposilab_onboarding_completed`); se puede saltar.
- **Accesibilidad de diálogos:** `src/utils/useFocusTrap.ts` (focus-in, ciclo Tab/Shift+Tab, Esc y restauración de foco) cableado en `CreateTopicModal`, `HelpShortcutsModal`, `InterleavedBlockModal` y `JevLabModal`, con `role="dialog"`, `aria-modal` y `aria-labelledby`. Pendiente: `OnboardingModal` y los overlays antiguos de `ItemBank`/`ErrorRepairStudio`.
- **Punto de decisión destilado:** `StudySetup` muestra cuatro formas principales; Plazos/Cuantías y Duelo se revelan bajo "Más formas de practicar". El runner colapsa ritmo/exportar/guardar/progreso en "Más opciones" y sustituye el selector de baremo por una pill de solo lectura cuando queda bloqueado.
- **Navegación y feedback:** atajos `Alt+1/2/3` a Panel/Test/Reparación; confirmación antes de descartar una sesión; foco visible y etiquetas de contraste ajustadas en controles.
- **Contenido:** sin cambios de ítems en esta pasada.

Verificación: `npm run lint` limpio, `npm test` **210/210 en 40 suites**, `npm run build` OK. `docs/ACCEPTANCE.md` criterios 31–35 recogen la evidencia; el criterio 32 queda 🟡 por la cobertura parcial de diálogos.

### 1.1 Hardening de auditoría — 2026-10-23

Auditoría exhaustiva (freeze `71935c2`) + remediación FIX 1–9, verificada con `npm run lint`
(limpio) y `npm test` (**183/183**, 40 suites). Informe: `docs/audit/2026-10-23/REPORT.md`.

- **FIX 1–2 (S1)**: scorer endurecido (cloze exacto, spot_error sin selecciones triviales,
  number_sort normalizado, errorCode limpio en aciertos) y guarda de teclado del runner
  (dígitos solo en `contrast_card`).
- **FIX 3–8 (S2)**: exportador Anki posicional (A/B/C/D) con fallbacks de campos; graduación SRS
  con flags efectivos y crédito de formato solo en acierto; Zod en las 13 rutas antes sin validar;
  scheduler determinista con límite de runs de formato; migraciones aditivas `ALTER TABLE` en
  `server/sqlite/connection.ts`; `PORT` configurable y `engines >=22.5`.
- **FIX 9**: smoke runtime en `PORT=3210` (dev + dist) con evidencia en
  `docs/audit/2026-10-23/evidence/smoke-transcript-fixed.txt`; conteos de pruebas actualizados
  en README y ACCEPTANCE.

### 1.2 Re-medición tras descartar el WIP mercury-decide — 2026-10-26

La medición del close-out (183/183, 40 suites) se hizo con un WIP no commiteado en el árbol
(mercury-decide, ver `docs/audit/2026-10-23/REPORT.md` §«Pre-existing work»); ese WIP se
descartó a posteriori y 11 pruebas en 3 suites nunca fueron parte del repo. Además, `c755ce3`
(FIX 5) había commiteado las 4 rutas Jev de `server.ts` llamando a `JevClient` con un parámetro
`model` que nunca llegó a `server/jev.ts` (era parte del WIP): `npm run lint` quedó con 4 errores
TS2554 en HEAD. Las llamadas se restauraron a las firmas 1–2 argumentos de `JevClient`
(`/api/jev/audit-item`, `diagnose-attempt`, `classify-atom`, `verify-cascade`).

Recuento de esa revisión: **172/172 en 37 suites**, `npm run lint` limpio. Recuento actual:
**318/318 en 43 suites** (2026-11-10, §1.11). `REPORT.md` y sus logs se conservan como registro
histórico (medidos con el WIP presente).

---

## 2. Architecture Decisions (ADR)

### ADR-1: Keep Vite + React + Express. Do NOT migrate to Next.js.
- Spec §6 *prefers* Next.js, but the app is complete, local-first, single-command, and framework migration is pure churn with zero pedagogical value.
- **Deviation documented here; accepted unless the user veto.**

### ADR-2: Migrate storage JSON → **SQLite** at `./data/oposilab.db`. ✅ DONE (Phase A)
- Spec §6 requires SQLite. The old `data/oposilab.db.json` was a full-state read/rewrite file: fragile under crash and unbounded growth as attempts accumulate.
- **Driver: `node:sqlite` (Node built-in), not better-sqlite3.** better-sqlite3 install was blocked by a *pre-existing* npm peer conflict (vite 8 ↔ esbuild 0.25). `node:sqlite` ships with Node ≥ 22.5: zero native deps, zero install risk, synchronous API nearly identical to better-sqlite3. Documented in `server/sqlite/connection.ts`.
- **FK enforcement intentionally OFF** (SQLite default): the JSON store never cascaded deletes; enabling cascades would silently change app behavior (deleting a topic would vanish its items). REFERENCES clauses remain as documentation.
- Architecture: in-memory working set unchanged (`db.ts` public API identical) + `persistAll()` syncing all tables in **one WAL transaction per mutation** (delete-stale + upsert-current). Settings as key/value rows; polymorphic payloads (options, cloze_data, contrast_data, …) as JSON columns.
- **Auto-migration:** on boot, if SQLite is empty and legacy JSON exists → `migrateJsonToSqlite()` imports it and renames the JSON to `*.migrated.bak` (never deletes). Standalone CLI: `npx tsx scripts/migrate-json-to-sqlite.ts`. Tests override the data dir via `OPOSILAB_DATA_DIR` (used by `tests/sqlite.test.ts`).
- Drizzle ORM: **not adopted** (spec lists it as preferred, not required). Thin hand-rolled mappers + Zod validation cover the need.
- Verified in this revision: focused restart tests pass 2/2 and `tsc --noEmit` is clean; the full suite remains pending safe isolation.

### ADR-3: Add Zod for all API input validation (spec §6). ✅ DONE (2026-10-23)
- All body routes validate via a shared `validateBody` helper; the 13 routes that previously trusted `req.body` were wired with dedicated schemas (audit FIX 5, `tests/schema-contracts.test.ts`). Zod schemas in `src/schemas/` shared by client & server; 400 responses with issue details.

### ADR-4: node:test via tsx stays (not Vitest).
- The test runner remains `node:test` through `tsx`; all suites must use isolated data directories before full-suite execution is trusted.

### ADR-5: Firebase stays **optional and lazy**.
- Spec forbids cloud accounts as a dependency. Verify the app boots and runs 100% with no Firebase env vars; `AuthProvider` must degrade to anonymous/local-only. If it hard-fails, gate behind lazy init.

---

## 3. Target File Structure (Δ = new in this plan)

```
oposilab-mcq-trainer/
├── server.ts                        # Express routes (add Zod validation middleware)
├── server/
│   ├── db.ts                        # Public API unchanged; backend swapped to SQLite
│   ├── sqlite/
│   │   ├── Δ schema.sql             # DDL: 14 tables (§4)
│   │   └── Δ connection.ts          # Singleton better-sqlite3 instance + WAL
│   ├── scheduler.ts                 # SRS + interleaving (unchanged)
│   ├── exporter.ts                  # Anki/CSV/Quizlet/MD (unchanged)
│   ├── ai.ts, jev.ts                # Optional AI + local fallback (unchanged)
│   ├── Δ heuristics.ts              # Offline regex atom-suggestion engine (§8.2 of spec)
│   └── Δ pdfImport.ts               # pdf-parse wrapper w/ graceful failure
├── src/
│   ├── types.ts                     # Unchanged (already aligned)
│   ├── Δ schemas/                   # Zod schemas: topic, chunk, atom, cluster,
│   │                                #   confusionPair, item, attempt, settings
│   ├── components/                  # Existing UI; deltas in Phase C–E
│   ├── scoring/evaluateItem.ts      # Existing
│   └── utils/learningDesignValidator.ts
├── Δ scripts/migrate-json-to-sqlite.ts
├── data/                            # oposilab.db (SQLite) — already gitignored dir
├── tests/oposilab.test.ts           # Extended per phase
└── docs/plans/                      # Archived plans
```

---

## 4. SQLite Schema (DDL plan)

Maps the existing TS interfaces 1:1 (no data-model changes). JSON columns for polymorphic payloads keep queries simple; indexes on hot filters.

```sql
CREATE TABLE topics (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '',
  source_file TEXT, status TEXT CHECK(status IN ('draft','active','archived')) DEFAULT 'draft',
  created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE source_chunks (
  id TEXT PRIMARY KEY, topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,
  page_number INTEGER, article_reference TEXT,
  raw_text TEXT NOT NULL, summary TEXT, order_index INTEGER NOT NULL
);
CREATE TABLE atoms (
  id TEXT PRIMARY KEY, topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
  source_chunk_id TEXT REFERENCES source_chunks(id) ON DELETE SET NULL,
  text TEXT NOT NULL, atom_type TEXT, legal_basis TEXT, cluster_id TEXT,
  confusion_pair_id TEXT, tags TEXT /* JSON array */, difficulty INTEGER DEFAULT 3,
  figure_status TEXT, status TEXT CHECK(status IN ('draft','validated','deprecated')) DEFAULT 'draft',
  created_at TEXT, updated_at TEXT
);
CREATE TABLE clusters (
  id TEXT PRIMARY KEY, topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,
  name TEXT NOT NULL, description TEXT DEFAULT '', type TEXT, priority TEXT DEFAULT 'medium'
);
CREATE TABLE confusion_pairs (
  id TEXT PRIMARY KEY, topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,
  concept_a TEXT NOT NULL, concept_b TEXT NOT NULL,
  discriminating_cue TEXT NOT NULL, common_trap TEXT NOT NULL,
  legal_basis_a TEXT, legal_basis_b TEXT, example_case TEXT,
  status TEXT DEFAULT 'draft', severity TEXT DEFAULT 'medium'
);
CREATE TABLE items (
  id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  cluster_id TEXT, confusion_pair_id TEXT, item_type TEXT NOT NULL,
  stem TEXT NOT NULL, prompt_before_options TEXT,
  options TEXT /* JSON MCQOption[] */, correct_answer TEXT,
  legal_basis TEXT, rule_statement TEXT, why_correct TEXT,
  distractor_analysis TEXT /* JSON */, trap_types TEXT /* JSON */,
  corrective_rule TEXT, condition_if_distractor_correct TEXT /* JSON */,
  difficulty INTEGER DEFAULT 3, cognitive_operations TEXT /* JSON */,
  status TEXT DEFAULT 'draft', source TEXT DEFAULT 'manual',
  cloze_data TEXT, contrast_data TEXT, number_sort_data TEXT, spot_error_data TEXT,
  two_tier_data TEXT, exception_tree_data TEXT, fact_variant_data TEXT, fsrs_info TEXT,
  figure_status TEXT, created_at TEXT, updated_at TEXT
);
CREATE INDEX idx_items_topic ON items(topic_id, item_type, status);
CREATE INDEX idx_items_pair  ON items(confusion_pair_id);
CREATE INDEX idx_items_cluster ON items(cluster_id);

CREATE TABLE activity_attempts (
  id TEXT PRIMARY KEY, item_id TEXT NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  session_id TEXT, activity_type TEXT, user_response TEXT,
  generated_answer_before_options TEXT, selected_option TEXT, reasoning_response TEXT,
  confidence INTEGER CHECK(confidence BETWEEN 0 AND 3), correct INTEGER NOT NULL,
  used_hint INTEGER DEFAULT 0, hints_revealed TEXT, error_type_code TEXT,
  trap_selected_by_user TEXT, time_to_generate_ms INTEGER, time_to_answer_ms INTEGER,
  was_interleaved INTEGER DEFAULT 0, was_timed INTEGER DEFAULT 0,
  format_version INTEGER, created_at TEXT NOT NULL
);
CREATE INDEX idx_attempts_item ON activity_attempts(item_id, created_at);

CREATE TABLE review_schedules (
  id TEXT PRIMARY KEY, item_id TEXT UNIQUE NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  state TEXT DEFAULT 'new', due_date TEXT NOT NULL, interval_days INTEGER DEFAULT 0,
  ease_factor REAL DEFAULT 2.5, stability REAL DEFAULT 1.0, difficulty REAL DEFAULT 5.0,
  lapses INTEGER DEFAULT 0, consecutive_correct_sessions INTEGER DEFAULT 0,
  formats_completed TEXT /* JSON ItemType[] */, last_confidence INTEGER,
  last_error_type TEXT, priority_score REAL DEFAULT 10,
  graduated_at TEXT, suspended_reason TEXT
);
CREATE INDEX idx_sched_due ON review_schedules(due_date, state);

CREATE TABLE error_logs (
  id TEXT PRIMARY KEY, attempt_id TEXT, item_id TEXT NOT NULL, topic_id TEXT,
  cluster_id TEXT, confusion_pair_id TEXT, error_type_code TEXT,
  confidence INTEGER, user_explanation TEXT, corrective_rule TEXT, legal_basis TEXT,
  trap_type TEXT, status TEXT DEFAULT 'open', next_review_date TEXT,
  created_at TEXT, updated_at TEXT
);
CREATE INDEX idx_errors_status ON error_logs(status, error_type_code);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY, name TEXT, type TEXT, started_at TEXT, ended_at TEXT,
  item_count INTEGER DEFAULT 0, accuracy REAL, avg_confidence REAL,
  calibration_delta REAL, notes TEXT
);
CREATE TABLE saved_session_state (id TEXT PRIMARY KEY, payload TEXT NOT NULL, saved_at TEXT);

CREATE TABLE tags (id TEXT PRIMARY KEY, name TEXT UNIQUE NOT NULL, type TEXT);
CREATE TABLE item_tags (item_id TEXT REFERENCES items(id) ON DELETE CASCADE, tag_id TEXT REFERENCES tags(id) ON DELETE CASCADE, PRIMARY KEY(item_id, tag_id));
CREATE TABLE atom_tags (atom_id TEXT REFERENCES atoms(id) ON DELETE CASCADE, tag_id TEXT REFERENCES tags(id) ON DELETE CASCADE, PRIMARY KEY(atom_id, tag_id));

CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT /* JSON */);
```

---

## 5. Verified baseline and constraints

The app is a broad Vite + React + Express + TypeScript local-first application using SQLite. Existing content, activity, analytics, export, and seed surfaces are useful foundations, but prior implementation notes are historical evidence—not proof of acceptance. The current plan treats behavior and data integrity as the source of truth.

Confirmed in this work session:

- `npm run lint` passes after the boot fix.
- `tests/persistence.test.ts` passes 2/2 using a child-process probe and an isolated `OPOSILAB_DATA_DIR`; the live `data/oposilab.db` is not used.
- `server/db.ts:112-190` now performs a full seed only when both topics and items are empty; existing data follows the additive merge path.
- P2 complete: the full suite (58 tests *en esa revisión*; hoy **210** — ver §1.9) runs green in isolated temp databases with `OPOSILAB_OFFLINE=1` (no AI/Jev network); md5 of the live `data/oposilab.db` is unchanged across `npm test`. Two isolation bugs were found and fixed en route: (1) `server/db.ts` captured its DB path at import time, defeating env overrides, and (2) `server/db.ts` ran `db.init()` at module scope, seeding the default-path DB on mere import. Both are regression-guarded (P2.3) and the module now auto-initializes lazily on first access via a Proxy.
- Deferred with their fixes: replacing inline scorer/SRS test reimplementations lands with the P4 production scorers; due-filter, daily-limit, and seed-integrity assertions land with the P3/P5 fixes they verify (kept green intentionally).

Global constraints:

- Keep the existing Vite/React/Express/TypeScript stack; do not migrate to Next.js or Drizzle during this plan.
- Keep the product local-first and do not add full mock exams.
- AI and heuristic content remains draft until human validation.
- Security work is explicitly deferred by user decision; it is not an acceptance gate for this iteration.
- Every phase must finish with a focused test, `npm run lint`, and a clean diff review.

---

## 6. Active roadmap

### P1 — Preserve user data across restarts ✅ DONE

**Files:**
- `server/db.ts:112-190`
- `tests/persistence.test.ts`
- `tests/fixtures/restart-probe.ts`

**Done:**
- Remove the duplicated destructive `seedInitialData()` branches.
- Seed fully only on a genuinely empty database.
- Preserve existing topics, items, attempts, error logs, settings, sessions, and review schedules.
- Verify a second boot in an isolated temporary database.

**Verification:**
- `npx tsx --test tests/persistence.test.ts`
- `npm run lint`

### P2 — Isolate and strengthen the test harness ✅ DONE (isolation scope)

**Files:**
- `package.json:6-13`
- `tests/*.test.ts`
- `tests/helpers/isolation.ts`
- `server/db.ts` (lazy paths + lazy auto-init)
- `server/ai.ts`, `server/jev.ts` (`OPOSILAB_OFFLINE` guard)

**Done:**
- Every suite now runs against a fresh temp `OPOSILAB_DATA_DIR`; verified by md5-checksumming the live DB across a full `npm test` run.
- `server/db.ts` resolves its DB path lazily and no longer runs `db.init()` at module scope (the import-time seeding bug is guarded by test P2.3).
- AI/Jev clients honor `OPOSILAB_OFFLINE=1` and use deterministic local fallbacks; no test can spend network credits.
- Full suite green: 58 tests / 11 suites *(rev 2026-09; hoy 210/40 — ver §1.9)*.

**Verification:**
- `npm test` (live `data/oposilab.db` md5 unchanged before/after)
- `npm run lint`

**Deferred into P3/P4/P5 (with their fixes, to keep the suite green):**
- Replacing inline cloze/scorer/quadrant/streak test reimplementations with production-function calls (P4 scorers).
- Due-date filtering, daily new-item limit, and seed-integrity assertions (P3/P5).

### P3 — Enforce content validation and seed integrity

**Files:**
- `server/scheduler.ts:149-337`
- `server/db.ts` item/schedule creation and status transitions
- `src/components/ItemBank.tsx`
- `src/components/ContentStudio.tsx`
- `src/utils/learningDesignValidator.ts`
- `server/seedData.ts`
- `server/seedDataRetrieval.ts`

**Work:**
- Restrict practice queues to eligible validated/active content; exclude draft, needs-review, and retired items.
- Make validation quality-gated and preserve explicit human approval.
- Add topic, source-chunk, status, and provenance links to seed atoms/clusters/pairs.
- Repair broken seed references and remove predictable correct-option patterns.
- Keep all seed items draft until validated, with a small explicitly validated demo set only if needed.

**Acceptance:**
- A draft AI item cannot appear in due, pretest, repair, or interleaved practice.
- Topic-specific content and micro-lessons find their linked atoms, clusters, and pairs.
- Seed audits verify counts, links, status, option balance, and distractor metadata.

**Completed slices:**

- ✅ **P3-a — práctica solo con contenido elegible + reconciliación de seeds intactos:** predicado
  compartido `isPracticeEligible` aplicado en las colas SRS/intercalado (`server/scheduler.ts`) y en
  los pools de cliente (`src/utils/practicePools.ts`, `src/utils/sniperFilter.ts`); metadatos de seeds
  sin intentos se reconcilian al arrancar (`server/db.ts`). Evidencia:
  `tests/eligibility.test.ts` E1–E4, `tests/seed-reconcile.test.ts` R1–R4,
  `tests/practice-pools.test.ts` P1–P6.
- ✅ **P3-b — integridad de opciones/seeds del alcance auditado:** rebalanceo posicional determinista
  (ciclo A/B/D/C) preservando IDs estables, orden de opciones por encuentro con etiquetas posicionales,
  diagnóstico pedagógico del banco completo en el endpoint de avisos y `figure_status` verificado
  contra BOE. Evidencia: `tests/option-order.test.ts` O1–O5, `tests/seed-integrity.test.ts` F1–F7,
  `tests/validation-warnings.test.ts` V1–V4.
- ✅ **P3-c — puerta de calidad de validación y resolución de referencias de seeds:**
  puerta estricta en `POST/PUT /api/items` que responde 422 si se intenta promocionar un ítem a
  `validated` o `active` con avisos críticos (sin base legal, sin opción correcta, opciones duplicadas
  o insuficientes); bloqueo y aviso visual en `ItemBank.tsx`; reparación de referencias de seeds
  (reorientación de `cluster_ce_antecedentes` a `cluster_ce_historia_antecedentes`; definición de
  `pair_carencia_cotizacion` y `pair_beneficios_parto` en Tema 7); normalización de `topic_id`,
  `difficulty` y `status` en átomos legacy; soporte de `diff` en el mapper SQLite. Evidencia:
  `tests/validation-gate.test.ts` W1–W7, `tests/seed-integrity.test.ts` F8–F10.

**Status de P3:** ✅ COMPLETO.

### P4 — Correct the core activity loop ✅ DONE (2026-10-26)

**Files:**
- `src/scoring/evaluateItem.ts`
- `src/components/ActivityRunner.tsx`
- `src/components/ItemBank.tsx`
- `src/types.ts`
- Activity-specific tests under `tests/`

**Work:**
- Score cover-and-generate free-text answers and classify lucky recognition, recognition failure, and confident-wrong states.
- Implement per-blank cloze state, exact/synonym acceptance, and near-miss diagnostics.
- Normalize contrast-card fields and render the cue/table/mini-case consistently.
- Add answer controls for retrieval and pretest items.
- Complete spot-error correction matching, two-tier quadrants, exception-tree routing, fact-variant sequences, and number-sort variants.

**Acceptance:**
- Production scorers cover every required item type.
- Feedback distinguishes exact, near-miss, lucky, fragile, and misconception outcomes.
- Activity tests exercise the same functions used by the UI.

**Verificación (2026-11-03):** `src/scoring/evaluateItem.ts` cubre los 10 `ItemType`; la evaluación de estado cognitivo, near-miss, cuadrantes two-tier, retrieval y spot-guard está implementada (commit `353a42b`). Evidencia: `tests/non-mcq-evaluation.test.ts`, `tests/scorer-hardening.test.ts`, `tests/oposilab.test.ts` (5–7), `src/utils/retrievalMatch.ts`. `npm test` 210/210; lint limpio.

### P5 — Complete SRS, interleaving, errors, and repair ✅ DONE (2026-10-26)

**Files:**
- `server/scheduler.ts`
- `server/db.ts:506-623`
- `src/components/ErrorRepairStudio.tsx`
- `src/components/ActivityRunner.tsx`
- `tests/oposilab.test.ts` and new focused engine tests

**Work:**
- Filter future-due schedules and enforce new-item limits.
- Require real distinct successful sessions, formats, and interleaved retrieval for graduation.
- Implement maintenance state and overdue prioritization.
- Enforce interleaving toggles, topic mix, confusion-pair partners, format diversity, and the two-cluster consecutive limit.
- Auto-log low-confidence correct attempts and generated/selection mismatches.
- Route E1–E20 errors to their prescribed repair activities and block graduation while critical confident-wrong errors remain unresolved.

**Acceptance:**
- Due queues never present future items.
- Graduation is reachable through actual UI activity formats, not synthetic test inputs.
- Error status transitions and repair completion are persisted and tested.
- Verificación P5 (actualizada 2026-11-03): `npm run lint` limpio, `npm test` 210/210 en 40 suites, WP1–WP6 implementados (filtro de vencidos/tope de nuevos en `getDueQueue`, bloqueo de graduación en `confident-wrong` abierto del mismo ítem, auto-log de aciertos con baja confianza sin cambio de programación, enrutamiento de reparación E1–E9 vía `src/utils/repairRouting.ts`).

### P6 — Finish import/export, UX, and evidence ✅ DONE (import/export 2026-10-27 · UX 2026-11-03)

**Files:**
- `server/exporter.ts`
- `server.ts` import/export routes
- `src/components/ExportSettingsMethodModal.tsx`
- `src/components/ContentStudio.tsx`
- `docs/ACCEPTANCE.md`
- `README.md`
- `examples/`

**Work:**
- Add working JSON/CSV item import with validation and duplicate reporting.
- Align Anki/Quizlet/CSV field layouts with the specification.
- Complete remaining accessibility, empty-state, and error-state work without adding a mock-exam module.
- Replace unverified acceptance claims with test or manual evidence.

**Acceptance:**
- Import/export round trips preserve item IDs, links, status, and feedback metadata.
- A browser smoke flow covers import → validate → practice → feedback → restart persistence.
- `npm run lint`, `npm test`, and `npm run build` pass from a clean checkout.
- Verificación P6 (actualizada 2026-11-03): import JSON/CSV de ítems implementado en `POST /api/import/items` (`server/importItems.ts` + `makeImportItemsHandler`) con validación por ítem (`itemInput`), detección de duplicados (id o stem+tema) y reporte de errores; 4 pruebas en `tests/oposilab.test.ts` (15, 15b, 15c, 15d). Pasada UX/accesibilidad en §1.9. `npm run lint` limpio, `npm test` **210/210 en 40 suites**, `npm run build` OK.

---

## 7. Risk register

| Risk | Mitigation |
|---|---|
| Existing tests mutate the live database | Make `OPOSILAB_DATA_DIR` isolation a prerequisite for every suite. |
| Additive seed merge masks incomplete legacy data | Add explicit seed-integrity checks before accepting seed counts as complete. |
| UI practice diverges from scheduler eligibility | Centralize eligibility filtering and test every queue path. |
| Activity runners pass tests without matching runtime behavior | Test production scorers and add a browser smoke path. |
| Scope expands into a generic quiz or full mock exam | Keep the cognitive-training scope and §5 non-goals in the acceptance checklist. |

## 8. Deferred and explicit non-goals

**Deferred by user decision:** server network hardening, CORS/bind changes, authentication, and credential cleanup. These are not part of the current acceptance gate, but remain a later maintenance concern.

**Non-goals:** no full mock exams, leaderboards, cloud-account dependency, payments, mobile-native app, or black-box AI content without human validation.

**Execution order:** P1 → P2 → P3 → P4 → P5 → P6 — all complete as of 2026-11-03. Future work should keep the app runnable and the working tree reviewable after each change.

### 1.20 Content — Tema 10 (protección por jubilación) new bank from class 18-11 (2026-11-20)

New topic `topic_seguridad_social_tema_10` + 8 clusters + 5 confusion pairs in
`server/seedDataTema10Meta.ts`; bank `server/seedDataTema10.ts` with 48 validated MCQs
(`item-t10-1…48`) authored from the 2026-11-18 class transcript and `Diaposiivas tema 10ss.pdf`.
Gaps closed by cluster: hecho causante/efectos (elección ±3 meses, baja, excedencia forzosa,
desplazado, subsidio agotado, imprescriptibilidad y retroactividad), requisitos (67/65 con
38 años 6 meses, 15/2 años, sin alta), base reguladora (art. 209 y DT 40 2027), cuantía
(50 %, 0,19 %/0,18 %, caso 17 años, demora, tope 2026), anticipación no imputable (33 años,
6 meses demandante, 4 años desde la edad concreta, causas 51/52/concurso/fuerza mayor/violencia
de género, indemnización o demanda), otras anticipaciones (35 años, casos de Rosa y Julia,
coeficientes 0,25/0,50, suelo 52), parcial/flexible/activa y brecha de género.
Anchors verified in BOE consolidated text (2026-11-19/20): arts. 60, 153, 165, 205–210, 214,
215 y DT 40/41 TRLGSS (BOE-A-2015-11724), RD 453/2022 (BOE-A-2022-9850), RDL 3/2026
(BOE-A-2026-2548) y RD 1539/2003 (BOE-A-2003-23401). Deferred per §7 of the class resumen:
the deck's 7,5 % table, the 56-year floor for 45 % disability, the professor's own hypothesis,
the 2025 TJUE judgment and the 1,4-day rule — none encoded as a key.
`npm run lint` clean; `tests/tema10-bank.test.ts` 10/10.

### 1.21 Content — Tema 4 General (La Corona) new bank from class 23-11 (2026-11-25)

New topic `topic_constitucion_tema_4` + 8 source chunks + 8 clusters + 4 confusion pairs +
24 atoms + 47 validated MCQs (`item-t4g-1…47`) in a single file `server/seedDataTema4General.ts`,
authored from the 2026-11-23 class resumen and `Resumen T4g (resumen SOLO del pdf).txt`.
Gaps closed: jefatura/inviolabilidad (art. 56.1 triple function, refrendo, only-65.2 exception,
Presidente del Congreso refrendo of art. 99 dissolution); sucesión (order, Leonor/Sofía age
criterion, Asturias dignity since birth, extinct lines → Cortes, prohibited marriage, art. 57.5
ley orgánica); consorte/aforamiento; regencia/tutela (causes, order, 1/3/5, requirements,
testamentary tutor, accumulation only in parents/direct ascendants, unipersonal and political
incompatibility); juramento/funciones; tratamientos (RD 1368/1987); Casa Real (RD 434/1988:
units, five personnel classes, alta dirección, retribuciones, audit/legal/TIC, gifts).
BOE-first corrections made against the live consolidated texts (consultado 2026-11-25):
the Royal Family aforamiento is **art. 55 bis LOPJ** (LO 4/2014), not art. 58 CE (which only
bars constitutional functions for the consort); RD 1368/1987 article numbers are 1 (Majestad,
consortes), 2 (heir), 3 (Infantes and merced), 4 (hijos de Infantes), 5 (Regencia) and
disposición transitoria cuarta (Reyes honoríficos); RD 434/1988 personnel classes are art. 8,
alta dirección art. 9.1, retribuciones art. 12.2, asistencia/auditoría arts. 13.4/13.5,
gifts the disposición adicional única, and the TIC amendment is art. 13.1 as added by
RD 139/2026 (BOE-A-2026-4514). Deferred per §7: the professor's "español de nacimiento"
nacionalidad-mantenida gloss, the estirpe-based consorte definition and hot-off-the-press
succession numbering — no key encodes them. One extra item beyond the approved 46 was added
(`item-t4g-47`) so the fourth audited confusion pair (refrendo PG vs Congreso) is exercised.
`npm run lint` clean; `tests/tema4g-bank.test.ts` 11/11; `tests/seed-reconcile.test.ts` R1 646→693;
`tests/tema10-bank.test.ts` T9 and `tests/doc-freshness.test.ts` X3 extended for the new tail.

### 1.22 Content — Tema 5 General parte 1 (Poder Legislativo) new bank from class 23-11 (2026-11-25)

New topic `topic_constitucion_tema_5` (visible name "Poder Legislativo y Defensor del Pueblo")
+ 8 source chunks + 8 clusters + 5 confusion pairs + 26 atoms + 50 validated MCQs
(`item-t5g-1…50`) in `server/seedDataTema5General.ts`, authored from the 2026-11-23 class
transcript (signal 100.000 onward), its class resumen and `t5g resumen (SOLO del pdf).txt`.
Scope: only 1.1–1.14 (diapositiva 26), the point at which the professor closed the session;
the remaining blocks are deferred to a second batch with the 30-11 transcript (§1 of the
class resumen, §7.A, and `docs/CONTENT-COVERAGE.md` Tier B). Gaps closed: Cortes/mandato
(arts. 66-67, 79), Congreso (art. 68 CE + LOREG arts. 51, 44 bis, 162, 163), Senado
(art. 69 CE and the 2026 Ibiza/Formentera reform), sufragio/inelegibilidad (LOREG arts. 3-7,
art. 70 CE), pérdida/prerrogativas (art. 71 CE), funcionamiento (arts. 72-80 CE), funciones
(arts. 82, 86, 99-101, 116, 134 CE) and órganos/grupos (Reglamento Congreso art. 23.1).
BOE-first corrections made against the live consolidated texts (consultado 2026-11-25):
art. 73.2 CE requires a majority of **cualquiera** de las Cámaras (not "cada Cámara" as the
professor and the PDF said); LOREG art. 6.1.f covers Subsecretarios, Secretarios generales
and Directores generales, not Ministros or Secretarios de Estado; the 2026 reform of
art. 69.3 CE gives Ibiza and Formentera their own seats with deferred effectiveness; and
the 23-07-2026 Reglamento del Congreso reform (BOE-A-2026-16353) moves the group-parliament
thresholds to media 10 % / 3 % from the XVI legislatura. Deferred per §7: D'Hondt
(illustrative), the unsourced "2 años" remark, teacher value judgements and all matter not
yet taught. `npm run lint` clean; `tests/tema5g-bank.test.ts` 11/11; R1 693→743;
tema4g-bank T9 and doc-freshness X3 adapted to the new tail; full suite 406/406 in 53 suites.

### 1.23 Content — Tema 17 General lote 1 (procedimiento común) new bank from class 2026-11-26

New topic `topic_procedimiento_tema_17` (visible name "Fases del procedimiento administrativo
común y ejecución forzosa") + 8 source chunks + 6 clusters + 6 confusion pairs + 50 atoms
+ 50 validated MCQs (`item-t17g-1…50`) in `server/seedDataTema17General.ts`, authored from the
integrated resumen `tema 17g resumen integrado (pdf + clase).md` (44-slide PDF + class
transcript covering diapositivas 1-22, arts. 54-78), verified against the consolidated
Ley 39/2015 (BOE-A-2015-10565, consultado 2026-11-26). Scope: arts. 54-83 with class
backing for 54-78; the PDF-only garantías block (arts. 79-83) is marked as such, and
arts. 84-104 (terminación y ejecución forzosa) are deferred to a second batch with the
next transcript (`docs/CONTENT-COVERAGE.md` Tier B). Source gaps closed from the BOE:
art. 56.4 (material limit on provisional measures), art. 64.3 (pliego de cargos, also
explained in class and asked in the academy Test 1), art. 75 (actos de instrucción;
out of scope for this batch) and the truncated art. 96.6 list (arts. 84-104, deferred).
Teacher slips from §8 of the resumen are explicitly NOT encoded as keys: art. 66 for
prescripción (es 67), art. 60 for declaración/comunicación (es 69), art. 77 for
alegaciones (es 76), "máximo 15 días" for prueba (es 10-30), the "Ley de la
Administración Electrónica" misnomer and the "18/2022" caption noise; the notaries/
registrars aside and the "Dirección General" authority claim stay unverified. LPAC
deadlines count as **hábiles** by default (art. 30.2), so the Tema 5 "días naturales"
class rule is not imported. `npm run lint` clean; `tests/tema17g-bank.test.ts` 12/12;
R1 743→793; doc-freshness X3 and tema5g-bank T9 adapted to the new tail; full suite 418/418 in 54 suites.

### 1.24 Content/UX — grouped topic selectors (2026-11-27)

Five topic selectors (`StudySetup`, `ItemBank`, `ErrorRepairStudio`, `InterleavedBlockModal` and
`ContentStudio`) now use the reusable `src/components/TopicBlockSelect.tsx`; each caller keeps
its value/`onChange` contract, switching blocks preserves the selected tema, and Content Studio
keeps the `__new__` option. `src/utils/topicBlocks.ts` classifies by stable topic ID
(`topic_seguridad_social_` → Específico, everything else → General) and splits the 14 seeded
topics 7/7; `src/utils/topicBadge.ts` shares that classifier. New guards:
`tests/topic-blocks.test.ts` (classification, split, badge agreement, initial block) and
`tests/topic-block-selectors.test.ts` (five wired selectors + shared classifier). The Interleaved
modal label is paired with `interleaved-topic-scope`. UI code landed in commit `d1c0d2d`
(`feat(ui): group all topic selectors by General and Específico`); this section syncs the live
records with the measured baseline.

**Verificación:** `npm run lint` limpio; `npm test` **430/430 en 57 suites** (41 ficheros
`tests/*.test.ts`, 0 fallos, ~11 s); `npm run build` OK (aviso no bloqueante de chunk >500 kB);
focales `npx tsx --test tests/doc-freshness.test.ts tests/topic-blocks.test.ts
tests/topic-block-selectors.test.ts` 11/11 en 2 suites, 0 fallos. `tests/doc-freshness.test.ts`
X1–X5 verdes con 430/57/41.

### 1.25 Content — Tema 17 General lote 2 (test comentado, clase 2) (2026-12-02)

Continuation of Tema 17 General (`topic_procedimiento_tema_17`) from the interrupted Command Code
session `e120f70a`. Added 12 MCQs (`item-t17g-51…62`) covering the Test 1 correction session
(`transcript T17g lesson 2.txt`, 25-11-2026; arts. 54-73 and advance of art. 85), and enriched
explanations/prompts for lote 1 items where the class correction added rigor (arts. 54, 56, 58, 64,
69, 71, 73). The batch keeps the same topic/clusters/pairs; no teacher slips from §8 are encoded.
Scope remains partial: arts. 84-104 (terminación y ejecución forzosa) stay deferred to the next
transcript (`docs/CONTENT-COVERAGE.md` Tier B).

**Files:** `server/seedDataTema17General.ts` (62 items, header/source updated to lotes 1 y 2 + test
resumen), `tests/tema17g-bank.test.ts` (T1/T2 50→62, T11 extended with lote 2 anchors: 56.5,
73.1 distinto, 85.3 ≥20 %, 67.1+34 LRJSP), `tests/seed-reconcile.test.ts` R1 793→805.

**Bookkeeping:** README, docs/ACCEPTANCE.md, docs/CONTENT-COVERAGE.md, CODEBASE.md,
implementation_plan.md §1/§1.13, .opencode/agent/oposilab-pm.md counts updated 793→805 eligible
(799 seeded); matrix row Tema 17 General 50→62.

**Verificación:** `npm run lint` limpio; `npm test` **430/430 en 57 suites** (41 ficheros, 0 fallos,
~11 s); `npm run build` OK (aviso no bloqueante de chunk >500 kB). Focales verdes:
`tests/tema17g-bank.test.ts`, `tests/seed-reconcile.test.ts`, `tests/doc-freshness.test.ts`.

### 1.26 Content — Tema 10 lesson-2 gap audit (2026-12-03)

Audited `Documents/OPOSICIONES/ESPECIFICO/T10/resumen lesson 2 transcript + materials.txt`
(clase 02-12-2026, transcript + materiales) against the 50-item bank built from lesson 1
(§1.20). Added 12 validated MCQs `item-t10-51…62` closing: triada arts. 235/236/237 (112 días
sí computan para la carencia, 270 días no; ventana de 9 meses antes del nacimiento a 6 años
después; excedencia hasta 3 años), D.T. 41.ª (lagunas 49–60 al 100 %, 61–84 al 80 %), arts.
209.2/.3 (exclusión de subidas salariales, salvo antigüedad y ascensos reglamentarios),
art. 3.2.d RD 453/2022 (extinción de convenios especiales — única letra ausente del art. 3.2),
art. 210.1 (tope del 100 % a los 37 años), art. 210.2 (exclusiones de la demora y elección
supletoria), art. 208.1.c (pensión superior a la mínima teórica a los 65 años), jubilación
flexible (revisión de BR, porcentaje y coeficientes al cesar), jubilación activa (aplicación
65 % + 5 pp × 2 = 75 %), art. 213 (compatibilidad al 100 %) y art. 60 (traspaso de la brecha,
efectos desde el séptimo mes si la resolución es tardía). Reutilizados los 8 clústeres y 5 pares
existentes, sin meta nuevos. `DT cuadragésima primera TRLGSS` marcado como internal-source en el
resumen del lote; el resto son anclas ya verificadas en el banco.

**Deferred:** tramo 2026 de la D.T. 40.ª (ya cubierto como distractor en `item-t10-17`/18),
«último día del mes natural» del art. 46.4.c RD 84/1996 (candidato de swap), cómputo recíproco,
régimen de mutualistas de la D.T. 4.ª, art. 206/RD 402/2025, suspensión de la diapositiva 43 y
 contradicciones/erratas de la clase 02-12 (STJUE 2025, 1,4 días, «superior» vs «inferior»,
«podrán» del art. 215.2.c, horquilla CEF 33–80 %). Ver `docs/CONTENT-COVERAGE.md` §Tier B.

**Bookkeeping:** `server/seedDataTema10.ts` (50→62, cabeceras y comentario de reparto
actualizados), `tests/tema10-bank.test.ts` (T1/T2 50→62), `tests/seed-reconcile.test.ts` R1
805→817, README, docs/ACCEPTANCE.md, docs/CONTENT-COVERAGE.md (fila 50→62 + cierre Tier B),
CODEBASE.md, plan §1/§1.13 y `.opencode/agent/oposilab-pm.md`. Diario
`docs/sessions/2026-12-03-tema10-lesson2.md`.

**Verificación:** `npm run lint` limpio (tsc --noEmit); `tests/tema10-bank.test.ts` 10/10 a la
primera pasada (sin fugas `detectAnswerInStem`, ratio de longitud y rachas dentro de límites);
`tests/seed-reconcile.test.ts` 19/19 (R1 817/817); `tests/doc-freshness.test.ts` X1/X3 verdes;
`npm test` **435/435 en 58 suites**; `npm run build` OK (aviso no bloqueante de chunk >500 kB).
Las puertas W5 (promotion gate) y V4 (validation warnings) confirman cero errores críticos en
todo el banco sembrado, incluidos los 12 ítems nuevos.

### 1.27 Engineering — audit remediation batch committed (2026-12-03)

Reviewed and committed the accumulated remediation WIP left by the previous session after the
multi-disciplinary audit of 2026-12-03 (37 files, all P0 diffs inspected hunk by hunk):
`127.0.0.1` bind + localhost-only CORS; SRS `MAX_INTERVAL_DAYS = 90` with the
`interval × 2.2 × stability` double-compounding removed in `db.ts` and `schedulerShadow.ts`;
E8 `open → repairing → repaired` advancement; single-format graduation fallback (unblocks
`require_two_formats_for_graduation` deadlock, new tests G5/G6); per-entity SQLite transactions
on hot paths instead of full `persistAll`; normalized `calibrationDelta` + real cluster labels;
`ContentStudio` edit preservation; keyboard/session guards in `ActivityRunner` (no Mode A→B
double-ask, `attemptLogs` serialization, navbar-wipe fix); lazy Firebase (ADR-5) and lazy
`SupuestoPracticoRunner`; Tema 15/16 clusters/pairs + Tema 7 `topic_id` backfill; `topicStats`
aligned with `ReviewSchedule`; validator ratio 1.65→1.25; new **Supuesto Práctico** mode
(`src/data/supuestosPracticos.ts`, `SupuestoPracticoRunner`, `tests/supuestos-and-audit-fixes`);
`.gitignore` agent-scratch exclusions; `doc-freshness` reduced to X1/X3; stale 430/57/41 prose
baselines synced to **435/58/42** (README, CODEBASE, ACCEPTANCE c22/Playwright, §1.13, guardian/PM
briefs). Diary: `docs/sessions/2026-12-03-audit-remediation-batch.md`.

**Open (not in this batch):** N1/FIND-001 `restoreData` validation + HTTP test; N2/FIND-002
`repairRouting` E10–E20; live `data/oposilab.db` synthetic-row cleanup (needs user approval);
audit Phase 3 (WCAG AA, light mode, optgroup, landing).

**Verificación:** `npm run lint` limpio; `npm test` **435/435 en 58 suites**; `npm run build` OK.

### 1.28 Engineering — N1/FIND-001 restoreData hardening (2026-12-03)

Closed the backup-restore trust gap (LO5; protects attempt history used by LO1–LO4). `restoreData()`
now calls `saveSync(true)` so a SQLite failure propagates; on failure it restores the previous
in-memory snapshot (`persistAll` is transactional, so disk stays unchanged). Typed
`BackupValidationError` (HTTP 400, invalid backup) vs any other failure (HTTP 500, generic Spanish
message, never `{success:true}`). New `tests/backup-restore.test.ts`: spawned-server HTTP tests
(valid restore 200 with SQLite row counts proving persistence; injected init failure → 500 without
success; invalid backup → 400) plus a direct unit test dropping the `items` table on an isolated DB
to exercise `saveSync(true)` itself and assert in-memory rollback. Diary:
`docs/sessions/2026-12-03-n1-backup-restore.md`. Live baselines synced 435/58/42 → **439/59/43**
(historical §1.24/§1.26/§1.27 records intentionally left at their recorded values).

**Verificación:** `npm run lint` limpio; `npx tsx --test tests/backup-restore.test.ts` 4/4;
`npm test` **439/439 en 59 suites**; `npm run build` OK (aviso no bloqueante de chunk >500 kB).

### 1.29 Engineering — N2/FIND-002 repair routing E10–E20 (2026-12-03)

Closed the error-repair gap (LO3/LO4). `routeForError` used `String.includes`, so `E1` swallowed
`E10`–`E19` and `E2` swallowed `E20`; matcher now uses exact equality/exact array membership with
the E1 fallback only for genuinely unknown codes. Added explicit E10–E20 routes from `docs/SPEC.md`
§9 repair actions (format hints restricted to existing supported item formats; SPEC's pacing
sprint → `retrieval_prompt`, detector drills → `spot_error`, generate-before-options →
`cover_and_generate_mcq`). Realigned the pre-existing E2/E4/E9 rationales with the canonical
taxonomy in `src/types.ts`/SPEC (E2 timed retrieval, E4 exception tree, E9 answer-review discipline);
`isBlockedFromGraduation` unchanged. New `tests/repair-routing.test.ts` covers exact E1–E20 routing,
the substring regression, array-valued codes, unknown-code fallback and the graduation block.
Diary: `docs/sessions/2026-12-03-n2-repair-routing.md`. Live baselines synced 439/59/43 →
**440/59/44** (suite count unchanged: the new test file has one top-level `test()` and no `describe`).

**Verificación:** `npm run lint` limpio; `npx tsx --test tests/repair-routing.test.ts` 1/1;
`npm test` **440/440 en 59 suites**; `npm run build` OK (aviso no bloqueante de chunk >500 kB).

### 1.30 Content — Tema 17 General lote 3 (terminación y ejecución forzosa, arts. 84-104) (2026-12-03)

Third batch of Tema 17 General (`topic_procedimiento_tema_17`), authored only from
`tema 17g resumen integrado (pdf + clase + test).md` + `tema 17g fichas MCQ (para banco).md`
(fichas C055-C081) + `Diapositivas tema 17 g ss.pdf`, verified against the consolidated
Ley 39/2015 (BOE-A-2015-10565). There is **no class transcript for arts. 79-104** (the
recording ends at slide 22/44, art. 78), so no professor attribution is invented for this
batch. Added 16 validated MCQs `item-t17g-63…78`, one per approved gap: 85.2 pago voluntario
(salvo reposición/indemnización), 87 actuaciones complementarias (acuerdo motivado, ≤15 días,
7 días de alegaciones, suspensión), 88.3 congruencia y prohibición de agravar, 90.1
inalterabilidad de hechos + 15 días por mayor gravedad, 90.2-3 ejecutividad sin recurso
ordinario + suspensión cautelar, 90.4 daños a las AAPP (procedimiento complementario
ejecutivo que agota la vía administrativa), 91 responsabilidad patrimonial (6 meses, silencio
negativo), 95 caducidad (paralización imputable, 3 meses, no interrumpe prescripción), 96.1-3
simplificada (oposición expresa → ordinaria; desestimación en 5 días sin recurso; silencio =
desestimación), 96.4-5 especialidades (patrimonial: quien tramita; sancionador leve: quien
inicia, sin oposición), 96.6 a-h trámites (alegaciones 5 días, audiencia solo si desfavorable,
resolución 30 días), 96.6.g dictamen (suspensión automática, 15 días, contrario al fondo →
ordinaria convalidando lo actuado), 98 ejecutoriedad (excepción incluye el potestativo de
reposición), 100 proporcionalidad + medio menos restrictivo + domicilio con consentimiento o
autorización judicial, 103 multa coercitiva (solo con ley, reiterable, compatible con
sanciones) y 104 compulsión (no hacer/soportar con ley expresa; hacer no cumplida →
resarcimiento). Reused the 6 existing clusters and 6 existing pairs (arts. 89-90 → `oficio`;
terminación/ejecución → `garantias`; art. 87 → `alegaciones_vs_audiencia`); no new
clusters/pairs. All source keys written as `A`; `rebalanceCanonicalMcqOptions` assigns the
canonical positions (whole-bank key balance 20/19/20/19).

**Anchors:** arts. 96.6/96.6.g/96.7 are document-verified in the resumen (§7.A/§7.B). The rest
(arts. 85.2, 87, 88.3, 90.x, 91, 95, 96.1-5, 98, 100, 103, 104) are PDF+BOE without individual
§7.B verification and are treated as **internal-source** (not independently BOE-verified in this
batch). No teacher slip from §8 is encoded as a key.

**Deferred (~18 facts):** arts. 84 (formas de terminación), 86 (terminación convencional), 89
(archivo sin propuesta y propuesta de resolución), 92 (competencia para resolver en
responsabilidad patrimonial), 93-94 (desistimiento y renuncia), 97 (título), 99 (ejecución
forzosa y apercibimiento), 101 (apremio), 102 (ejecución subsidiaria) y matices no
seleccionados de 88/90/96. Ver `docs/CONTENT-COVERAGE.md` §Tier B.

**Files:** `server/seedDataTema17General.ts` (62→78, cabecera y descripción del topic
actualizadas a lotes 1-3), `tests/tema17g-bank.test.ts` (T1/T2 62→78; T9/T10/T12 intactos),
`tests/seed-reconcile.test.ts` R1 817→833, README, docs/ACCEPTANCE.md (criterio 21),
docs/CONTENT-COVERAGE.md (fila 62→78 + cierre Tier B). Diario
`docs/sessions/2026-12-03-t17g-art84-104.md`.

**Verificación:** `npm run lint` limpio; `npx tsx --test tests/tema17g-bank.test.ts` 12/12;
`npx tsx --test tests/seed-reconcile.test.ts` 19/19 (R1 833/833);
`npx tsx --test tests/doc-freshness.test.ts` X1/X3 verdes; `npm test` **440/440 en 59 suites**;
`npm run build` OK (aviso no bloqueante de chunk >500 kB).


### 1.31 Content — Tema 17 General lote 4 (Test II comentado, clase 9-12) (2026-12-11)

Fourth batch of Tema 17 General (`topic_procedimiento_tema_17`), authored from the super-final
integrated resumen in the tema folder (`tema 17g resumen integrado (pdf + clase + test).md` §11,
merged from the 9-12 transcript + Test II PDF key 20/20 + five reconciled class summaries) and its
§11.H map to `tema 17g fichas MCQ (para banco).md`, under the owner-approved gap list (12 items:
9 true gaps + 3 enriched focused applications). Added 12 validated MCQs `item-t17g-79…90`:
80.4 informe de otra Administración sobre competencias («se podrán proseguir»), 80 informe fuera
de plazo (podrá no tenerse en cuenta), 81.3 informe del CGPJ (siempre, suspende), 84 formas de
terminación, 87 qué plazo suspende (realización sí, alegaciones no), 92 competencia en
responsabilidad patrimonial, 94.4 terceros personados (10 días), 94.5 interés general, 96.6
cómputo (30 días desde el día siguiente, salvo que reste menos), 96.7 conversión obligatoria por
trámite no previsto, 99 ejecución forzosa (previo apercibimiento) y 102 ejecución subsidiaria.
All in the existing `cluster_t17g_garantias`; no new clusters/pairs (existing pairs already
exercised; no fitting pair for the new facts). Source keys written as `A` per bank convention;
`rebalanceCanonicalMcqOptions` assigns canonical display positions (Tema 17 display balance
22/22/23/23 over 90, no adjacent repeats in the cycle).

**Anchors:** arts. 80 (fuera de plazo), 87 and 96.6 reuse anchors already in the bank. New
anchors 80.4, 81.3, 84, 92, 94.4, 94.5, 96.7, 99 and 102 are document-verified in the integrated
resumen §3 (BOE-A-2015-10565, 26-11-2026) and treated as **internal-source** (not independently
re-verified in this batch; no fresh BOE fetch). No teacher slip from §8 is encoded as a key
(arts. 127/19, 93→94.5, silencio art. 94, caducidad-que-interrumpe all kept out).

**Deferred:** paired ejecutividad single-item (facts already in items 67/68/75), ausencia-de-plazo
de conformidad item (brittle negative), art. 86 terminación convencional general / sancionador
ordinario convencional (⚠️ arts. 85-86 ambiguity in class), arts. 97/101 standalone, art. 89,
remaining Test II conversion (§11.G), art. 22.2 third cause and art. 24 silence list (unverified),
and the whole jubilación flexible block (Tema 10 específico, pending BOE/slides).

**Files:** `server/seedDataTema17General.ts` (78→90, lote 4 appended), `tests/tema17g-bank.test.ts`
(T1/T2 78→90), `tests/seed-reconcile.test.ts` R1 833→845, README, docs/ACCEPTANCE.md (criterio 21),
docs/CONTENT-COVERAGE.md (fila 78→90 + Tier B), §1 table/baseline here. Outside the repo, in the
tema folder: integrated resumen §11.G/H status and `tema 17g fichas MCQ (para banco).md`
header/notes updated to the Test II layer. Diario `docs/sessions/2026-12-11-t17g-lote4.md`.

**Verificación:** `npm run lint` limpio; `npx tsx --test tests/tema17g-bank.test.ts` 12/12;
`npx tsx --test tests/seed-reconcile.test.ts` 19/19 (R1 845/845);
`tests/doc-freshness.test.ts` X1/X3 verdes; `npm test` **440/440 en 59 suites**;
`npm run build` OK (aviso no bloqueante de chunk >500 kB).

### 1.32 Content — Tema 17 General lote 4, variantes enriquecidas del Test II (2026-12-11)

Verification pass over lote 4 (§1.31) plus owner-approved enrichment: the Test II PDF's 20 core
rules are already covered by lotes 1-4, so its questions were **not** copied verbatim (that would
duplicate items 36/47/50/64/67-73/75-78). Instead, 4 enriched variants on angles never keyed
standalone were added as `item-t17g-91…94`: 91 art. 90.2 ejecutividad sancionadora aplicada por
fechas (notificación 5 de junio → ejecutiva el 6 de julio), 92 art. 96.1 regreso discrecional a la
ordinaria (solo el órgano de tramitación, en cualquier momento anterior a la resolución),
93 art. 96.5 ámbito negativo (nunca en graves ni muy graves) y 94 art. 104.2 vía administrativa
de liquidación en compulsión (frente al apremio de la subsidiaria). All in
`cluster_t17g_garantias`; anchors 90.2/96.1/96.5 already in the bank, 104.2 new apartado on an
existing article (internal-source, §3 BOE 26-11-2026 as in §1.31). Canonical display balance now
23/23/24/24 over 94.

**Deferred (unchanged):** paired ejecutividad single-item and ausencia-de-plazo conformidad item
(duplicate/brittle), verbatim Test II duplicates, plus §1.31 deferrals.

**Files:** `server/seedDataTema17General.ts` (90→94), `tests/tema17g-bank.test.ts` (T1/T2 90→94),
`tests/seed-reconcile.test.ts` R1 845→849, README, docs/ACCEPTANCE.md (criterio 21),
docs/CONTENT-COVERAGE.md (fila 90→94 + Tier B), §1 table/baseline here, adenda in
`docs/sessions/2026-12-11-t17g-lote4.md`. Outside the repo: integrated resumen §11.G/H status and
fichas note updated (items 79-94).

**Verificación:** `npm run lint` limpio; `npx tsx --test tests/tema17g-bank.test.ts` 12/12;
`npx tsx --test tests/seed-reconcile.test.ts` 19/19 (R1 849/849);
`tests/doc-freshness.test.ts` X1/X3 verdes; `npm test` **440/440 en 59 suites**;
`npm run build` OK (aviso no bloqueante de chunk >500 kB).

### 1.33 Content — Tema 18 General lote 1, nuevo banco (clase 10-12) (2026-12-15)

New topic `topic_procedimiento_tema_18` + bank `server/seedDataTema18General.ts` with
**24 validated MCQs (`item-t18g-1…24`)** authored from the 2026-12-10 class (31-slide PDF +
transcript in `GENERAL/Tema 18 general/`, resumen `resumen clase 10-12-2026 T18G.txt` §§1-8) +
BOE-verified anchors (Ley 39/2015 BOE-A-2015-10565, contrasted 2026-12-15: arts. 21.3, 24.1,
106, 107, 111, 114, 116.a, 122). Scope is the class actually taught — recursos (arts. 112-126:
fin de vía 114.1 vs 114.2, alzada/reposición con doble silencio, revisión extraordinaria,
arts. 115-119) y revisión de oficio (arts. 106-111: nulidad, lesividad con doble plazo,
rectificación/revocación, competencia 111) — deduplicated against Tema 16 (112.1/114/122
already covered) and Tema 3 específico (basic recurso deadlines). Clusters
`cluster_t18g_*` (5), pairs `pair_t18g_*` (5), atoms `atom-t18g-*` (12) and chunks wired into
`seedData.ts`; the batch is appended **last** in `seedItems` (canonical cycle gives 6/6/6/6
over 24, no run >2), and `tema17g-bank` T9 now asserts its batch is followed only by this one.
**Deferred:** the contencioso-administrativo block (LJCA slides 18-31) was **not taught** on
10-12 — it opens the next class with the Tema 18 test and Tema 19 (§7.2 of the resumen);
art. 116.a (professor's stated doubt vs. BOE literal, §7.3); arts. 108/110 minor rules;
sectorial 112.2 examples; TGSS error-rectification Tier B item (SSA finca). The
`subtitles/10-12-2026 pt2 T18G/` file is mislabelled (it holds the 9-12 class) — flagged in
§7.1, untouched. Totals: R1 849→**873**; `npm run lint` clean; `npm test` **452/452 in 60
suites** (new `tests/tema18g-bank.test.ts` T1-T12); `npm run build` OK.

> **Actualizado:** `server/seedDataTema18General.ts` (nuevo, 24 ítems);
> `server/seedData.ts` (import + topic/chunks/clusters/pairs/atoms + spread final);
> `tests/tema18g-bank.test.ts` (nuevo, T1–T12); `tests/tema17g-bank.test.ts` (T9 adaptado al
> lote sucesor); `tests/seed-reconcile.test.ts` R1 (849→873);
> `tests/doc-freshness.test.ts` X3 (+t18g); `implementation_plan.md` §1/§1.13/§1.33;
> `README.md`, `docs/ACCEPTANCE.md` (873, 452/60), `docs/CONTENT-COVERAGE.md` (fila Tema 18 +
> Tier B LJCA/116.a), `AGENTS.md`, `.opencode/agent/oposilab-guardian.md`,
> `.opencode/agent/oposilab-pm.md`, `CODEBASE.md`; `docs/sessions/2026-12-15-tema18g-lote1.md`.
> Fuera del repo: resumen de la clase 10-12 en `GENERAL/Tema 18 general/` (+ copia en
> `subtitles/10-12-2026 pt2 T18G/`).

### 1.34 Content — Tema 5 General parte 2 (clase 30-11) (2026-12-15)

Parte 2 del banco `topic_constitucion_tema_5`: **65 ítems nuevos
(`item-t5g-51…115`)** en `server/seedDataTema5General.ts` (50→115), authored from the
2026-11-30 class transcript + new resumen `GENERAL/Tema 5 general/resumen clase
30-11-2026 T5G parte 2.txt` (§§1-8, §7 avisos de rigor), verified against the
consolidated CE (BOE-A-1978-31229, re-consultado 2026-12-15: arts. 81-96, 122,
135, 136, 150). Scope: rest of 1.13 not already in Tema 4G/3G (art. 135 CE
135.1-135.4 and transferencias 150.2), 1.15 Comisiones Permanentes del Senado,
1.16 Tribunal de Cuentas (art. 136), Block 2 (arts. 81-92: iniciativa/proyecto/
proposición/ILP, veto/enmiendas with 2-month / 20-day / 30-day traps, LO vs
ordinaria, decreto‑ley, delegación arts. 82-83, referéndum), Block 3 (arts. 93-96)
and Block 4 (Defensor del Pueblo, LO 3/1981 **internal-source**: elección 3/5 and
second round, Adjuntos proposed by the titular, cese/vacante, prerrogativas,
incompatibilidades, queja and instrucción, resoluciones no vinculantes e informes).
New: 3 clusters (`comisiones_tcuentas`, `elaboracion_leyes`, `tratados`,
`defensor` — 4 in total with the existing 8 = 12), 8 pairs (13 exercised in total),
atoms 27-40 and chunks 9-15. **Teacher slips NOT encoded:** Tribunal de Cuentas
«art. 126» (es 136), delegation product «Real Decreto‑ley» (es decreto
legislativo), «notoria diligencia» (es negligencia), dotación en Presupuestos
Generales del Estado (es Cortes), respuesta «superior a un mes» (es máximo un
mes); test 5.1 P7 errata acknowledged in class. **Deferred:** CGPJ completo to
Tema 6 (slide «20 vocales elegidos por las Cortes» vs art. 122.3 CE, item-T3G
already covers TC-8), Tribunal de Cuentas annual report (136.2, rule only),
135.3 payment priority and 135.5 development, 82.6 extra control and art. 84
opposition, treaty denunciation 96.2, and minor LO 3/1981 detail listed in the
bank header; the private-entity-with-public-funds edge (student query) stays
uncoded pending BOE closure. Coverage row Tema 5 General 50→115; Tier B item
«Tema 5 General parte 2» closed. Totals: R1 873→**938**; `tests/tema5g-bank.test.ts`
T1/T2/T10/T11 updated (115, 12 clusters, 13 pairs, new rigor anchors 135.4/136/
83/96.1/rechazo/cese). Verification in the session diary
`docs/sessions/2026-12-15-tema5g-parte2.md` (lint + targeted + full suite).

> **Actualizado:** `server/seedDataTema5General.ts` (65 ítems + chunks 9-15,
> 4 clústeres, 8 pares, átomos 27-40, cabecera y descripción);
> `tests/tema5g-bank.test.ts` (T1/T2 50→115, T10 8/5→12/13, T11 anclas parte 2);
> `tests/seed-reconcile.test.ts` R1 (873→938); `README.md`, `docs/ACCEPTANCE.md`
> (938, Tema 5 partes 1-2 (115)), `docs/CONTENT-COVERAGE.md` (fila Tema 5 +
> Tier B cerrado), `implementation_plan.md` §1/§1.13/§1.34;
> `docs/sessions/2026-12-15-tema5g-parte2.md`. Fuera del repo: resumen de la
> clase 30-11 en `GENERAL/Tema 5 general/`.

### 1.35 Content — Tema 2 General, banco nuevo solo-del-PDF (2026-12-15)

Nuevo banco `topic_constitucion_tema_2`: **28 ítems (`item-t2g-1…28`)** en
`server/seedDataTema2General.ts`, authored solo-del-PDF from `TEMA 2.pdf`
(18 pp.) + `TEST 2.1.pdf` vía `GENERAL/Tema 2 general/resumen T2G (SOLO del
pdf).txt` (§§1-8 + §9, §7 avisos de rigor), verified against the consolidated
CE (BOE-A-1978-31229, arts. 10-55) and the art. 49 reform (BOE-A-2024-3099).
Scope: Título I structure (Cap. II: art. 14 + Sección 1ª 15-29 + Sección 2ª
30-38), arts. 10-14, Sección 1ª nuclear (15, 17 detención 72 h, 18 domicilio/
flagrante delito, 20 expresión sin censura previa, 21 reunión/comunicación
previa, 22 asociación, 24 tutela vs. 25 legalidad penal/penados —TEST 2.1
P2-P5—, 27 educación, 28.1 sindicación y 28.2 huelga como ítems separados
—P6 reescrito sin «todas correctas»—), Sección 2ª nuclear (30 objeción y
prestación sustitutoria, 31 tributos nunca confiscatorios, 33 expropiación
indemnizada solo en contenido, 37 negociación colectiva), principios rectores
del test (41 Seguridad Social, 49 discapacidad **en redacción vigente de
2024** —la del deck/Test P8 está derogada y queda solo como distractor de
trampa léxica—, 50 pensiones periódicas) y garantías/suspensión (53.1
contenido esencial, 53.2 preferencia/sumariedad/amparo, 53.3 alegabilidad
condicionada, 55.1 excepción del 17.3 solo en excepción, 55.2 intervención
judicial necesaria + control parlamentario adecuado **sin codificar el
«+48 horas» del deck**, que no es tenor del art. 55.2 CE). New: 6 chunks,
5 clusters (`estructura_base`, `fundamentales`, `ciudadanos`, `principios`,
`garantias`), 5 pairs and 12 atoms; batch appended last in `seedData.ts`.
**Rigour:** ningún stem negativo en el lote (P4 negativa reescrita en
positivo 24-vs-25); deduplicado Tema 1 (reforma/cronología y procedimiento
del art. 33), Tema 3G (amparo procesal LOTC) y Tema 5G pt2 (Defensor,
art. 54). **Guard adjustment:** `seed-reconcile` R17 queda acotado a su
ámbito TRLGSS (`Art. 53.3` sin sufijo `CE`) para no confundir el art. 53.3 CE
con la regla de imprescriptibilidad. **Deferred:** arts. 16, 19, 23 como
contenido, 26, 29, 32, 34, 35, 36, 38, 39, 40, 42-48, 51 y 52, listados en la
cabecera del banco. Coverage: nueva fila «Tema 2 General» (28) en la matriz
+ Tier B cerrado. Totals: R1 938→**966** (16 topics); `tests/tema2g-bank.test.ts`
nuevo (T1-T12); T9 de T17G/T18G ajustados a la nueva cola (T2G último).
Verification in `docs/sessions/2026-12-15-tema2g-bank.md` (lint limpio,
focales, `npm test` 464/464 en 61 suites, build).

> **Actualizado:** `server/seedDataTema2General.ts` (nuevo: topic, 6 chunks,
> 5 clústeres, 5 pares, 12 átomos, 28 ítems); `server/seedData.ts` (registro
> completo, ítems al final); `tests/tema2g-bank.test.ts` (nuevo, T1-T12);
> `tests/doc-freshness.test.ts` (X3 suma T2G); `tests/seed-reconcile.test.ts`
> R1 (938→966) y R17 acotado; `tests/tema17g-bank.test.ts` y
> `tests/tema18g-bank.test.ts` T9 (cola T2G); `README.md` (966);
> `docs/ACCEPTANCE.md` (966, 464/61, 46 ficheros, refs T2G);
> `docs/CONTENT-COVERAGE.md` (fila Tema 2 General + Tier B cerrado);
> `implementation_plan.md` §1/§1.13/§1.35;
> `docs/sessions/2026-12-15-tema2g-bank.md`.

### 1.36 Content — Tema 4 específico parte 2 (clase 14-12 + TEST 4) (2026-12-17)

Continuación del banco de Tema 4 desde la clase del 14-12-2026 (grupos 473/475): primero se
completó el tema con el resumen parte 2 (§§1-8, fuera del repo en
`ESPECIFICO/T4 E/Resumen Tema 4 especialidad — cotización (clase 14-12, parte 2).txt`, desde
la transcripción `14-12 t4 especifico transcript lesson .txt` + `TEST 4.pdf` resuelto en
clase, con §7 de contrastes BOE), y después se auditaron sus huecos contra el banco de 48.
Añadidos **47 MCQs validados (`item-t4-49…95`)** a `server/seedDataTema4.ts` (clusters
existentes, sin clusters nuevos; `cluster_cotizacion_supuestos` y
`cluster_otras_deudas_competencias` pasan de 0 a 14 y 6 ítems): derivación de
responsabilidad (deuda en 4 conceptos con recargos del art. 10 RGRSS; solidaria bolsa única;
subsidiaria con insolvencia previa y sólo principal; mortis causa expresa/tácita y beneficio de
inventario; exclusión de sanciones/recargos del art. 12.4 RGRSS), autoliquidación, nacimiento
y subsistencia de la obligación (arts. 22/144 TRLGSS), pluriempleo con distribución proporcional
del tope, tiempo parcial (complementarias≠extraordinarias), contratos formativos (cuota única
y exceso), prácticas no laborales (exclusiones, 95 %, GC7 frente a GC8×días con equivalencia
1,61 y PR trimestral), corta duración (fórmula ×3 y exclusiones), salarios de tramitación,
trabajo concentrado, jubilación arts. 152/153/153 ter, coeficientes reductores (sin adicional:
tipo más alto; 10,60 % sólo para los colectivos listados en la OC 2026 art. 32.2), ministros,
futbolistas, representantes (GC5), deportistas (GC3), artistas (regularización con opción por
silencio e inactividad voluntaria GC7/11,50 %+MEI), taurinos (provisional→definitiva) y alta sin
percibo; liquidación de otras deudas (capital coste determinado por la TGSS —RGC art. 78,
frente al «INSS lo calcula» oral—, recargo de prestaciones 30-50 % fijado por el INSS, sanciones
ITSS→TGSS, servicios comunes, reaseguro obligatorio, ayudas Ministerio/CCAA y
contraprestaciones no administrativas sin apremio TGSS); y variantes del TEST 4/supuesto
práctico (vehículo entrega, tope máximo LPGE como regla general del art. 148.1 con caveat
2026, plus de transporte, estancia en municipio de domicilio, estudio vinculado/no vinculado,
mejora no-IT, parking/peaje sin justificar y horas extraordinarias de fuerza mayor al 14 %).
TEST 4 Q1/Q2/Q3/Q6/Q10 deduplicadas contra los ítems 2-3/6/14/13/28 (sin ítems nuevos).
Anclas contrastadas el 2026-12-17 en textos consolidados del BOE (TRLGSS; RGRSS RD 1415/2004;
RGC RD 2064/1995; Orden PJC/297/2026). Deferred: cifras de la orden de cotización 2027
(profesor: enero/febrero; el Tier B de cuotas/MEI sigue abierto), procedimiento y plazos de
derivación/apremio (Temas 5/6) y detalle del reintegro de prestaciones indebidas (Tema 5).
Totals: R1 966→**1013**; `tests/tema4-bank.test.ts` 48→95 (T1/T2). Verification in
`docs/sessions/2026-12-17-tema4-parte2.md` (lint limpio, focales, `npm test`, build).

> **Actualizado:** `server/seedDataTema4.ts` (cabecera + ítems 49-95);
> `tests/tema4-bank.test.ts` (95); `tests/seed-reconcile.test.ts` R1 (966→1013);
> `README.md` (1013); `docs/ACCEPTANCE.md` criterio 21 (Tema 4 (95), 1013/1013);
> `docs/CONTENT-COVERAGE.md` (fila Tema 4 (95) + Tier B cerrado parte 2);
> `implementation_plan.md` §1/§1.13/§1.36;
> `docs/sessions/2026-12-17-tema4-parte2.md`; resumen parte 2 fuera del repo
> (`ESPECIFICO/T4 E/… (clase 14-12, parte 2).txt`).
