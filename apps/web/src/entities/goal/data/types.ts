import type { ILocalizedText } from '@/shared/lib/data';
import { isRecord, isText } from '@/shared/lib/data';
export interface IGoal {
  id: string;
  studentId: string;
  courseId: string;
  title: string | ILocalizedText;
  day: string;
  done: boolean;
}
export const isGoal = (value: unknown): value is IGoal =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.studentId === 'string' &&
  typeof value.courseId === 'string' &&
  (typeof value.title === 'string' || isText(value.title)) &&
  typeof value.day === 'string' &&
  typeof value.done === 'boolean';
