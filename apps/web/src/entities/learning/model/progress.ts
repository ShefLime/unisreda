import type { ILearningSnapshot, ILearningTopic } from './types';
export const getLearningTopics = (
  snapshot: ILearningSnapshot,
  courseId: string,
): ILearningTopic[] => {
  const course = snapshot.courses.find((row) => row.id === courseId);
  const topics = course?.program?.flatMap((module) => module.topics) ?? [];
  const hasGeneral = [...snapshot.practices, ...snapshot.assignments].some(
    (row) =>
      row.courseId === courseId &&
      row.published &&
      (!('visibility' in row) || row.visibility !== 'personal') &&
      (!row.topicId || !topics.some((topic) => topic.id === row.topicId)),
  );
  return [
    ...topics,
    ...(course && (hasGeneral || !topics.length) ? [{ id: '', title: course.title }] : []),
  ];
};
export const getLearningMetrics = (
  snapshot: ILearningSnapshot,
  courseId: string,
  studentId: string,
  topicId?: string,
) => {
  const knownTopics =
    snapshot.courses
      .find((row) => row.id === courseId)
      ?.program?.flatMap((module) => module.topics.map((topic) => topic.id)) ?? [];
  const inTopic = (row: { topicId?: string }) =>
    topicId === undefined ||
    (topicId ? row.topicId === topicId : !row.topicId || !knownTopics.includes(row.topicId));
  const practices = snapshot.practices.filter(
    (row) =>
      row.courseId === courseId &&
      (row.visibility === 'personal' ? row.ownerId === studentId : row.published) &&
      inTopic(row),
  );
  const assignments = snapshot.assignments.filter(
    (row) => row.courseId === courseId && row.published && inTopic(row),
  );
  const attempts = snapshot.attempts.filter(
    (row) =>
      row.studentId === studentId && practices.some((practice) => practice.id === row.practiceId),
  );
  const latest = practices.flatMap((practice) => {
    const attempt = attempts
      .filter((row) => row.practiceId === practice.id)
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt))[0];
    return attempt ? [{ practice, attempt }] : [];
  });
  const average = (values: number[]) =>
    values.length
      ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
      : undefined;
  const formatScore = (kinds: string[]) =>
    average(
      latest
        .filter(({ practice }) => kinds.includes(practice.kind))
        .map(({ attempt }) => (100 * attempt.score) / Math.max(attempt.total, 1)),
    );
  const works = snapshot.submissions.filter(
    (row) =>
      row.studentId === studentId &&
      row.status === 'accepted' &&
      assignments.some((assignment) => assignment.id === row.assignmentId),
  );
  const theory = formatScore(['quiz', 'exam', 'cards']);
  const application = formatScore(['task', 'mistakes', 'oral']);
  const problems = average(
    works.map(
      (work) =>
        (100 * work.grade) /
        Math.max(assignments.find((row) => row.id === work.assignmentId)?.maxPoints ?? 1, 1),
    ),
  );
  const known = [theory, application, problems].filter(
    (value): value is number => value !== undefined,
  );
  const total = average(known);
  const activityCount = practices.length + assignments.length;
  return {
    theory,
    application,
    problems,
    total,
    attempts,
    completion: activityCount
      ? Math.round((100 * (latest.length + works.length)) / activityCount)
      : 0,
  };
};
