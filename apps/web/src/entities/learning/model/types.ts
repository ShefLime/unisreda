import type { ILocalizedText } from '@/shared/lib/data';
export interface ILearningTopic {
  id: string;
  title: ILocalizedText;
}
export interface ILearningCourse {
  id: string;
  title: ILocalizedText;
  published: boolean;
  program?: { topics: ILearningTopic[] }[];
}
export interface ILearningPractice {
  id: string;
  courseId: string;
  topicId?: string;
  kind: string;
  published: boolean;
  ownerId?: string;
  visibility?: string;
}
export interface ILearningAnswer {
  questionId: string;
  answer: string;
  correct: boolean | null;
}
export interface ILearningAttempt {
  durationSeconds?: number;
  id: string;
  practiceId: string;
  studentId: string;
  score: number;
  total: number;
  completedAt: string;
  responses?: ILearningAnswer[];
}
export interface ILearningAssignment {
  id: string;
  courseId: string;
  topicId?: string;
  published: boolean;
  maxPoints: number;
}
export interface ILearningSubmission {
  assignmentId: string;
  studentId: string;
  status: string;
  grade: number;
}
export interface ILearningSnapshot {
  courses: ILearningCourse[];
  practices: ILearningPractice[];
  attempts: ILearningAttempt[];
  assignments: ILearningAssignment[];
  submissions: ILearningSubmission[];
}
