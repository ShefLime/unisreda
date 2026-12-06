export interface ICourseSource {
  id: string;
  title: string;
  text: string;
  version: number;
}
export interface IAssistantContext {
  userId: string;
  courseId: string;
  courseTitle: string;
  topicId: string;
  topicTitle: string;
  assignmentId: string;
  practiceId: string;
  activityId: string;
  policy: string;
  locale: string;
  progress: { theory: number | null; application: number | null; problems: number | null };
  completedPracticeIds: string[];
  errors: { practiceId: string; questionId: string; question: string; answer: string }[];
  sources: ICourseSource[];
}
export interface IAssistantReference {
  id: string;
  title: string;
  version: number;
  quote: string;
}
export interface IAssistantReply {
  text: string;
  references: IAssistantReference[];
  decision: 'allowed' | 'blocked' | 'no-source';
}
export interface IAssistantRequest {
  context: IAssistantContext;
  action: string;
  prompt: string;
}
export interface IAssistantApi {
  reply: (request: IAssistantRequest) => Promise<IAssistantReply>;
}
export interface IAssistantCopy {
  noSource: string;
  denied: string;
  hint: string;
  question: string;
  checkDraft: string;
  missingEvidence: string;
  apply: string;
  revisitError: string;
}
