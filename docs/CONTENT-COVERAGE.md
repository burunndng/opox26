# Content coverage — what's audited and what's deferred

Tracks, per topic, which class summaries have been gap-audited against the seed bank and which
content decisions are still deferred. Companion to `docs/ACCEPTANCE.md` (acceptance evidence)
and `implementation_plan.md` §1.3–§1.23 (audit diary). Counts below are from the committed
baseline; after each content batch, refresh the affected row here in the same commit.

## Matrix

| Tema | Fuente (clase/resumen) | Ítems | Última auditoría | Estado |
|---|---|---|---|---|
| Tema 7 (Régimen General) | legacy seed | 100 | — | no recent audit entry |
| Tema 1 (CE) | legacy seed | 13 | — | no recent audit entry · +3 en revisión fuera del total |
| Tema 2 General (Derechos y deberes fundamentales) | solo PDF: `TEMA 2.pdf` (18 pp.) + `TEST 2.1.pdf` vía `resumen T2G (SOLO del pdf).txt` §§1-8 (CE arts. 10-55 contrastados BOE-A-1978-31229; art. 49 en redacción BOE-A-2024-3099) | 28 | 2026-12-15 (§1.35) | auditado (new bank, solo PDF) |
| Tema 3 específico (afiliación) | clase 9-11 T3&T4 (`ESPECIFICO/Tema 3/resumen gemini.txt`, outside repo) | 69 | 2026-11-11 (§1.15) | auditado |
| Tema 8 específico (IT) | legacy bank, test-guarded (`tema8-bank.test.ts`) | 70 | — | no §1.x gap audit |
| Tema 8 II (IP) | clase 21-10 (§1.3) | 52 | 2026-10-31 | auditado |
| Tema 15 (Ley 40/2015) | clase 28-10 pt1 (§1.4) + gap audit carpeta "Tema 15 general" (§1.14) | 76 | 2026-11-10 (§1.14) | auditado |
| Tema 16 (Ley 39/2015) | clase 28-10 pt2 (§1.5, §1.8) + gap audit carpeta "Tema 15 general" (§1.14) + fin de vía/firmeza (§1.16) + ámbito subjetivo arts. 1-12 (§1.17) | 77 | 2026-11-19 (§1.17) | auditado |
| Tema 3 General (TC) | clase 26-10 (§1.7) | 24 | 2026-11-03 | auditado (new bank) |
| Tema 9 (nacimiento y cuidado) | clase 4-11 + parte 2 + supuesto (§1.10, §1.11) | 61 | 2026-11-09 | auditado |
| Tema 4 específico (cotización) | clase 16-11 (grupos 473/475) — resumen de transcript + deck + NORMATIVA + clase 14-12 (continuación, parte 2) — resumen §§1-8 + TEST 4 resuelto (BOE contrastado 2026-12-17: TRLGSS, RGRSS RD 1415/2004, RGC RD 2064/1995, OC PJC/297/2026) | 95 | 2026-12-17 (§1.36) | auditado (parte 2: derivación, supuestos y otras deudas) |
| Tema 10 específico (jubilación) | clase 18-11 (`Diaposiivas tema 10ss.pdf`) + clase 02-12 (`resumen lesson 2 transcript + materials.txt`, ítems 51–62) | 62 | 2026-12-03 | auditado (lesson 2: triada de hijos, lagunas por brecha, 37 años, demora, flexible/activa, traspaso) |
| Tema 11 específico (muerte y supervivencia) | T11E · dos grabaciones, diapositivas y supuesto I | 88 | 2026-12-17 | Parte 1 y repaso. Pendiente desde el final de p. 22 hasta p. 33. |
| Tema 4 General (La Corona) | clase 23-11 — resumen de clase + `Resumen T4g (resumen SOLO del pdf).txt` (CE arts. 56–65, RD 1368/1987, RD 434/1988) | 47 | 2026-11-25 (§1.21) | auditado (new bank) |
| Tema 5 General (Poder Legislativo y Defensor del Pueblo, partes 1-2) | clase 23-11 (§1.22: transcript + resumen de clase + `t5g resumen (SOLO del pdf).txt`, CE arts. 66–80 y 134, LOREG, Reforma 2026) + clase 30-11 (`resumen clase 30-11-2026 T5G parte 2.txt` §§1-8, CE arts. 81-96, 135, 136 y 150 contrastados BOE-A-1978-31229 el 2026-12-15; LO 3/1981 internal-source) | 115 | 2026-12-15 (§1.34) | auditado (new bank) |
| Tema 17 General (procedimiento común, lotes 1-4) | clases 26-11 y 25-11 — `tema17 general esson transcript .txt` (diapositivas 1-22, arts. 54-78) + Test 1 comentado de la clase 2 (`transcript T17g lesson 2.txt`, arts. 54-73 y adelanto art. 85) + `tema 17g resumen integrado (pdf + clase + test).md` (BOE-A-2015-10565) + lote 3 solo PDF+BOE (arts. 84-104) + Test II comentado de la clase 9-12 (`9-12-2026 lesson transcript.txt` + Test II PDF, arts. 74-104, ítems 79-94) | 94 | 2026-12-11 (§§1.31-1.32) | auditado (new bank, parcial) · +4 en revisión fuera del total |
| Tema 18 General (impugnación y revisión, lote 1) | clase 10-12 — `GENERAL/Tema 18 general/resumen clase 10-12-2026 T18G.txt` (transcripción + diapositivas 1-17: arts. 112-126 y 106-111 Ley 39/2015, BOE-A-2015-10565) | 24 | 2026-12-15 (§1.33) | auditado (new bank, parcial) · +1 en revisión fuera del total |
| retrieval/pretest | — | 6 | — | n/a |

