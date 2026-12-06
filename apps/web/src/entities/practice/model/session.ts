import type { IPractice } from '../data/types';
import type { IPracticeSession } from '../data/session';
export const practiceSignature = (row: IPractice) =>
  JSON.stringify([row.kind, row.questions, row.cards, row.prompt, row.taskTemplate, row.minutes]);
export const resumableSession = (rows: IPracticeSession[], row: IPractice, userId: string) =>
  rows.find(
    (session) =>
      session.userId === userId &&
      session.practiceId === row.id &&
      session.signature === practiceSignature(row) &&
      session.index >= 0 &&
      session.index <
        (row.kind === 'quiz' || row.kind === 'exam'
          ? row.questions.length
          : row.kind === 'cards'
            ? row.cards.length
            : 1),
  );
