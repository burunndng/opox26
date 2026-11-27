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
