import { isRecord, isText, isStrings } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface IGroup {
  id: string;
  title: ILocalizedText;
  courseIds: string[];
  studentIds: string[];
}
export const isGroup = (value: unknown): value is IGroup =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  isText(value.title) &&
  isStrings(value.courseIds) &&
  isStrings(value.studentIds);
