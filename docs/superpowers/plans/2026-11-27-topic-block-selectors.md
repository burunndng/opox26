# Grouped General/Específico Topic Selectors Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace five flat tema dropdowns with one reusable General/Específico grouped selector based on the approved design in `docs/superpowers/specs/2026-11-27-topic-block-selectors-design.md`.

**Architecture:** Add a pure ID classifier and a reusable React selector. The selector owns only the active block in local state; every existing caller keeps its current value and `onChange` contract. The Navbar label and all non-study-mode selectors remain unchanged.

**Tech Stack:** Vite 8, React 19, TypeScript, `node:test` via `tsx`, Zod/Express server untouched, no new dependencies.

## Global Constraints

- Node `>=22.5.0`; `npm install --legacy-peer-deps`.
- `npm run lint` is `tsc --noEmit` only; zero errors expected.
- `npm test` is `node:test` via `tsx`; current baseline before this plan is 428 tests / 55 suites / 39 `*.test.ts` files.
- `npm run build` runs Vite plus esbuild and must pass when runtime files change.
- No new dependencies, API routes, database schema changes, or migrations.
- UI copy stays Spanish; identifiers and code stay English.
- No full mock exams, no framework migration, no AI requirement.
- Local-first: never commit `data/oposilab.db` or backups.
- Generated content remains `draft` until human validation.
- Tests touching `server/db.ts` must call `isolateDataDir()` first; these tasks do not touch persistence.
- Existing `focus-visible` CSS from the checkup fix must remain in place.
- Use conventional commits with the trailer `Co-authored-by: CommandCodeBot <noreply@commandcode.ai>`.

---

## File Structure

- Create `src/utils/topicBlocks.ts`: pure block classification, split, and initial-block resolution.
- Create `src/components/TopicBlockSelect.tsx`: reusable block buttons plus native dropdown.
- Create `tests/topic-blocks.test.ts`: classifier, split, badge agreement, and initial-block tests.
- Create `tests/topic-block-selectors.test.ts`: static guard for the five wired selectors.
- Modify `src/utils/topicBadge.ts`: derive block/marker from the shared classifier.
- Modify `src/components/StudySetup.tsx`: study-scope selector.
- Modify `src/components/ItemBank.tsx`: topic filter with item counts.
- Modify `src/components/ErrorRepairStudio.tsx`: error filter with error counts.
- Modify `src/components/InterleavedBlockModal.tsx`: block scope.
- Modify `src/components/ContentStudio.tsx`: destination set topic plus `__new__` option and invalid initial value.
- Modify live docs and count guards: `README.md`, `AGENTS.md`, `CODEBASE.md`, `implementation_plan.md`, `docs/ACCEPTANCE.md`, `.opencode/agent/oposilab-guardian.md`, `.opencode/agent/oposilab-pm.md`, and a new `docs/sessions/2026-11-27-topic-block-selectors.md`.

---

### Task 1: Pure block classifier and badge alignment

**Files:**
- Create: `src/utils/topicBlocks.ts`
- Modify: `src/utils/topicBadge.ts`
- Test: `tests/topic-blocks.test.ts`

**Interfaces:**
- Consumes: `Topic` from `src/types.ts`.
- Produces: `classifyTopicBlock(topicId: string): TopicBlock`, `splitTopicsByBlock<T extends Pick<Topic, 'id'>>(topics: T[]): Record<TopicBlock, T[]>`, and `resolveTopicBlock(value: string, topics: Pick<Topic, 'id'>[]): TopicBlock`.

- [ ] **Step 1: Write the failing test**

Create `tests/topic-blocks.test.ts` with exactly this content:

