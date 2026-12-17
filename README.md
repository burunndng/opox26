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
En total, 1101 ítems sembrados y 1101 ítems elegibles para práctica (incluye retrieval/pretest), con 1012 preguntas de cuatro opciones. Hay también 8 borradores pendientes de revisión humana y 3 supuestos prácticos. El tercero reutiliza 15 preguntas del Tema 11 sin duplicar su historial.

Otros comandos:

```bash
npm run lint     # tsc --noEmit (0 errores exigido)
npm test         # 486 pruebas / 61 suites (node:test vía tsx)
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

En **Práctica tipo test**, elige un tema, varios temas, un bloque o todo el temario.
Puedes hacer 10, 20, 40, 60 preguntas o todas las restantes. La aplicación recuerda
la última selección en este navegador.

| Modalidad | Cómo se eligen las preguntas |
|---|---|
| **Practicar tema** | Empieza por las que nunca has visto. Puede intercalar un fallo pendiente cada cinco preguntas. Al completar la primera vuelta da prioridad a las menos practicadas. |
| **Repaso de hoy** | Primero las vencidas. Completa con nuevas hasta el límite diario configurado. Puedes seguir por libre aunque hayas agotado el repaso. |
| **Fallos y dudas** | Revisa errores abiertos, aciertos con pista y respuestas inseguras. Se priorizan los fallos con confianza alta. |
| **Test mixto** | Alterna temas y conceptos. Por defecto incluye solo temas ya empezados. |
| **Supuestos prácticos** | Consulta el expediente y elige corrección inmediata o al final. El tiempo es orientativo. La proyección sobre 50 es una estimación de práctica. |

Elige una opción y confirma tu confianza. Puedes cambiar de respuesta antes de confirmar.
La nota inicial suma 1 por acierto, resta 0,25 por fallo y deja a cero los blancos.
La corrección muestra la regla, su fundamento y el motivo del error. Si quieres
intentar recordar antes de leer las alternativas, activa la casilla antes de empezar.

En el test ordinario, cada fallo, blanco, duda o pista vuelve una vez después de otras
cinco preguntas, si caben. Al final puedes completar los refuerzos pendientes.
Los refuerzos se puntúan aparte. **Pausar** conserva la tanda en el navegador.
Cada respuesta se guarda en SQLite. Si se corta la conexión, **Reintentar guardado**
envía el mismo intento. El backup de la base no incluye las pausas del navegador.

Para consolidar una pregunta hacen falta aciertos sin pista en tres días distintos,
con confianza suficiente y los requisitos de mezcla configurados. Dos días de aciertos
posteriores a un fallo permiten repararlo. El calendario por defecto avanza por
1, 3, 7, 14, 30, 60 y 90 días. Los ajustes anteriores se conservan.

Desde la sección de estudio se mantienen los formatos especializados, los ejercicios
de plazos y cuantías, el duelo de conceptos, el pretest y las microlecciones.

### Atajos de teclado

En el test, usa `1–4` para elegir, `0–3` para confirmar, `B` para dejar en blanco y
`Esc` para deshacer la selección o pausar. En los demás formatos, `Espacio` revelar/seguir · `H` pedir pista · `1–4` elegir opción · `0–3` confianza · `Esc` salir/cerrar · `?` ayuda · `Alt+1/2/3` ir a Panel / Test / Reparación.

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
- **Sin Drizzle** y **sin Vitest**: repositorios tipados sobre `node:sqlite` con transacciones por entidad y las 486 pruebas en
  61 suites con `node:test` cubren lo necesario con menos machinery.
- **Módulos puros y testeados**: `server/scheduler.ts` (SRS + intercalado), `server/queueOrder.ts`
  (cola diaria), `server/validationWarnings.ts`, `server/importItems.ts`, `server/heuristics.ts`
  (sugerencias offline), `server/pdfImport.ts`, `src/scoring/evaluateItem.ts`,
  `src/utils/analytics.ts`, `src/utils/retrievalMatch.ts`, `src/utils/drillSelectors.ts`,
  `src/utils/repairRouting.ts`, `src/utils/optionOrder.ts` y `src/utils/useFocusTrap.ts`.
- `docs/ACCEPTANCE.md` traza los 23 criterios de la spec §18 más las extensiones del proyecto
  (38 criterios en total) a su evidencia.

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
tests/                  486 pruebas en 61 suites (unit + integración)
data/                   SQLite local (no versionado)
examples/               exportaciones reales de ejemplo
docs/                   ACCEPTANCE.md, AUDIT-UX-LEARNING.md, audit/, plans/
```

## Licencia y privacidad

Código abierto y local-first. Tus temarios, intentos y datos de calibración nunca salen de tu equipo
salvo que actives tú el inicio de sesión opcional con Google para sincronizar repasos.
