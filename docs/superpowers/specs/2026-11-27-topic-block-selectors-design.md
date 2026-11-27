# Design — grouped General/Específico topic selectors

**Date:** 2026-11-27
**Status:** approved design, awaiting implementation plan
**Owner decisions:** block tabs (option C), keep the current topic selection when switching tabs, classify by stable topic ID, apply the grouping to all real topic selectors.
**Repository:** `oposilab-mcq-trainer`

## 1. Problem

The exam has two parts, General and Específico, and both number their temas from 1 upward. The app currently presents a single flat lista of 14 temas in its topic dropdowns, and `getTopicBadge` only recognises six IDs. That hides the exam structure and mislabels several topics.

This change groups topic pickers into two blocks. It is presentation and selection organisation only: no new study mode, no combined General+Específico scope, and no API or database schema change.

## 2. Scope

In scope:

- A shared pure classifier for General vs Específico.
- A reusable `TopicBlockSelect` UI component with two block buttons and one tema dropdown.
- Conversion of the five real topic selectors:
  1. `StudySetup.tsx`: study scope.
  2. `ItemBank.tsx`: topic filter.
  3. `ErrorRepairStudio.tsx`: error filter.
  4. `InterleavedBlockModal.tsx`: block scope.
  5. `ContentStudio.tsx`: destination topic for a generated set.
- Reuse of the classifier by `getTopicBadge`.
- Tests and live-document count sync.

Out of scope:

- The passive Navbar topic label; it stays a label, not a selector.
- Item type, cluster, pair, model, and number-sort selects; they are not topic selectors.
- User-created topic metadata changes, migrations, or a third "unknown" block.
- Changing how `selectedTopicId`, item filters, session launching, or Content Studio saving consume the selected value.

## 3. Classification

Add `src/utils/topicBlocks.ts`:

```ts
export type TopicBlock = 'general' | 'especifico';

export function classifyTopicBlock(topicId: string): TopicBlock;
export function splitTopicsByBlock<T extends { id: string }>(topics: T[]): {
  general: T[];
  especifico: T[];
};
```

Rules:

- IDs starting with `topic_seguridad_social_` are **Específico**, including `topic_seguridad_social_tema_7` (Régimen General).
- Every other ID is **General**: `topic_constitucion_*`, `topic_tema15`, `topic_tema16`, `topic_procedimiento_tema_17`, and custom IDs.
- Unknown/custom IDs default to General rather than causing an empty list or exception.
- The seeded bank splits 7/7.

`getTopicBadge` derives its existing `block`/`marker` fields from `classifyTopicBlock`. It keeps its current subject labels; only block ownership comes from the shared helper.

## 4. Component

Add `src/components/TopicBlockSelect.tsx`.

Props:

```ts
interface TopicBlockSelectProps {
  id: string;
  topics: Topic[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  allowAll?: boolean;              // default true
  allLabel?: string;               // default "Todos los temas"
  formatTopicLabel?: (topic: Topic) => string;
  extraOption?: { value: string; label: string };
}
```

Rendering:

- A `role="group"` labelled "Bloque del temario" containing two native buttons, General and Específico. Each uses `aria-pressed`, not `role="tab"`, so no tablist keyboard contract is promised.
- One native `<select>` with the chosen `label` as its accessible name.
- The active block's topics only, with the caller's `formatTopicLabel` applied when provided.
- An `all` option when `allowAll !== false`, selected when `value === 'all'`.
- A caller-provided extra option, used for `__new__` in Content Studio.
- Initial active block derives from `value`; external changes to a topic ID update it. Clicking a block button changes only the local active block and never calls `onChange`.
- If `value` is a topic in the hidden block, render one disabled option labelled `Selección actual: <topic name>` so the visible control does not imply the scope changed. Switching tabs preserves the selection.

Accessibility:

- Keyboard focus stays on the block button after activation.
- The select keeps a real label from `label`.
- No emoji in option labels; the existing Interleaved Block "🌐" prefix is removed.

## 5. Selector-specific configuration

| Surface | `allowAll` | All label | Topic label |
|---|---:|---|---|
| StudySetup | true | `Todo el temario` | `topic.name` |
| ItemBank | true | `-- Todos los Temas --` | `name (item count)` |
| ErrorRepairStudio | true | `Todos los temas` | `name (error count)` |
| InterleavedBlockModal | true | `Todos los temas (entrenamiento global cruzado)` | `topic.name` |
| ContentStudio | false | n/a | `topic.name`; extra option `+ Crear Nuevo Tema...` |

Existing local side effects remain in the callers: ItemBank still resets `selectedCluster` when the topic changes; Content Studio still toggles `isCreatingNewTopic` for `__new__`.

## 6. Data flow

No route or schema changes. `TopicBlockSelect` receives the same `topics` array and calls the same `onChange` as the replaced `<select>`. The block buttons are local UI state; only the dropdown writes a value.

## 7. Error handling and edge cases

- No topics: render the block buttons and a disabled select with "Sin temas disponibles"; do not crash.
- Invalid `value` (not present in `topics` and not `all`/an extra option): render a disabled `Selección actual: <value>` option so the control does not silently display a different topic. The caller's existing state remains authoritative.
- Unknown/custom topic ID that is present in `topics`: classify as General and render its normal topic option.
- Value in hidden block: pinned current-selection option as described above.
- Newly created custom topics appear in General until their ID is changed; no metadata migration.

## 8. Tests

Add `tests/topic-blocks.test.ts`:

- All 14 seeded IDs classify into the expected block; exact seeded split is 7/7.
- Representative custom IDs default to General.
- `splitTopicsByBlock` preserves each object and does not duplicate items.

Add `tests/topic-block-selectors.test.ts`:

- Static guard that the five listed component files import and render `TopicBlockSelect`.
- Static guard that `getTopicBadge` imports `classifyTopicBlock`.

Update `tests/doc-freshness.test.ts` claims if the physical test-file count changes. Run `npm run lint`, `npm test`, and `npm run build`.

## 9. Documentation

After implementation, sync all live count claims in `README.md`, `docs/ACCEPTANCE.md`, `AGENTS.md`, both guarded agent briefs, and `CODEBASE.md` if the total changes. Add a `docs/sessions/` diary entry and update the `implementation_plan.md` §1 next-step pointer. Do not rewrite historical figures in older diaries or audit reports.

## 10. Acceptance criteria

- Five real topic selectors show General/Específico tabs and a dropdown.
- All seeded topics appear exactly once in the correct block.
- Switching tabs does not call `onChange` or alter study scope.
- A selection in the hidden block remains visible as the current selection.
- Badges and dropdowns agree on General vs Específico.
- Keyboard users can operate the controls and the dropdown has an accessible name.
- `npm run lint`, `npm test`, and `npm run build` pass with docs synced.
