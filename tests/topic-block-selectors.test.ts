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