## Práctica tipo test y supuestos · 2026-12-17

De los 1101 ítems elegibles, 1012 son test de cuatro alternativas y una única correcta.
Los dos primeros expedientes aportan 10 preguntas cada uno (T9 y T3/T4/T8/T10).
Se programan al responderlas y mantienen su expediente en el repaso. El tercero agrupa
15 preguntas del T11 con sus identificadores originales. El [borrador de adaptación](design/2026-12-17-t11-expediente-draft.md)
queda fuera del banco activo. Las familias de reglas empiezan en T11. En cada lote,
comprobar la regla, los supuestos que la cambian, la respuesta y los tres distractores.

Borradores en revisión en `server/materialDrafts.ts`. La cantidad depende de la cobertura documental de cada tema, sin cupos ni aprobación previa del número.

- T17 general · arts. 86, 89, 97 y 101.
- T18 general · art. 116.a. Mantener separada la continuación de clase (diapositivas 18–31).
- T1 general · arts. 1.2, 1.3 y 3.1.
- Esperar materiales de clase para los temas específicos 5, 6 y 12.

## Tier B (deferred follow-up batches)

- [ ] Validación humana de los ocho borradores de `d035992` antes de incorporarlos al total elegible.

- [ ] **Tema 11 específico** · Continuar desde el final de p. 22 hasta p. 33 cuando llegue la clase teórica. Contrastar adopción con art. 224.2 y revisar la mejora por pensión extranjera pequeña antes de formular preguntas. El segundo archivo es repaso del supuesto I.
- [ ] Revisión de oficio por la TGSS (rectificación de errores materiales en actos de
      encuadramiento) — sin anclaje BOE verificado en el batch de actos indebidos, §1.15
- [x] **Tema 4 específico parte 2** (clase 14-12 + TEST 4) — cerrado en §1.36 (2026-12-17) con 47 ítems `item-t4-49…95`: derivación de responsabilidad (conceptos de deuda, solidaria con bolsa única, subsidiaria con insolvencia previa y sólo principal, mortis causa con aceptación tácita/beneficio de inventario; arts. 10/12–15 RGRSS, incl. la exclusión del 12.4), autoliquidación y nacimiento/subsistencia de la obligación (arts. 22/144 TRLGSS), supuestos completos (pluriempleo con distribución del tope, tiempo parcial complementarias≠extraordinarias, formativos con cuota única/exceso, prácticas no laborales con exclusiones/95 %/GC7-GC8/1,61/PR trimestral, corta duración y sus exclusiones, salarios de tramitación, trabajo concentrado, jubilación arts. 152/153/153 ter, coeficientes reductores con/sin adicional, ministros/futbolistas/representantes/deportistas, artistas regularización/inactividad y taurinos, alta sin percibo) y liquidación de otras deudas (capital coste TGSS, recargo 30–50 % INSS/empresario, sanciones ITSS→TGSS, servicios comunes, reaseguro, ayudas Ministerio/CCAA, contraprestaciones no administrativas sin apremio TGSS), más las variantes del TEST 4/supuesto (vehículo entrega, tope LPGE como regla general, plus de transporte, estancia en municipio de domicilio, estudio vinculado/no vinculado, mejora no-IT, parking/peaje sin justificar, horas extraordinarias de fuerza mayor al 14 %). TEST 4 Q1/Q2/Q3/Q6/Q10 deduplicadas contra ítems 2–3/6/14/13/28. Diferidos: cifras 2027 de la próxima orden de cotización (siguen en la línea siguiente), procedimiento/plazos de la derivación y del apremio a los Temas 5/6, detalle del reintegro de prestaciones indebidas (IMV) al Tema 5, y tablas de bases a cuenta de artistas/taurinos por ejercicio.
- [ ] Cuotas 28/30 % y MEI, cifras 2027 (Tema 4) — outside Tema 3 scope, §1.12; pendiente de la orden de cotización 2027 (enero/febrero, según el profesor en la clase 14-12)
- [ ] Sucesión solidaria (Tema 5), §1.12
- [x] G15: etiqueta ambigua resuelta (2026-11-19) — «9–12 meses» es el intervalo del lactante
      (art. 183 TRLGSS, BOE-A-2015-11724: cuidado del lactante desde los 9 hasta los 12 meses),
      NO un periodo de carencia. La carencia del subsidio corresponsable se exige por remisión
      (art. 184 TRLGSS: mismos requisitos y términos que la prestación por nacimiento/cuidado,
      art. 178 TRLGSS: <21 sin carencia; 21–<26: 90/180 días; ≥26: 180/360 días). Contenido ya
      cubierto en el banco (cluster_lactante, item-t9-57 y bloque agrupado de carencia). No se
      generan items nuevos: no hay hueco de contenido real. Anclas verificadas: BOE-A-2015-11724
      arts. 183, 184, 178 (consultado 2026-11-19).
