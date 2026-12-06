import { isRecord, isStrings } from '@/shared/lib/data';
export interface IAttemptResponse {
  questionId: string;
  answer: string;
  correct: boolean | null;
}
const isResponse = (value: unknown): value is IAttemptResponse =>
  isRecord(value) &&
  typeof value.questionId === 'string' &&
  typeof value.answer === 'string' &&
  (typeof value.correct === 'boolean' || value.correct === null);
export interface IAttempt {
  responses?: IAttemptResponse[];
  durationSeconds?: number;
  id: string;
  practiceId: string;
  studentId: string;
  answers: string[];
  score: number;
  total: number;
  completedAt: string;
}
export const isAttempt = (value: unknown): value is IAttempt =>
  isRecord(value) &&
  (value.responses === undefined ||
    (Array.isArray(value.responses) && value.responses.every(isResponse))) &&
  typeof value.id === 'string' &&
  typeof value.practiceId === 'string' &&
  typeof value.studentId === 'string' &&
  isStrings(value.answers) &&
  typeof value.score === 'number' &&
  typeof value.total === 'number' &&
  typeof value.completedAt === 'string';
