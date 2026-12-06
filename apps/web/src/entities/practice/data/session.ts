import { createMockCollection, isRecord, isStrings } from '@/shared/lib/data';
export interface IPracticeSession {
  id: string;
  userId: string;
  practiceId: string;
  signature: string;
  attemptId: string;
  startedAt: number;
  index: number;
  answers: string[];
  responses: { questionId: string; answer: string; correct: boolean | null }[];
  chosen: string;
  revealed: boolean;
  flipped: boolean;
  points: number;
  coefficient: number;
}
const isSession = (value: unknown): value is IPracticeSession =>
  isRecord(value) &&
  ['id', 'userId', 'practiceId', 'signature', 'attemptId', 'chosen'].every(
    (key) => typeof value[key] === 'string',
  ) &&
  ['startedAt', 'index', 'points', 'coefficient'].every(
    (key) => typeof value[key] === 'number' && Number.isFinite(value[key]),
  ) &&
  typeof value.revealed === 'boolean' &&
  typeof value.flipped === 'boolean' &&
  isStrings(value.answers) &&
  Array.isArray(value.responses) &&
  value.responses.every(
    (row) =>
      isRecord(row) &&
      typeof row.questionId === 'string' &&
      typeof row.answer === 'string' &&
      (row.correct === null || typeof row.correct === 'boolean'),
  );
export const sessionRepository = createMockCollection<IPracticeSession>(
  'unisreda.portal.v1.practice-session',
  [],
  isSession,
);