- [x] **Tema 17 General parte 2** (arts. 84 a 104: terminación, desistimiento, caducidad, tramitación simplificada y ejecución forzosa) — cerrado en §1.30 (2026-12-03) con 16 ítems `item-t17g-63…78` solo PDF+BOE (no hay transcripción de la sesión de continuación; sin atribución al profesor). Cubre: pago voluntario (85.2), actuaciones complementarias (87), congruencia y prohibición de agravar (88.3), inalterabilidad de hechos y mayor gravedad (90.1), ejecutividad y suspensión cautelar (90.2-3), daños a las AAPP (90.4), responsabilidad patrimonial y silencio (91), caducidad (95), tramitación simplificada (96.1-3), especialidades (96.4-5), trámites (96.6 a-h), dictamen (96.6.g), ejecutoriedad (98), proporcionalidad y domicilio (100), multa coercitiva (103) y compulsión (104). Quedaban ~18 hechos diferidos; tras el lote 4 (§1.31, 2026-12-11, ítems `item-t17g-79…90` desde el Test II del 9-12) quedan diferidos: arts. 86 (terminación convencional general), 89 (archivo/propuesta), 97 (título) y 101 (apremio standalone), más matices no seleccionados de 88/90/96 y la conversión del resto del Test II. Cerrados en lote 4: arts. 84, 92, 94.4-94.5, 99 y 102, más 80.4, 81.3, 96.7 y aplicaciones enfocadas de 87/96.6; variantes enriquecidas del Test II en §1.32 (ítems 91-94: 90.3 por fechas, 96.1 regreso discrecional, 96.5 ámbito negativo, 104.2 vía administrativa). Siguen diferidas por duplicidad/fragilidad la pregunta paireada de ejecutividad y la ausencia-de-plazo de conformidad: ver §§1.31-1.32 y `docs/sessions/2026-12-11-t17g-lote4.md`.
- [ ] **Tema 18 General parte 2 (contencioso-administrativo, LJCA)**: las diapositivas 18–31 de `Diapositivas tema 18 g ss.pdf` (Ley 29/1998 arts. 1–3, 18–21, 23, 25–30 y 46) **no se impartieron** en la clase del 10-12-2026; el profesor las dejó para la siguiente clase (con el test del Tema 18 y el Tema 19). Sin contraste BOE (BOE-A-1998-15046) ni ítems en el lote 1, salvo el plazo de 2 meses del art. 46 LJCA anticipado al explicar la lesividad. Ver §7.2 del resumen de la clase y §1.33.
- [ ] **Art. 116.a Ley 39/2015 (incompetencia de otra Administración como causa de inadmisión)**: el profesor lo puso en duda en clase («con alfileres»), pero el texto consolidado BOE-A-2015-10565 lo mantiene literal con remisión al art. 14.1 LRJSP — contrastado el 2026-12-15, sin ítem en el lote 1 hasta decidir anclaje (§7.3 del resumen).
- [x] **Tema 5 General parte 2** (clase 30-11) — cerrado en §1.34 (2026-12-15) con 65 ítems `item-t5g-51…115`: resto de 1.13 no duplicado en T4G/T3G (art. 135 CE 135.1-135.4 y leyes de transferencia 150.2; Corona e internacional ya en Tema 4G, control art. 95 en Tema 3G), 1.15 Comisiones Permanentes del Senado, 1.16 Tribunal de Cuentas (art. 136 CE; despiste oral «art. 126» no codificado), Bloque 2 (iniciativa e ILP, veto/enmiendas, sanción y vigencia, orgánica/ordinaria, decreto‑ley y legislativo con arts. 82-83, referéndum) y Bloque 3 (tratados arts. 93-96), y Bloque 4 (Defensor del Pueblo LO 3/1981 internal-source: elección y segunda votación, Adjuntos, cese/vacante, prerrogativas, incompatibilidades, queja, rechazo, instrucción, resoluciones e informes; «notoria diligencia» oral corregido a negligencia). Diferidos: CGPJ completo a Tema 6 (la diapositiva «20 vocales elegidos por las Cortes» simplifica el art. 122.3 CE y no se codificó), informe anual del Tribunal de Cuentas (136.2, solo en regla), prioridad de pago de la deuda y desarrollo del 135.5, control adicional 82.6 y oposición del art. 84, denuncia de tratados 96.2, y detalle menor de la LO 3/1981 (ver cabecera del banco y §7 del resumen del 30-11).
- [x] **Tema 2 General (solo PDF)** — cerrado en §1.35 (2026-12-15) con 28 ítems `item-t2g-1…28` (nuevo topic `topic_constitucion_tema_2`): estructura del Título I, arts. 10-14, Sección 1ª nuclear (15, 17, 18, 20, 21, 22, 24, 25, 27, 28.1 y 28.2 en ítems separados), Sección 2ª nuclear (30, 31, 33 contenido e indemnización, 37), principios rectores del TEST 2.1 (41, 49 en redacción vigente de la Reforma de 15-02-2024 BOE-A-2024-3099 —la del deck/Test está derogada y solo va como distractor—, 50) y garantías/suspensión (53.1 contenido esencial, 53.2 preferencia/sumariedad/amparo, 53.3 alegabilidad condicionada, 55.1 excepción del 17.3 solo en excepción, 55.2 controles judicial/parlamentario sin codificar el «+48 horas» del deck como tenor del precepto). TEST 2.1 P4 (stem negativo) y P6 («todas correctas») reescritos en positivo; ningún stem negativo en el lote. Deduplicado: Defensor (Tema 5G pt2), reforma del art. 33 y cronología de reformas (Tema 1) y amparo procesal LOTC (Tema 3G). Diferidos: arts. 16, 19, 23 como contenido, 26, 29, 32, 34, 35, 36, 38, 39, 40, 42-48, 51 y 52 (ver cabecera del banco).
- [ ] Matiz del profesor sobre los días naturales por defecto en el bloque general (regla metodológica de clase, no cita normativa autónoma): se usa como criterio de plazos en ítems con anclaje CE/LOREG, no como norma independiente (§1.22).
- [ ] Matiz del profesor sobre «español de nacimiento» en la tutela testamentaria del Rey menor
      (Tema 4 General, clase 23-11): el art. 60.1 CE exige literalmente «español de nacimiento»;
      la exigencia adicional de mantener actualmente la nacionalidad española no tiene anclaje
      BOE verificado y no se codificó como clave (§7 del resumen, §1.21)
