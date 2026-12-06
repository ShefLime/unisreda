import type { ILocalizedText } from '@/shared/lib/data';
import { isRecord, isText } from '@/shared/lib/data';
export interface ICourseTopic {
  id: string;
  title: ILocalizedText;
  lessonIds: string[];
}
export interface ICourseModule {
  id: string;
  title: ILocalizedText;
  topics: ICourseTopic[];
}
const isTopic = (value: unknown): value is ICourseTopic =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  isText(value.title) &&
  Array.isArray(value.lessonIds) &&
  value.lessonIds.every((id) => typeof id === 'string');
const isModule = (value: unknown): value is ICourseModule =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  isText(value.title) &&
  Array.isArray(value.topics) &&
  value.topics.every(isTopic);
export interface ICourse {
  coverImage?: string;
  coverStyle?: string;
  program?: ICourseModule[];
  id: string;
  title: ILocalizedText;
  description: ILocalizedText;
  teacher: ILocalizedText;
  language: string;
  policy: string;
  modules: ILocalizedText[];
  published: boolean;
}
export const isCourse = (value: unknown): value is ICourse =>
  isRecord(value) &&
  (value.coverImage === undefined || typeof value.coverImage === 'string') &&
  (value.coverStyle === undefined || typeof value.coverStyle === 'string') &&
  (value.program === undefined ||
    (Array.isArray(value.program) && value.program.every(isModule))) &&
  typeof value.id === 'string' &&
  isText(value.title) &&
  isText(value.description) &&
  isText(value.teacher) &&
  typeof value.language === 'string' &&
  typeof value.policy === 'string' &&
  Array.isArray(value.modules) &&
  value.modules.every(isText) &&
  typeof value.published === 'boolean';
