import type { Topic } from '../types';
import { classifyTopicBlock } from './topicBlocks.ts';

const TOPIC_SUBJECTS: Array<{ match: string; subject: string }> = [
  { match: 'seguridad_social_', subject: 'Seguridad Social' },
  { match: 'constitucion_', subject: 'Derecho Constitucional' },
  { match: 'procedimiento_', subject: 'Derecho Administrativo' },
  { match: 'tema15', subject: 'Derecho Administrativo' },
  { match: 'tema16', subject: 'Derecho Administrativo' },
];

export interface TopicBadge {
  subject: string;
  block?: 'Específico';
  label: string;
  marker: string;
}

export function getTopicBadge(topic: Pick<Topic, 'id'> | null | undefined): TopicBadge {
  const id = topic?.id ?? '';
  const hit = TOPIC_SUBJECTS.find((entry) => id.includes(entry.match));
  const subject = hit?.subject ?? 'Temario';
  const block = classifyTopicBlock(id) === 'especifico' ? 'Específico' : undefined;

  return {
    subject,
    block,
    label: block ? `${subject} · ${block}` : subject,
    marker: block === 'Específico' ? 'ES' : '',
  };
}
