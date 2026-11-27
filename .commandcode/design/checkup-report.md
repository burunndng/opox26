# Checkup report — OposiLab MCQ Trainer

**Mode:** `/design checkup`
**Date:** 2026-11-27
**Scope:** current React interface (`src/`, `index.html`), with emphasis on the study flow, dashboard, dialogs, and content tools.
**Score:** 20 / 60 (pre-fix diagnostic)
**Verdict:** Needs changes (post-fix; original verdict was Block)

## TL;DR

The product composition is sound: Temario, Estudiar and Mis fallos map to the real work, and the study screen has one dominant action. The interface is blocked by three HIGH access findings: default muted text fails AA contrast, focus styles rely on color-only border changes, and the navbar declares an ARIA menu without delivering its keyboard model. Fix access first with `/design a11y`; treat the reflex and bundle findings after.

Composition vital sign: pass. This is a learn/operate/monitor surface; the runner's answer controls, confidence stage and feedback stage support the core task in source. Prompt fidelity vital sign: pass. The visible name, Spanish Seguridad Social category, MCQ artifacts and −0.25 evidence all belong to this product.

## Heuristic scores

| Vital | Status | Score | Key finding |
|---|---|---:|---|
| Intentionality | Watch | 5 / 10 | Deliberate dark legal palette, but tokens are bypassed by repeated raw color classes and generic reflexes remain. |
| Readability | Critical | 0 / 10 | `text-slate-500` at 10–12 px measures 3.77–4.03:1 on the dark surfaces. |
| Usability | Watch | 5 / 10 | Answer buttons, confidence buttons and shortcuts exist; focus and ARIA menu contracts weaken operation. |
| Responsiveness | Watch | 5 / 10 | Several inputs stay at 12–14 px on phones, which triggers iOS Safari zoom. |
| Speed | Watch | 5 / 10 | Client bundle warns at 1.28 MB (360 kB gzip); runtime jank was not measured. |
| Accessibility | Critical | 0 / 10 | Contrast failure, color-only focus, and an unimplemented ARIA menu keyboard path. |

## Findings

| # | Severity | Discipline | Location | Before | After | Why |
|---|---|---|---|---|---|---|
| 1 | HIGH | Accessibility | `src/components/StudySetup.tsx:127`, `src/components/ActivityRunner.tsx:3134-3164`, `src/components/OnboardingModal.tsx:102`, `src/components/SessionHeatMap.tsx:90,109` | `text-slate-500` / `text-[10px]` and `text-[11px]` muted labels on `#0c0f17` and `#121722`; measured 4.03:1 and 3.77:1 | Use `text-slate-400` (`#94a3b8`, measured 7.47:1 / 6.99:1) or a verified muted token for these small labels; raise the default-theme minimum above 4.5:1 | Small normal text below AA contrast is an escalation trigger. High-contrast mode fixes it, but the default theme fails. |
| 2 | HIGH | Accessibility | `src/components/StudySetup.tsx:140`, `src/components/ItemBank.tsx:176`, `src/components/ActivityRunner.tsx:2223`, `src/components/AiChatbot.tsx:1115` | `focus:outline-none` with only `focus:border-*` as replacement; the global `:focus-visible` ring is overridden by higher-specificity utilities | Remove `focus:outline-none` from these controls or add `focus-visible:outline-2 focus-visible:outline-offset-2` using one shared focus token; keep the border change as secondary | Focus is announced by hue alone. A keyboard user needs a visible, non-color-only state. |
| 3 | HIGH | Accessibility | `src/components/Navbar.tsx:235-320`, handler at `:74-85` | `role="menu"` and four `role="menuitem"` buttons, but the keydown handler only covers Escape and Alt+1/2/3 | Either remove the menu roles and use plain buttons in a labeled nav list, or implement ArrowDown/ArrowUp/Home/End with roving tabindex | A menu role promises an arrow-key model that the component does not deliver. |
| 4 | MEDIUM | Responsiveness | `src/components/StudySetup.tsx:140`, `src/components/ActivityRunner.tsx:2076`, `src/components/ItemBank.tsx:176`, `src/components/AiChatbot.tsx:1115` | `text-sm` (14 px) and `text-xs` (12 px) on inputs, selects and textareas at phone widths | Use `text-base sm:text-sm` (or `text-base sm:text-xs`) for every editable form control below 640 px | iOS Safari auto-zooms any focused control under 16 px, causing layout shift while answering or configuring. |
| 5 | MEDIUM | Surface / Speed | Build output for `vite.config.ts`; `index.html` entry bundle | Client bundle is 1.28 MB (360 kB gzip) with a >500 kB warning; server bundle is 1.9 MB | Code-split heavy authoring, chat, Jev and chart surfaces behind route-level dynamic imports; measure before raising the warning threshold | First load carries every tool even when the user only wants a daily test. No runtime jank was observed because rendering was unavailable. |
| 6 | MEDIUM | Reflex | `src/components/JevLabModal.tsx:236`, `src/components/ContentStudio.tsx:657`, `src/components/StudySetup.tsx:170-270`, `src/components/Dashboard.tsx:204` | Indigo/emerald gradients, repeated icon-heading-sentence mode tiles, and uppercase mono eyebrow labels above headings | Use solid surface tokens plus a single accent border; replace mode tiles with a compact named list and drop decorative eyebrow labels | These are generated-design tells rather than decisions tied to this legal study tool. |
| 7 | LOW | Reflex | `src/index.css:59` | `:focus-visible { outline: 2px solid #818cf8 }`, the generic indigo tech hue flagged by the check script | Record indigo as a deliberate extension of the documented CTA token in a focus-ring token, or move focus to the amber/yellow system already used for high contrast | The check WARN is real even though the current ring passes contrast. The decision needs to be explicit. |

