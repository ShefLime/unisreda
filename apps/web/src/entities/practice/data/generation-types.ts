import type { IPractice } from './types';
export interface IPracticeSource {
  id: string;
  title: string;
  text: string;
  version: number;
}
export interface IPracticeGenerationRequest {
  courseId: string;
  topicId: string;
  title: string;
  language: string;
  policy: string;
  minutes: number;
  ownerId: string;
  personal: boolean;
  sources: IPracticeSource[];
  copy: {
    cloze: string;
    explanation: string;
    cards: string;
    task: string;
    mistakes: string;
    oral: string;
    exam: string;
    caseTitle: string;
    apply: string;
    findError: string;
    explainAloud: string;
  };
}
export interface IPracticeGenerationApi {
  quiz: (request: IPracticeGenerationRequest) => Promise<IPractice>;
  package: (request: IPracticeGenerationRequest) => Promise<IPractice[]>;
}
