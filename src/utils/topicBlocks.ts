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
