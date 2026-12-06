export interface ILessonDraftRequest {
  courseId: string;
  topicId: string;
  title: string;
  duration: number;
  request: string;
  sources: { id: string; title: string; text: string }[];
}
export interface ILessonDraft {
  title: string;
  goals: string;
  plan: string;
  cases: string;
  questions: string;
  practiceSuggestion: string;
  materialIds: string[];
  duration: number;
  topicId: string;
}
export interface ILessonDraftApi {
  prepare: (request: ILessonDraftRequest) => Promise<ILessonDraft>;
}
export interface ILessonDraftCopy {
  goal: string;
  explore: string;
  discuss: string;
  apply: string;
  reflect: string;
  question: string;
  compare: string;
}