- [x] **Aforamiento de la Familia Real** (Tema 4 General) — el material de clase lo asocia al
      art. 58 CE, que en realidad solo prohíbe asumir funciones constitucionales al consorte
      salvo la Regencia; el aforamiento ante las Salas de lo Civil y de lo Penal del Tribunal
      Supremo se rige por el art. 55 bis LOPJ (LO 6/1985, añadido por LO 4/2014). Corregido en
      `item-t4g-12` y `item-t4g-13` tras verificar el texto consolidado del BOE (2026-11-25).
- [ ] Tabla coeficientes reductores del Deck Tema 10 (7,5 % para 30–34 años) — el resumen de la clase 02-12 la reinterpreta como escala del régimen transitorio de mutualistas (D.T. 4.ª TRLGSS), no del art. 207, pero sigue sin verificación BOE independiente; suelo 56 para el 45 % e hipótesis del profesor sobre el cálculo del 45 % también diferidos (§7 de ambos resúmenes)
- [ ] Tema 10 lesson 2 — tramo 2026 de la D.T. 40.ª (302 bases de 304 ÷ 352,33) ya aparece como distractor en `item-t10-17` y `item-t10-18`, por lo que no se generó ítem nuevo; «último día del mes natural» del art. 46.4.c RD 84/1996 queda como candidato de swap (§6 y §7 del resumen lesson 2)
- [ ] Tabla RG/TREBEP del §3.6 del resumen parte 2 (Tema 9), §1.11
- [ ] Reconcile professor contradictions: 360/180 days, 50 % wording, SMI figures,
      "Victoria 4× SMI" (Tema 9), §1.11
