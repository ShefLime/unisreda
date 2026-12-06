export interface ISubmissionReviewRequest {
  answer: string;
  criteria: string;
  instructions: string;
  policy: string;
  sources: { id: string; title: string; text: string }[];
}
export interface ISubmissionReviewProposal {
  items: { criterion: string; excerpt: string; question: string }[];
  comment: string;
}
export interface ISubmissionReviewApi {
  prepare: (request: ISubmissionReviewRequest) => Promise<ISubmissionReviewProposal>;
}
export interface ISubmissionReviewCopy {
  check: string;
  found: string;
  missing: string;
  comment: string;
}
