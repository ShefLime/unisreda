export const practiceTopicKey = (courseId: string, topicId: string): string =>
  JSON.stringify([courseId, topicId]);