- [x] **Firmeza del acto administrativo y fin de vía** (Tema 16) — cerrado en §1.16 con 3 ítems
      (`item-t15-146…148`, BOE-A-2015-10565 arts. 114.1.c/114.2 y 121.1/122.1, fin de vía y
      firmeza por no interponer alzada en plazo). Condición de cierre: contraste literal BOE y
      validación en banco; sin solape con `item-t15-26` ni con recursos de Tema 3.
- [x] **Ámbito subjetivo de la Ley 39/2015** (arts. 1–12) — cerrado en §1.17 con 5 ítems
      (`item-t15-149…153`, BOE-A-2015-10565 arts. 1, 3, 4, 5.3 y 7: objeto, capacidad de
      obrar, concepto de interesado, representación y pluralidad de interesados). Anclas
      verificadas contra el texto consolidado del BOE (consultado 2026-11-19).
- [ ] **Técnicas de organización del Título III de la Ley 40/2015** (arts. 54–139) y potestad
      sancionadora (arts. 25–52) — otros temas del temario, §1.14

### Closed in the Tema 3 actos-indebidos gap audit (§1.15)

- [x] **Afiliación indebida + devolución de cuotas** (Tema 3) — arts. 57–62 RIA: reposición y
      cuotas sin efecto (art. 59.1), devolución salvo ingreso malicioso con tope de 4 años
      (art. 59.2), compra de prestaciones sin devolución, inscripción indebida y derivación a la
      ITSS (art. 57), alta indebida sin régimen vs. con otro régimen (arts. 60.1 vs 60.2),
      variación de datos indebida (art. 62), tarifación con error de la TGSS (art. 58.1) y baja
      indebida con actividad continuada (art. 61.3.º)

### Closed in the "Tema 15 general" gap audit (§1.14)

- [x] Órganos consultivos (art. 7 L40/2015), ausente en los dos bancos
- [x] Decisiones sobre competencia (art. 14 L40/2015), ausente en los dos bancos
- [x] Cifras de abstención: 4.º grado de consanguinidad, 2.º de afinidad, servicios profesionales
      en los dos últimos años (art. 23.2.b y .e)
- [x] Arts. 18 y 19 L40/2015 (actas; régimen de los colegiados de la AGE): sin cobertura en las
      diapositivas ni en el banco — voto dirimente del Presidente, convocatoria con dos días de
      antelación, miembros natos que no pueden abstenerse
- [x] Acto de trámite cualificado (art. 112.1 L39/2015), marcado como "tipo de examen clave" en la
      guía de estudio y ausente del banco
- [x] Límites a la extensión de la nulidad (arts. 49–51 L39/2015) y ejecutividad (art. 38)

### Closed in the Tema 10 lesson-2 gap audit (2026-12-03)

- [x] **Tema 10, clase 02-12-2026** — 12 ítems (`item-t10-51…62`) añadidos al banco de 50: triada arts. 235/236/237 (112 días vs. 270, ventana de 9 meses a 6 años, excedencia), D.T. 41.ª (lagunas 49–60 al 100 %, 61–84 al 80 %), arts. 209.2/.3 (subidas salariales, salvo antigüedad y ascensos), art. 3.2.d RD 453/2022 (extinción de convenios especiales), art. 210.1 (tope del 100 % a los 37 años), exclusiones y defecto del complemento de demora, art. 208.1.c (pensión superior a la mínima teórica), jubilación flexible (revisión al cesar), activa (65 % + 10 pp = 75 %), art. 213 (compatibilidad al 100 %) y traspaso de la brecha de género (séptimo mes). Ancla `DT cuadragésima primera TRLGSS` marcada como internal-source; el resto reutiliza anclas ya verificadas del banco. Diferidos: ver §Tier B y `docs/sessions/2026-12-03-tema10-lesson2.md`.

## How to maintain this tracker

After each class gap audit: (1) add a `docs/sessions/` diary entry, (2) check off or add Tier B items here and refresh the matrix row, (3) update the §1 "Próximos pasos" pointer in `implementation_plan.md`. Nothing else.
