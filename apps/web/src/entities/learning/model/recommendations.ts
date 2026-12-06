import type { ILearningSnapshot } from './types';
import { getLearningMetrics, getLearningTopics } from './progress';
export const averageLearningScores = (values: (number | undefined)[]) => {
  const known = values.filter((value): value is number => value !== undefined);
  return known.length
    ? Math.round(known.reduce((sum, value) => sum + value, 0) / known.length)
    : undefined;
};
export const getWeakTopics = (snapshot: ILearningSnapshot, studentId: string) =>
  snapshot.courses
    .filter((course) => course.published)
    .flatMap((course) =>
      getLearningTopics(snapshot, course.id).map((topic) => ({
        course,
        topic,
        metric: getLearningMetrics(snapshot, course.id, studentId, topic.id),
      })),
    )
    .filter((row) => row.metric.total === undefined || row.metric.total < 80)
    .sort((a, b) => (a.metric.total ?? 0) - (b.metric.total ?? 0));
export const getLearningWeek = (snapshot: ILearningSnapshot, studentId: string, now: number) => {
  const attempts = snapshot.attempts.filter(
    (row) =>
      row.studentId === studentId &&
      Date.parse(row.completedAt) >= now - 7 * 86400000 &&
      Date.parse(row.completedAt) <= now,
  );
  const total = attempts.reduce((sum, row) => sum + row.total, 0);
  return {
    minutes: Math.round(attempts.reduce((sum, row) => sum + (row.durationSeconds ?? 0), 0) / 60),
    tasks: total,
    practices: attempts.length,
    accuracy: total
      ? Math.round((100 * attempts.reduce((sum, row) => sum + row.score, 0)) / total)
      : undefined,
  };
};

export const getMasteryStatus = (value: number | undefined) =>
  value === undefined
    ? 'unseen'
    : value >= 80
      ? 'mastered'
      : value >= 60
        ? 'shaky'
        : 'needsPractice';
