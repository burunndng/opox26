# OposiLab MCQ Trainer

> **Herramienta cognitiva local-first para preparar oposiciones de Seguridad Social (tipo test).**
> No es un quiz genérico: entrena discriminación entre reglas casi idénticas, recuperación generativa,
> espaciado, intercalado, análisis de distractores, reparación de errores y calibración metacognitiva.
> Sin simulacros de examen completos, por decisión metodológica (ver *Ayuda / Método* dentro de la app).

Todo vive en tu máquina. La IA es **opcional**: la app funciona al 100 % sin API keys.

---

## Requisitos

- **Node.js ≥ 22.5** (usa el módulo integrado `node:sqlite`). Recomendado: Node 24.
- npm (el proyecto incluye `bun.lock`, pero npm funciona con `--legacy-peer-deps`).

## Instalación y arranque

```bash
npm install --legacy-peer-deps
npm run dev
```

Abre **http://localhost:3000**. La base de datos se inicializa sola en el primer arranque y se cargan
las semillas de los dieciséis temas incluidos: Tema 7 (Régimen General), Tema 1 CE, Tema 3 específico
(afiliación), Tema 8 específico (IT), Tema 8 II (incapacidad permanente), Tema 15 (Ley 40/2015),
Tema 16 (Ley 39/2015), Tema 9 específico (nacimiento y cuidado), Tema 3 general (Tribunal Constitucional),
Tema 4 específico (cotización), Tema 10 específico (jubilación), Tema 11 específico (muerte y supervivencia), Tema 4 general (La Corona),
Tema 5 general (Poder Legislativo y Defensor del Pueblo, partes 1-2), Tema 17 general (procedimiento
administrativo común, lotes 1-4), Tema 18 general (impugnación y revisión, lote 1) y Tema 2 general
(derechos y deberes fundamentales).
En total, 1101 ítems sembrados y 1101 ítems elegibles para práctica (incluye retrieval/pretest), más 2 supuestos prácticos integradores.

Otros comandos:

```bash
npm run lint     # tsc --noEmit (0 errores exigido)
npm test         # 464 pruebas / 61 suites (node:test vía tsx)
npm run build    # bundle de producción; npm start lo sirve
```

## Base de datos

- **SQLite** en `data/oposilab.db` (WAL), esquema en `server/sqlite/connection.ts`, escritura en una
  transacción por mutación. Los datos de estudio **no** se suben a ningún sitio.
- **Migración desde la antigua base JSON** (si vienes de una versión previa): automática al arrancar;
  el JSON se conserva como `data/oposilab.db.json.migrated.bak`. También manual:
  ```bash
  npx tsx scripts/migrate-json-to-sqlite.ts [ruta/al/oposilab.db.json]
  ```
- Aislar otra base (tests, pruebas manuales): `OPOSILAB_DATA_DIR=/ruta npm run dev`.
- Copia de seguridad: *Ajustes → Exportar backup JSON* (e *Importar backup* la restaura).

## Content Studio: del texto al banco de reactivos

1. **Importa** un PDF o pega texto (el PDF se extrae **localmente** con pdfjs-dist; si es escaneado
   sin texto, la app te lo dice y sigues pegando el texto).
2. **"Crear fragmentos"** divide el material en *source chunks* con referencia de artículo y página.
3. **"Sugerir átomos (sin IA)"** detecta frases-atómicas por marcadores léxicos (plazos, porcentajes,
   coeficientes, excepciones *salvo/excepto/sin perjuicio*, órganos como INSS/TGSS/mutua…), infiere el
   tipo y la base legal, y los deja como **borrador**.
4. **"Generar Set Completo en 1 clic"** usa la IA (si la configuraste) para extraer clústeres, átomos y
   pares de confusión de interferencia.
5. **Valida antes de activar**: todo lo generado por IA o heurística nace como `draft`; el Item Bank
   marca avisos de calidad (base legal ausente, distractores sin explicación/trampa, duplicados,
   stems negativos, opciones desbalanceadas) y tú decides qué pasa a `validated`/`active`.
   El guardado del set completo es transaccional e idempotente: si se pierde la respuesta,
   reintentar con la misma selección no duplica temas, clústeres, átomos ni pares.

## Modos de estudio

En el primer arranque, una bienvenida de 4 pasos explica el baremo (+1 / −0,25) y la calificación de
confianza (0–3). Se puede saltar y no vuelve a aparecer (`localStorage: oposilab_onboarding_completed`).

| Modo | Para qué |
|---|---|
| **Empezar test** | Punto de entrada recomendado: mezcla el repaso pendiente (SRS) con preguntas nuevas y aplica −0,25 por fallo. |
| **Simulacro con penalización** | 15 preguntas difíciles con −0,25 por fallo, como en el examen. No es un examen completo (decisión metodológica). |
| **Supuesto práctico (Parte 2)** | Expediente fáctico compartido visible en todo momento con preguntas encadenadas, baremo −0,25 y nota proyectada sobre 50 puntos (mínimo 25). |
| **Repaso espaciado (SRS)** | Cola diaria con reaprendizaje sucesivo: 3 aciertos seguidos sin pistas, confianza ≥ 2, éxito intercalado y sin errores E8 abiertos/en reparación para graduar (intervalo máximo acotado a 90 días). |
| **Test de nivel (pretest)** | 10 ítems sin etiquetas; al terminar: mapa de clústeres fuertes/débiles, pares de confusión probables, enfoque recomendado y botón **"Reparar ahora"**. |
| **Estudio guiado (micro-lección)** | Lee un fragmento → escribe la regla de memoria → se revela → se compara con los átomos clave; cada fallo genera un ítem de repaso. |
| **Modo A / Modo B** | Codificación con andamiaje (Modo A) antes del reconocimiento baremo −0,25 (Modo B), con requeue de los fallos. |
| **Mezclar temas (bloque intercalado)** | 10–30 ítems mezclando temas, formatos y mantenimiento; nunca más de 2 seguidos del mismo clúster. |
| **Repasar fallos (taller de reparación)** | Errores abiertos, confident-wrong y conocimiento frágil; cada tipo de error (E1–E20) se repara con la actividad que lo corrige. |
| **Drill Sniper** | Anti-trampa: solo números, solo confident-wrong o alta interferencia. |
| **Plazos y cuantías** | Drill formativo de cifras, plazos y porcentajes (ítems numéricos/temporales, errores E6 propios primero). Sin penalización. |
| **Duelo de conceptos** | Rondas contiguas de pares de confusión (A vs. B); la pista discriminante y la trampa común solo se revelan en el feedback. Sin penalización. |

