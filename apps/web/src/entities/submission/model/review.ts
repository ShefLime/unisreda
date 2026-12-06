import type { ISubmissionReviewApi, ISubmissionReviewCopy } from '../data/review';
export const submissionReviewAdapter = (copy: ISubmissionReviewCopy): ISubmissionReviewApi => ({
  prepare: async (request) => {
    const criteria = request.criteria
      .split(/\n+|;\s*/u)
      .map((text) => text.trim())
      .filter(Boolean);
    const sentences = request.answer.split(/(?<=[.!?])\s+|\n+/u);
    const items = criteria.map((criterion) => {
      const words = criterion.toLocaleLowerCase().match(/[\p{L}]{5,}/gu) ?? [];
      const excerpt =
        sentences.find((sentence) =>
          words.some((word) => sentence.toLocaleLowerCase().includes(word)),
        ) ?? '';
      return { criterion, excerpt, question: `${copy.check}: ${criterion}` };
    });
    return {
      items,
      comment: [
        copy.comment,
        ...items.map(
          (item) =>
            `${item.question}\n${item.excerpt ? `${copy.found}: ${item.excerpt}` : copy.missing}`,
        ),
      ].join('\n\n'),
    };
  },
});