```ts
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyTopicBlock,
  resolveTopicBlock,
  splitTopicsByBlock,
} from '../src/utils/topicBlocks.ts';
import { getTopicBadge } from '../src/utils/topicBadge.ts';

const seededIds = [
  'topic_seguridad_social_tema_7',
  'topic_constitucion_tema_1',
  'topic_seguridad_social_tema_3',
  'topic_seguridad_social_tema_8',
  'topic_tema15',
  'topic_seguridad_social_tema_8_ip',
  'topic_tema16',
  'topic_constitucion_tema_3',
  'topic_seguridad_social_tema_9',
  'topic_seguridad_social_tema_4',
  'topic_seguridad_social_tema_10',
  'topic_constitucion_tema_4',
  'topic_constitucion_tema_5',
  'topic_procedimiento_tema_17',
];

describe('topic blocks', () => {
  test('classifies all seeded topics into 7 general and 7 specific', () => {
    const general = seededIds.filter((id) => classifyTopicBlock(id) === 'general');
    const specific = seededIds.filter((id) => classifyTopicBlock(id) === 'especifico');
    assert.equal(general.length, 7);
    assert.equal(specific.length, 7);
    assert.deepEqual(general, [
      'topic_constitucion_tema_1',
      'topic_tema15',
      'topic_tema16',
      'topic_constitucion_tema_3',
      'topic_constitucion_tema_4',
      'topic_constitucion_tema_5',
      'topic_procedimiento_tema_17',
    ]);
    assert.deepEqual(specific, [
      'topic_seguridad_social_tema_7',
      'topic_seguridad_social_tema_3',
      'topic_seguridad_social_tema_8',
      'topic_seguridad_social_tema_8_ip',
      'topic_seguridad_social_tema_9',
      'topic_seguridad_social_tema_4',
      'topic_seguridad_social_tema_10',
    ]);
  });

  test('splits topics without duplicates and defaults custom IDs to general', () => {
    const topics = seededIds.map((id) => ({ id })).concat([{ id: 'mi_tema_custom' }]);
    const split = splitTopicsByBlock(topics);
    assert.equal(split.general.length, 8);
    assert.equal(split.especifico.length, 7);
    assert.equal(split.general.at(-1)?.id, 'mi_tema_custom');
    assert.equal(new Set([...split.general, ...split.especifico].map((t) => t.id)).size, 15);
  });

  test('badges agree with the classifier', () => {
    for (const id of seededIds) {
      const badge = getTopicBadge({ id });
      if (classifyTopicBlock(id) === 'especifico') {
        assert.equal(badge.block, 'Especifico', id);
        assert.equal(badge.marker, 'ES', id);
      } else {
        assert.equal(badge.block, undefined, id);
        assert.equal(badge.marker, '', id);
      }
    }
  });

  test('resolves the initial block from current value', () => {
    const topics = seededIds.map((id) => ({ id }));
    assert.equal(resolveTopicBlock('all', topics), 'general');
    assert.equal(resolveTopicBlock('__new__', topics), 'general');
    assert.equal(resolveTopicBlock('unknown-id', topics), 'general');
    assert.equal(resolveTopicBlock('topic_seguridad_social_tema_4', topics), 'especifico');
    assert.equal(resolveTopicBlock('topic_constitucion_tema_5', topics), 'general');
  });
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npx tsx --test tests/topic-blocks.test.ts`
Expected: FAIL with `Cannot find module '../src/utils/topicBlocks.ts'`.

- [ ] **Step 3: Create the classifier**

Create `src/utils/topicBlocks.ts` with exactly this content:

```ts
import type { Topic } from '../types.ts';

export type TopicBlock = 'general' | 'especifico';

export function classifyTopicBlock(topicId: string): TopicBlock {
  return topicId.startsWith('topic_seguridad_social_') ? 'especifico' : 'general';
}

export function splitTopicsByBlock<T extends Pick<Topic, 'id'>>(
  topics: T[],
): Record<TopicBlock, T[]> {
  return {
    general: topics.filter((topic) => classifyTopicBlock(topic.id) === 'general'),
    especifico: topics.filter((topic) => classifyTopicBlock(topic.id) === 'especifico'),
  };
}

export function resolveTopicBlock(
  value: string,
  topics: Pick<Topic, 'id'>[],
): TopicBlock {
  if (value === 'all' || value === '__new__') return 'general';
  const selected = topics.find((topic) => topic.id === value);
  return selected ? classifyTopicBlock(selected.id) : 'general';
}
```

