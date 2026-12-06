import type { ILocalizedText } from '@/shared/lib/data';
import { isRecord, isText } from '@/shared/lib/data';
export interface IAssignment {
  topicId?: string;
  id: string;
  courseId: string;
  title: ILocalizedText;
  instructions: ILocalizedText;
  criteria: ILocalizedText;
  policy: string;
  maxPoints: number;
  due: string;
  published: boolean;
  quizId: string;
}
export const isAssignment = (value: unknown): value is IAssignment =>
  isRecord(value) &&
  (value.topicId === undefined || typeof value.topicId === 'string') &&
  typeof value.id === 'string' &&
  typeof value.courseId === 'string' &&
  isText(value.title) &&
  isText(value.instructions) &&
  isText(value.criteria) &&
  typeof value.policy === 'string' &&
  typeof value.maxPoints === 'number' &&
  typeof value.due === 'string' &&
  typeof value.published === 'boolean' &&
  typeof value.quizId === 'string';
