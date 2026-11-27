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
