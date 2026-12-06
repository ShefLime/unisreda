import type { IPractice } from '../data/types';
export const canAccessPractice = (row: IPractice, role: string, userId: string): boolean =>
  row.visibility === 'personal'
    ? role === 'student' && row.ownerId === userId
    : role === 'teacher' || row.published;
export const practiceAttemptsLeft = (limit: number, count: number): number =>
  Math.max(0, limit - count);
