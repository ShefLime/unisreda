import type { ILearningSnapshot, ILearningTopic } from './types';
import { getLearningMetrics, getLearningTopics } from './progress';
export interface ILearningMember {
  id: string;
  language: string;
  streamId: string;
}
export interface IRepeatedError {
  studentId: string;
  practiceId: string;
  questionId: string;
  count: number;
}
export interface ILearningInsight {
  courseId: string;
  topic: ILearningTopic;
  observedStudents: number;
  studentCount: number;
  theory: number | undefined;
  application: number | undefined;
  problems: number | undefined;
  errors: number;
  attemptCount: number;
  repeated: IRepeatedError[];
  supportStudents: string[];
  languageGaps: { language: string; accuracy: number; attempts: number }[];
  streams: { id: string; students: number; accuracy: number | undefined }[];
  reason: 'repeated-error' | 'application' | 'language' | 'practice' | 'unseen';
}
const average = (values: (number | undefined)[]) => {
  const known = values.filter((value): value is number => value !== undefined);
  return known.length
    ? Math.round(known.reduce((sum, value) => sum + value, 0) / known.length)
    : undefined;
};
export const getLearningInsights = (
  snapshot: ILearningSnapshot,
  members: ILearningMember[],
  courseId?: string,
): ILearningInsight[] =>
  snapshot.courses
    .filter((course) => course.published && (!courseId || course.id === courseId))
    .flatMap((course) =>
      getLearningTopics(snapshot, course.id).map((topic) => {
        const topicIds =
          course.program?.flatMap((module) => module.topics.map((topic) => topic.id)) ?? [];
        const practices = snapshot.practices.filter(
          (row) =>
            row.courseId === course.id &&
            row.published &&
            row.visibility !== 'personal' &&
            (topic.id ? row.topicId === topic.id : !row.topicId || !topicIds.includes(row.topicId)),
        );
        const attempts = snapshot.attempts.filter(
          (row) =>
            practices.some((practice) => practice.id === row.practiceId) &&
            members.some((member) => member.id === row.studentId),
        );
        const failures = new Map<string, IRepeatedError>();
        let errors = 0;
        for (const attempt of attempts) {
          errors += attempt.responses
            ? attempt.responses.filter((row) => row.correct === false).length
            : Math.max(0, attempt.total - attempt.score);
          const seen = new Set<string>();
          for (const response of attempt.responses ?? []) {
            if (response.correct !== false || seen.has(response.questionId)) continue;
            seen.add(response.questionId);
            const key = `${attempt.studentId}/${attempt.practiceId}/${response.questionId}`;
            const old = failures.get(key);
            failures.set(key, {
              studentId: attempt.studentId,
              practiceId: attempt.practiceId,
              questionId: response.questionId,
              count: (old?.count ?? 0) + 1,
            });
          }
        }
        const repeated = [...failures.values()].filter((row) => row.count >= 2);
        const metrics = members.map((member) => ({
          member,
          metric: getLearningMetrics(
            {
              ...snapshot,
              practices: snapshot.practices.filter((row) => row.visibility !== 'personal'),
            },
            course.id,
            member.id,
            topic.id,
          ),
        }));
        const observed = metrics.filter(({ metric }) => metric.total !== undefined);
        const theory = average(metrics.map(({ metric }) => metric.theory));
        const application = average(metrics.map(({ metric }) => metric.application));
        const languageGaps = [...new Set(members.map((row) => row.language))].flatMap(
          (language) => {
            const rows = attempts.filter((attempt) =>
              members.some(
                (member) => member.id === attempt.studentId && member.language === language,
              ),
            );
            const total = rows.reduce((sum, row) => sum + row.total, 0);
            return total
              ? [
                  {
                    language,
                    accuracy: Math.round(
                      (100 * rows.reduce((sum, row) => sum + row.score, 0)) / total,
                    ),
                    attempts: rows.length,
                  },
                ]
              : [];
          },
        );
        const streams = [...new Set(members.map((row) => row.streamId))].map((id) => {
          const students = metrics.filter(({ member }) => member.streamId === id);
          return {
            id,
            students: students.length,
            accuracy: average(students.map(({ metric }) => metric.total)),
          };
        });
        const reason = repeated.length
          ? 'repeated-error'
          : theory !== undefined && theory >= 70 && application !== undefined && application < 60
            ? 'application'
            : languageGaps.some((row) => row.attempts >= 2 && row.accuracy < 60)
              ? 'language'
              : observed.length
                ? 'practice'
                : 'unseen';
        return {
          courseId: course.id,
          topic,
          observedStudents: observed.length,
          studentCount: members.length,
          theory,
          application,
          problems: average(metrics.map(({ metric }) => metric.problems)),
          errors,
          attemptCount: attempts.length,
          repeated,
          supportStudents: [
            ...new Set([
              ...observed
                .filter(({ metric }) => (metric.total ?? 100) < 60)
                .map(({ member }) => member.id),
              ...repeated.map((row) => row.studentId),
            ]),
          ],
          languageGaps,
          streams,
          reason,
        };
      }),
    );