Los selectores de tema están agrupados en **General** y **Específico**; al cambiar de bloque se conserva el tema seleccionado aunque no figure en el bloque activo.

### Atajos de teclado

`Espacio` revelar/seguir · `H` pedir pista · `1–4` elegir opción · `0–3` confianza · `Esc` salir/cerrar · `?` ayuda · `Alt+1/2/3` ir a Panel / Test / Reparación.

### Confianza (0–3)

`0` azar · `1` corazonada · `2` probable · `3` seguro. Se registra en cada intento y alimenta la
calibración: aciertos con confianza baja = conocimiento frágil; fallos con confianza 3 = errores
conceptuales prioritarios que bloquean la graduación del ítem.

## Analítica (sin pestaña propia)

Las métricas viven **dentro** del panel y del resumen de cada sesión —no en un destino aparte— para que
informen la siguiente decisión de estudio: curva de confianza por nivel, alertas de sobrecalibración,
clústeres débiles, pares a vigilar, matrices numérica/institucional/temporal, mapa de calor de la
sesión y calidad del banco. Activa el **alto contraste** con el botón del Navbar (se guarda en ajustes).

## Exportar e importar

- **Anki** (TSV con los 5 note types), **CSV** de ítems y de errores, **Quizlet** (texto plano),
  informe analítico en **Markdown** y **backup JSON** completo. Todo en *Ajustes → Exportación*.
- Ejemplos reales generados desde la base: `examples/anki_sample.tsv`, `examples/error_log_report.md`.
- Importar: JSON (backup) o CSV/JSON de ítems desde la misma pantalla.

## IA (opcional)

- Configura `GEMINI_API_KEY` / `OPENROUTER_API_KEY` en `.env` (ver `.env.example`) y elige proveedor y
  modelo en *Ajustes*.
- Sin clave (o sin créditos) todo sigue funcionando: el motor Jev cae a su heurística local y el resto
  de la app es idéntico. Ningún contenido generado por IA se activa sin validación humana.

## Arquitectura (y por qué)

- **Vite + React 19 + Express + TypeScript** (se mantuvo frente a la preferencia de Next.js: migrar el
  framework no aportaba nada pedagógicamente y el proyecto ya funcionaba).
- **SQLite con `node:sqlite`** (sin dependencias nativas) en lugar de better-sqlite3: cero compilación,
  una promesa de "un comando" real.
- **Sin Drizzle** y **sin Vitest**: repositorios tipados sobre `node:sqlite` con transacciones por entidad y las 464 pruebas en
  61 suites con `node:test` cubren lo necesario con menos machinery.
- **Módulos puros y testeados**: `server/scheduler.ts` (SRS + intercalado), `server/queueOrder.ts`
  (cola diaria), `server/validationWarnings.ts`, `server/importItems.ts`, `server/heuristics.ts`
  (sugerencias offline), `server/pdfImport.ts`, `src/scoring/evaluateItem.ts`,
  `src/utils/analytics.ts`, `src/utils/retrievalMatch.ts`, `src/utils/drillSelectors.ts`,
  `src/utils/repairRouting.ts`, `src/utils/optionOrder.ts` y `src/utils/useFocusTrap.ts`.
- `docs/ACCEPTANCE.md` traza los 23 criterios de la spec §18 más las extensiones del proyecto
  (35 criterios en total) a su evidencia.

## Estructura (resumen)

```
server.ts               API Express + Vite
server/                 sqlite/, scheduler, queueOrder, exporter, importItems, ai, jev,
                        validationWarnings, heuristics, pdfImport, semillas por tema
src/components/         Dashboard, StudySetup, ActivityRunner, OnboardingModal, ContentStudio,
                        ItemBank, ErrorRepairStudio, MicroLessonRunner, PretestDiagnosticMap,
                        AnalyticsStrip, SessionHeatMap…
src/utils/              analytics, retrievalMatch, learningDesignValidator, drillSelectors,
                        repairRouting, optionOrder, practicePools, useFocusTrap
src/scoring/            evaluateItem (cloze, spot-error, two-tier, number-sort…)
tests/                  464 pruebas en 61 suites (unit + integración)
data/                   SQLite local (no versionado)
examples/               exportaciones reales de ejemplo
docs/                   ACCEPTANCE.md, AUDIT-UX-LEARNING.md, audit/, plans/
```

## Licencia y privacidad

Código abierto y local-first. Tus temarios, intentos y datos de calibración nunca salen de tu equipo
salvo que actives tú el inicio de sesión opcional con Google para sincronizar repasos.