## Considered but rejected

| Location | Candidate | Rejected because |
|---|---|---|
| `src/index.css:4-12`, `AGENTS.md:60` | Dark canvas and indigo CTA palette | Documented project tokens; primary text and indigo focus contrast pass. The issue is muted text and token bypass, not the palette itself. |
| `src/components/Navbar.tsx:145`, dialog overlays | Glassmorphism | `backdrop-blur` is used on a sticky nav and modal scrims, not frosted cards floating on a color field. |
| `src/components/ActivityRunner.tsx:856-907` | Missing keyboard shortcuts | Space, H, 1–4, 0–3 and Space-to-advance are implemented in source. Runtime behavior was not verified. |
| `src/index.css:25-55` | High-contrast mode as sufficient fix | It correctly raises muted text to `#cbd5e1`, but the default theme still fails; it is an opt-in escape, not the base state. |
| `src/components/SessionHeatMap.tsx:79-114` | Emoji copy | Heat-map indicators are CSS classes; the stars in the runner are a difficulty glyph, not decorative emoji in primary copy. |

## Verification

Passed:

- `node "<skill>/scripts/check.mjs" <project>`: **0 FAIL, 1 WARN across 2 files**; colors: 0 oklch, 22 hex. The WARN is finding 7.
- Manual WCAG contrast calculation from the actual class colors: `#64748b` on `#0c0f17` = 4.03:1, on `#121722` = 3.77:1; `#94a3b8` on those surfaces = 7.47:1 and 6.99:1.
- `npm run build`: succeeded; emitted the >500 kB chunk warning and a 1.9 MB server bundle cited in finding 5.
- Source inspection: `index.html`, `src/index.css`, `App.tsx`, `Navbar.tsx`, `StudySetup.tsx`, `Dashboard.tsx`, `ActivityRunner.tsx`, `OnboardingModal.tsx`, `AiChatbot.tsx`, `ItemBank.tsx`, `SessionHeatMap.tsx`, `useFocusTrap.ts`.

Not verified:

- The check script read only 2 files; **23 component files were not read**, so its clean result does not cover their styles. Component findings here come from source inspection and manual contrast math, not computed styles.
- No screenshot or rendered-page pass: `agent-browser` is not installed (`command not found`), so no desktop/mobile visual verification was performed.
- No 320 px, 200% zoom, RTL, screen-reader, or keyboard-walk interaction test. These remain verification gaps, not findings.
- No runtime speed or jank measurement.

## Post-fix resolution (2026-11-27)

- Finding 1 fixed systemically: `--muted-foreground: #94a3b8` and an unlayered `.text-slate-500` / placeholder override in `src/index.css` raise muted copy and placeholders to 6.99–7.47:1 on the dark surfaces. High contrast remains stronger via its `!important` rule.
- Finding 2 fixed systemically: the unlayered `:focus-visible` rule now applies a 2 px ring using `--focus-ring: #facc15`; high contrast uses 3 px. It wins over Tailwind's layered `focus:outline-none` rules.
- Finding 3 fixed in `src/components/Navbar.tsx`: `role="menu"` and all `role="menuitem"` were removed. Both “Más” toggles remain native buttons with `aria-expanded` and conditional `aria-controls` pointing at plain disclosure panels.
- Finding 4 fixed via an unlayered `input, select, textarea { font-size: 1rem }` rule below 640 px, so iOS Safari no longer auto-zooms form controls.
- Finding 7 resolved by replacing the indigo focus outline with the yellow focus token; the design check now reports zero WARN.
- Findings 5 and 6 remain: the client bundle still warns at 500 kB, and gradients / repeated mode tiles / eyebrow labels are unchanged.

Verified after the fixes: `npm run lint` clean; `npm test` 428/428 in 55 suites; `npm run build` OK with the existing chunk-size warning; design check 0 FAIL / 0 WARN (23 component files remain unread by the script). No rendered-page pass was possible because `agent-browser` is not installed.

## Verdict

**Needs changes.** All HIGH findings are addressed in source, but two MEDIUM findings remain and rendered verification is still missing.
