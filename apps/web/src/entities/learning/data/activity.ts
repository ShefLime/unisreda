import { isRecord, isText } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface ILearningActivity {
  id: string;
  userId: string;
  courseId: string;
  targetId: string;
  kind: string;
  title: ILocalizedText;
  updatedAt: string;
}
export const isLearningActivity = (value: unknown): value is ILearningActivity =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.userId === 'string' &&
  typeof value.courseId === 'string' &&
  typeof value.targetId === 'string' &&
  ['lesson', 'material', 'assignment', 'practice'].includes(String(value.kind)) &&
  isText(value.title) &&
  typeof value.updatedAt === 'string';
