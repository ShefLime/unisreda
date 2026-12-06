import { isRecord, isText, isStrings } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface IPracticeQuestion {
  sourceId?: string;
  id: string;
  prompt: ILocalizedText;
  options: ILocalizedText[];
  correct: number;
  explanation: ILocalizedText;
}
const isQuestion = (value: unknown): value is IPracticeQuestion =>
  isRecord(value) &&
  (value.sourceId === undefined || typeof value.sourceId === 'string') &&
  typeof value.id === 'string' &&
  isText(value.prompt) &&
  Array.isArray(value.options) &&
  value.options.every(isText) &&
  typeof value.correct === 'number' &&
  isText(value.explanation);
export interface IPractice {
  focus?: string;
  sourceIds?: string[];
  ownerId?: string;
  visibility?: string;
  language?: string;
  topicId?: string;
  taskTemplate?: string;
  questions: IPracticeQuestion[];
  id: string;
  courseId: string;
  title: ILocalizedText;
  kind: string;
  policy: string;
  difficulty: string;
  minutes: number;
  attemptLimit: number;
  required: boolean;
  reveal: string;
  published: boolean;
  prompt: ILocalizedText;
  options: ILocalizedText[];
  correct: number;
  explanation: ILocalizedText;
  cards: ILocalizedText[];
}
export const isPractice = (value: unknown): value is IPractice =>
  isRecord(value) &&
  (value.focus === undefined || typeof value.focus === 'string') &&
  (value.sourceIds === undefined || isStrings(value.sourceIds)) &&
  (value.ownerId === undefined || typeof value.ownerId === 'string') &&
  (value.visibility === undefined ||
    value.visibility === 'personal' ||
    value.visibility === 'course') &&
  (value.language === undefined || typeof value.language === 'string') &&
  (value.topicId === undefined || typeof value.topicId === 'string') &&
  (value.taskTemplate === undefined || typeof value.taskTemplate === 'string') &&
  Array.isArray(value.questions) &&
  value.questions.every(isQuestion) &&
  typeof value.id === 'string' &&
  typeof value.courseId === 'string' &&
  isText(value.title) &&
  typeof value.kind === 'string' &&
  typeof value.policy === 'string' &&
  typeof value.difficulty === 'string' &&
  typeof value.minutes === 'number' &&
  typeof value.attemptLimit === 'number' &&
  typeof value.required === 'boolean' &&
  typeof value.reveal === 'string' &&
  typeof value.published === 'boolean' &&
  isText(value.prompt) &&
  Array.isArray(value.options) &&
  value.options.every(isText) &&
  typeof value.correct === 'number' &&
  isText(value.explanation) &&
  Array.isArray(value.cards) &&
  value.cards.every(isText);