- [ ] **Step 4: Align the badge helper**

Replace the whole contents of `src/utils/topicBadge.ts` with:

```ts
import type { Topic } from '../types';
import { classifyTopicBlock } from './topicBlocks.ts';

const TOPIC_SUBJECTS: Array<{ match: string; subject: string }> = [
  { match: 'seguridad_social_tema_3', subject: 'Seguridad Social' },
  { match: 'seguridad_social_tema_8', subject: 'Seguridad Social' },
  { match: 'seguridad_social_tema_7', subject: 'Seguridad Social' },
  { match: 'constitucion_tema_1', subject: 'Derecho Constitucional' },
  { match: 'tema15', subject: 'Derecho Administrativo' },
  { match: 'tema16', subject: 'Derecho Administrativo' },
];

export interface TopicBadge {
  subject: string;
  block?: 'Especifico';
  label: string;
  marker: string;
}

export function getTopicBadge(topic: Pick<Topic, 'id'> | null | undefined): TopicBadge {
  const id = topic?.id ?? '';
  const hit = TOPIC_SUBJECTS.find((entry) => id.includes(entry.match));
  const subject = hit?.subject ?? 'Temario';
  const block = classifyTopicBlock(id) === 'especifico' ? 'Especifico' : undefined;

  return {
    subject,
    block,
    label: block ? `${subject} · ${block}` : subject,
    marker: block === 'Especifico' ? 'ES' : '',
  };
}
```

- [ ] **Step 5: Run the focused test**

Run: `npx tsx --test tests/topic-blocks.test.ts`
Expected: PASS with 4 tests.

- [ ] **Step 6: Commit Task 1**

Run:

```bash
git add src/utils/topicBlocks.ts src/utils/topicBadge.ts tests/topic-blocks.test.ts
git commit -F - <<'EOF'
feat(ui): classify temas into General and Específico blocks

Co-authored-by: CommandCodeBot <noreply@commandcode.ai>
EOF
```

---

### Task 2: Reusable TopicBlockSelect component

**Files:**
- Create: `src/components/TopicBlockSelect.tsx`

**Interfaces:**
- Consumes: `Topic` from `src/types.ts` and the three helpers from Task 1.
- Produces: `TopicBlockSelect` and `TopicBlockSelectProps` used by Task 3.

- [ ] **Step 1: Create the component**

Create `src/components/TopicBlockSelect.tsx` with exactly this content:

```tsx
import React, { useEffect, useMemo, useState } from 'react';
import type { Topic } from '../types.ts';
import {
  classifyTopicBlock,
  resolveTopicBlock,
  splitTopicsByBlock,
  type TopicBlock,
} from '../utils/topicBlocks.ts';

export interface TopicBlockSelectProps {
  id: string;
  topics: Topic[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  allowAll?: boolean;
  allLabel?: string;
  formatTopicLabel?: (topic: Topic) => string;
  extraOption?: { value: string; label: string };
}

const BLOCKS: Array<{ id: TopicBlock; label: string }> = [
  { id: 'general', label: 'General' },
  { id: 'especifico', label: 'Específico' },
];

export const TopicBlockSelect: React.FC<TopicBlockSelectProps> = ({
  id,
  topics,
  value,
  onChange,
  label,
  allowAll = true,
  allLabel = 'Todos los temas',
  formatTopicLabel = (topic) => topic.name,
  extraOption,
}) => {
  const grouped = useMemo(() => splitTopicsByBlock(topics), [topics]);
  const [activeBlock, setActiveBlock] = useState<TopicBlock>(() =>
    resolveTopicBlock(value, topics),
  );

  useEffect(() => {
    setActiveBlock(resolveTopicBlock(value, topics));
  }, [value, topics]);

  const selectedTopic = topics.find((topic) => topic.id === value);
  const hiddenCurrent = !!selectedTopic && classifyTopicBlock(value) !== activeBlock;
  const invalidValue =
    value !== 'all' && !selectedTopic && (!extraOption || value !== extraOption.value);
  const visibleTopics = grouped[activeBlock];
  const disabled = topics.length === 0 && !extraOption;

  return (
    <div className="space-y-2">
      <div
        role="group"
        aria-label="Bloque del temario"
        className="grid grid-cols-2 gap-1 rounded-md border border-[#20293a] bg-[#0c0f17] p-1"
      >
        {BLOCKS.map((block) => (
          <button
            key={block.id}
            type="button"
            aria-pressed={activeBlock === block.id}
            onClick={() => setActiveBlock(block.id)}
            className={`px-3 py-1.5 rounded text-xs font-semibold transition border ${
              activeBlock === block.id
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-[#121722] border-[#20293a] text-slate-400 hover:text-slate-200'
            }`}
          >
            {block.label} ({grouped[block.id].length})
          </button>
        ))}
      </div>
      <select
        id={id}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="w-full bg-[#0c0f17] border border-[#20293a] rounded-md px-3 py-2.5 text-base sm:text-sm text-slate-100 cursor-pointer min-h-[44px]"
      >
        {hiddenCurrent && selectedTopic && (
          <option value={value} disabled>
            Selección actual: {formatTopicLabel(selectedTopic)}
          </option>
        )}
        {invalidValue && (
          <option value={value} disabled>
            Selección actual: {value}
          </option>
        )}
        {allowAll && <option value="all">{allLabel}</option>}
        {visibleTopics.map((topic) => (
          <option key={topic.id} value={topic.id}>
            {formatTopicLabel(topic)}
          </option>
        ))}
        {extraOption && <option value={extraOption.value}>{extraOption.label}</option>}
        {disabled && <option value="">Sin temas disponibles</option>}
      </select>
    </div>
  );
};
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`
Expected: clean, because the component is not yet imported anywhere.

- [ ] **Step 3: Commit Task 2**

Run:

```bash
git add src/components/TopicBlockSelect.tsx
git commit -F - <<'EOF'
feat(ui): add reusable General/Específico topic selector

Co-authored-by: CommandCodeBot <noreply@commandcode.ai>
EOF
```

---

### Task 3: Wire the five topic selectors

**Files:**
- Modify: `src/components/StudySetup.tsx`
- Modify: `src/components/ItemBank.tsx`
- Modify: `src/components/ErrorRepairStudio.tsx`
- Modify: `src/components/InterleavedBlockModal.tsx`
- Modify: `src/components/ContentStudio.tsx`
- Test: `tests/topic-block-selectors.test.ts`

**Interfaces:**
- Consumes: `TopicBlockSelect` from Task 2; existing local `value` and `onChange` contracts.
- Produces: five grouped selectors with unchanged downstream state.

- [ ] **Step 1: Write the failing wiring guard**

Create `tests/topic-block-selectors.test.ts` with exactly this content:

```ts
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const read = (path: string): string => readFileSync(new URL(path, root), 'utf8');

const selectorFiles = [
  'src/components/StudySetup.tsx',
  'src/components/ItemBank.tsx',
  'src/components/ErrorRepairStudio.tsx',
  'src/components/InterleavedBlockModal.tsx',
  'src/components/ContentStudio.tsx',
];

describe('grouped topic selector wiring', () => {
  test('five real topic selectors use TopicBlockSelect', () => {
    for (const file of selectorFiles) {
      const source = read(file);
      assert.match(source, /TopicBlockSelect/, file);
      assert.doesNotMatch(source, /topics\.map\(\(t\) =>/, file);
    }
  });

  test('badge helper shares the topic block classifier', () => {
    assert.match(read('src/utils/topicBadge.ts'), /classifyTopicBlock/);
  });
});
```

- [ ] **Step 2: Run the guard and verify it fails**

Run: `npx tsx --test tests/topic-block-selectors.test.ts`
Expected: FAIL on the first file without `TopicBlockSelect`.

- [ ] **Step 3: Wire StudySetup**

Add this import after `import type { Topic } from '../types.ts';`:

```tsx
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
```

Replace the `<label>` plus `<select>` block beginning at `src/components/StudySetup.tsx:132` and ending at `:149` with:

```tsx
        <div className="mt-4 pt-4 border-t border-[#20293a]/60">
          <TopicBlockSelect
            id="study-scope"
            topics={topics}
            value={selectedTopicId}
            onChange={onSelectTopic}
            label="Ámbito del test"
            allLabel="Todo el temario"
          />
        </div>
```

- [ ] **Step 4: Wire ItemBank**

Add this import after `import { useFocusTrap } from '../utils/useFocusTrap.ts';`:

```tsx
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
```

Replace the topic `<select>` at `src/components/ItemBank.tsx:180-195` with:

```tsx
          <TopicBlockSelect
            id="item-topic-filter"
            topics={topics}
            value={selectedTopicId}
            onChange={(value) => {
              setSelectedTopicId(value);
              setSelectedCluster('all');
            }}
            label="Filtrar por tema"
            allLabel="-- Todos los Temas --"
            formatTopicLabel={(topic) =>
              `${topic.name} (${items.filter((item) => item.topic_id === topic.id).length})`
            }
          />
```

- [ ] **Step 5: Wire ErrorRepairStudio**

Add this import after `import { useFocusTrap } from '../utils/useFocusTrap.ts';`:

```tsx
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
```

Replace the topic `<select>` at `src/components/ErrorRepairStudio.tsx:269-281` with:

```tsx
          <TopicBlockSelect
            id="error-topic-filter"
            topics={topics}
            value={selectedTopicId}
            onChange={setSelectedTopicId}
            label="Filtrar fallos por tema"
            allLabel="Todos los temas"
            formatTopicLabel={(topic) => `${topic.name} (${errorsByTopic.get(topic.id) ?? 0})`}
          />
```

- [ ] **Step 6: Wire InterleavedBlockModal**

Add this import after `import { useFocusTrap } from '../utils/useFocusTrap.ts';`:

```tsx
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
```

Replace the topic `<select>` at `src/components/InterleavedBlockModal.tsx:93-105` with:

```tsx
            <TopicBlockSelect
              id="interleaved-topic-scope"
              topics={topics}
              value={targetTopicId}
              onChange={setTargetTopicId}
              label="Alcance del bloque"
              allLabel="Todos los temas (entrenamiento global cruzado)"
            />
```

- [ ] **Step 7: Wire ContentStudio**

Add this import after `import { ConfirmDialog } from './ConfirmDialog.tsx';`:

```tsx
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
```

Replace the initial state at `src/components/ContentStudio.tsx:72-74` with:

```tsx
  const [selectedSetTopicId, setSelectedSetTopicId] = useState<string>(topics[0]?.id || '');
```

Replace the destination `<select>` at `src/components/ContentStudio.tsx:1344-1362` with:

```tsx
                    <TopicBlockSelect
                      id="content-set-topic"
                      topics={topics}
                      value={selectedSetTopicId}
                      onChange={(value) => {
                        if (value === '__new__') {
                          setIsCreatingNewTopic(true);
                        } else {
                          setSelectedSetTopicId(value);
                        }
                      }}
                      label="Tema destino del set"
                      allowAll={false}
                      extraOption={{ value: '__new__', label: '+ Crear Nuevo Tema...' }}
                    />
```

- [ ] **Step 8: Run focused tests and lint**

Run: `npx tsx --test tests/topic-block-selectors.test.ts && npm run lint`
Expected: both pass.

- [ ] **Step 9: Run full verification**

Run: `npm test`
Expected: PASS. Record the exact test and suite totals from output for Task 4.

- [ ] **Step 10: Commit Task 3**

Run:

```bash
git add src/components/StudySetup.tsx src/components/ItemBank.tsx src/components/ErrorRepairStudio.tsx src/components/InterleavedBlockModal.tsx src/components/ContentStudio.tsx tests/topic-block-selectors.test.ts
git commit -F - <<'EOF'
feat(ui): group all topic selectors by General and Específico

Co-authored-by: CommandCodeBot <noreply@commandcode.ai>
EOF
```

---

### Task 4: Docs, counts, and final verification

**Files:**
- Modify: `README.md`
- Modify: `AGENTS.md`
- Modify: `CODEBASE.md`
- Modify: `implementation_plan.md`
- Modify: `docs/ACCEPTANCE.md`
- Modify: `.opencode/agent/oposilab-guardian.md`
- Modify: `.opencode/agent/oposilab-pm.md`
- Create: `docs/sessions/2026-11-27-topic-block-selectors.md`

**Interfaces:**
- Consumes: exact totals from Task 3 Step 9.
- Produces: fresh doc claims that satisfy `tests/doc-freshness.test.ts` X1–X5.

- [ ] **Step 1: Sync live test counts**

Use the totals from Task 3 Step 9. Replace every live claim `428 pruebas / 55 suites`, `428/428 en 55 suites`, `428 tests / 55 suites`, and `39 archivos`/`39 *.test.ts` in the listed docs with the measured test total, suite total, and physical test-file count. Do not change historical figures in older `docs/sessions/` entries or `implementation_plan.md` §1.3–§1.23.

- [ ] **Step 2: Describe the new component**

In `CODEBASE.md`, add one line to the client module map:

```md
- `src/components/TopicBlockSelect.tsx` + `src/utils/topicBlocks.ts`: General/Específico grouped topic pickers; classification is by stable topic ID.
```

In `README.md`, add one sentence after the study-mode table explaining that topic selectors are grouped into General and Específico and that switching blocks preserves the selected tema.

- [ ] **Step 3: Add a plan section and session diary**

Append to `implementation_plan.md` as `### 1.24 Content/UX — grouped topic selectors (2026-11-27)` with: five selectors wired, 7/7 seeded split, shared classifier/badge, tests, and verification output. Update the §1 “Próximos pasos” pointer to the new diary.

Create `docs/sessions/2026-11-27-topic-block-selectors.md` with four bullets: Objetivo, Hecho, Verificado, Pendiente. Include the measured lint/test/build output and the commit hash from Task 3.

- [ ] **Step 4: Run the final verification loop**

Run:

```bash
npm run lint
npm test
npm run build
npx tsx --test tests/doc-freshness.test.ts tests/topic-blocks.test.ts tests/topic-block-selectors.test.ts
```

Expected: all pass; build may retain the non-blocking >500 kB chunk warning.

- [ ] **Step 5: Check git state**

Run: `git status --short`
Expected: only files in this task are modified plus the new session diary; `.superpowers/` remains untracked and is not staged.

- [ ] **Step 6: Commit Task 4**

Run:

```bash
git add README.md AGENTS.md CODEBASE.md implementation_plan.md docs/ACCEPTANCE.md .opencode/agent/oposilab-guardian.md .opencode/agent/oposilab-pm.md docs/sessions/2026-11-27-topic-block-selectors.md
git commit -F - <<'EOF'
docs: sync grouped topic selector implementation records

Co-authored-by: CommandCodeBot <noreply@commandcode.ai>
EOF
```

---

## Self-Review Checklist

- [x] Spec §2 scope: five selectors, no Navbar selector, no API/schema change.
- [x] Spec §3 classification: ID rule, 7/7 seeded split, custom ID fallback, badge sharing.
- [x] Spec §4 component: props, block buttons, native select, all option, extra option, hidden selection, invalid value.
- [x] Spec §5 selector configuration: all five callers have exact replacement code and labels.
- [x] Spec §6 data flow: no route/schema changes; callers keep state contracts.
- [x] Spec §7 edge cases: no topics, invalid value, hidden block, custom topic.
- [x] Spec §8 tests: pure classifier tests and static wiring guard.
- [x] Spec §9 docs: live docs and session diary included.
- [x] Spec §10 acceptance: every criterion has a task and verification step.
- [x] Placeholder scan: no TBD, TODO, “appropriate handling”, or unspecified “similar to” steps.
- [x] Type consistency: `TopicBlock`, `resolveTopicBlock`, `TopicBlockSelectProps`, and option names match across tasks.
