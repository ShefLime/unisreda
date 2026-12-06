import { isSubmissionDisclosure } from './disclosure';
import type { ISubmissionDisclosure } from './disclosure';
import { isRecord, isStrings } from '@/shared/lib/data';
export interface ISubmission {
  disclosure?: ISubmissionDisclosure;
  id: string;
  assignmentId: string;
  studentId: string;
  answer: string;
  selfAssessment: string;
  status: string;
  feedback: string;
  grade: number;
  attempt: number;
  updatedAt: string;
  history: string[];
  fileName: string;
  fileData: string;
}
export const isSubmission = (value: unknown): value is ISubmission =>
  isRecord(value) &&
  (value.disclosure === undefined || isSubmissionDisclosure(value.disclosure)) &&
  typeof value.id === 'string' &&
  typeof value.assignmentId === 'string' &&
  typeof value.studentId === 'string' &&
  typeof value.answer === 'string' &&
  typeof value.selfAssessment === 'string' &&
  typeof value.status === 'string' &&
  typeof value.feedback === 'string' &&
  typeof value.grade === 'number' &&
  typeof value.attempt === 'number' &&
  typeof value.updatedAt === 'string' &&
  isStrings(value.history) &&
  typeof value.fileName === 'string' &&
  typeof value.fileData === 'string';
