import type { IAssistantReference } from './context';
import { isRecord } from '@/shared/lib/data';
export interface IAssistantEvent {
  activityId?: string;
  practiceId?: string;
  topicId?: string;
  topicTitle?: string;
  action?: string;
  decision?: 'allowed' | 'blocked' | 'no-source';
  references?: IAssistantReference[];
  progress?: { theory: number | null; application: number | null; problems: number | null };
  id: string;
  studentId: string;
  courseId: string;
  assignmentId: string;
  kind: string;
  prompt: string;
  answer: string;
  sourceId: string;
  at: string;
  policy: string;
}
const isReference = (value: unknown) =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.title === 'string' &&
  typeof value.version === 'number' &&
  Number.isFinite(value.version) &&
  typeof value.quote === 'string';
const isProgress = (value: unknown) =>
  isRecord(value) &&
  ['theory', 'application', 'problems'].every(
    (key) => value[key] === null || (typeof value[key] === 'number' && Number.isFinite(value[key])),
  );
export const isAssistantEvent = (value: unknown): value is IAssistantEvent =>
  isRecord(value) &&
  ['activityId', 'practiceId', 'topicId', 'topicTitle', 'action'].every(
    (key) => value[key] === undefined || typeof value[key] === 'string',
  ) &&
  (value.decision === undefined ||
    value.decision === 'allowed' ||
    value.decision === 'blocked' ||
    value.decision === 'no-source') &&
  (value.references === undefined ||
    (Array.isArray(value.references) && value.references.every(isReference))) &&
  (value.progress === undefined || isProgress(value.progress)) &&
  typeof value.id === 'string' &&
  typeof value.studentId === 'string' &&
  typeof value.courseId === 'string' &&
  typeof value.assignmentId === 'string' &&
  typeof value.kind === 'string' &&
  typeof value.prompt === 'string' &&
  typeof value.answer === 'string' &&
  typeof value.sourceId === 'string' &&
  typeof value.at === 'string' &&
  typeof value.policy === 'string';
