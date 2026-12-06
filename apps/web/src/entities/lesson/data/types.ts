import { isRecord, isText, isStrings } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface ILesson {
  coverImage?: string;
  cases?: ILocalizedText;
  questions?: ILocalizedText;
  practiceSuggestion?: ILocalizedText;
  topicId?: string;
  id: string;
  courseId: string;
  title: ILocalizedText;
  goals: ILocalizedText;
  plan: ILocalizedText;
  materialIds: string[];
  duration: number;
  published: boolean;
  practiceId: string;
  meetingUrl: string;
  date: string;
}
export const isLesson = (value: unknown): value is ILesson =>
  isRecord(value) &&
  (value.coverImage === undefined || typeof value.coverImage === 'string') &&
  (value.cases === undefined || isText(value.cases)) &&
  (value.questions === undefined || isText(value.questions)) &&
  (value.practiceSuggestion === undefined || isText(value.practiceSuggestion)) &&
  (value.topicId === undefined || typeof value.topicId === 'string') &&
  typeof value.id === 'string' &&
  typeof value.courseId === 'string' &&
  isText(value.title) &&
  isText(value.goals) &&
  isText(value.plan) &&
  isStrings(value.materialIds) &&
  typeof value.duration === 'number' &&
  typeof value.published === 'boolean' &&
  typeof value.practiceId === 'string' &&
  typeof value.meetingUrl === 'string' &&
  typeof value.date === 'string';
