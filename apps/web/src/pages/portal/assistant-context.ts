import { courseSources } from './course-sources';
import { canAccessPractice } from '@/entities/practice';

import type { IAssistantContext } from '@/entities/assistant';
import { readText } from '@/shared/lib/data';
import { learningMetrics } from './learning-metrics';
import type { IPortalContext } from './types';
export const assistantContext = (
  ctx: IPortalContext,
  locale: 'ru' | 'en',
): IAssistantContext | undefined => {
  const course = ctx.data.course.rows.find((row) => row.id === ctx.courseId && row.published);
  if (!course) return undefined;
  const assignment = ctx.data.assignment.rows.find(
    (row) => row.id === ctx.itemId && row.courseId === course.id && row.published,
  );
  const practice = ctx.data.practice.rows.find(
    (row) =>
      row.id === ctx.itemId &&
      row.courseId === course.id &&
      canAccessPractice(row, 'student', ctx.identity.userId),
  );
  const lesson = ctx.data.lesson.rows.find(
    (row) => row.id === ctx.itemId && row.courseId === course.id && row.published,
  );
  const material = ctx.data.material.rows.find(
    (row) =>
      row.id === ctx.itemId &&
      row.courseId === course.id &&
      row.published &&
      row.studentAllowed !== false,
  );
  const topics = course.program?.flatMap((module) => module.topics) ?? [];
  const topic =
    topics.find(
      (row) => row.id === (assignment?.topicId ?? practice?.topicId ?? lesson?.topicId),
    ) ??
    topics.find((row) => lesson && row.lessonIds.includes(lesson.id)) ??
    topics.find(
      (row) =>
        practice &&
        ctx.data.lesson.rows.some(
          (link) =>
            link.courseId === course.id &&
            link.published &&
            link.practiceId === practice.id &&
            row.lessonIds.includes(link.id),
        ),
    ) ??
    topics.find(
      (row) =>
        material &&
        readText(row.title, locale) === readText(material.topic ?? material.title, locale),
    );
  const metric = learningMetrics(ctx, course.id, topic?.id);
  const practices = ctx.data.practice.rows.filter((row) => row.courseId === course.id);
  const attempts = ctx.data.attempt.rows.filter(
    (row) =>
      row.studentId === ctx.identity.userId &&
      practices.some((practice) => practice.id === row.practiceId),
  );
  const errors = attempts
    .flatMap((attempt) => {
      const practice = practices.find((row) => row.id === attempt.practiceId);
      if (!practice || (topic && practice.topicId !== topic.id)) return [];
      return (
        attempt.responses
          ?.filter((row) => row.correct === false)
          .map((row) => ({
            practiceId: practice.id,
            questionId: row.questionId,
            question: readText(
              practice.questions.find((question) => question.id === row.questionId)?.prompt ??
                practice.title,
              locale,
            ),
            answer: practice.questions.find((question) => question.id === row.questionId)?.options[
              Number(row.answer)
            ]
              ? readText(
                  practice.questions.find((question) => question.id === row.questionId)?.options[
                    Number(row.answer)
                  ] ?? practice.title,
                  locale,
                )
              : row.answer,
          })) ?? []
      );
    })
    .slice(-12);
  return {
    userId: ctx.identity.userId,
    courseId: course.id,
    courseTitle: readText(course.title, locale),
    topicId: topic?.id ?? '',
    topicTitle: topic ? readText(topic.title, locale) : '',
    assignmentId: assignment?.id ?? '',
    practiceId: practice?.id ?? '',
    activityId: assignment?.id ?? practice?.id ?? lesson?.id ?? material?.id ?? '',
    policy: assignment?.policy ?? practice?.policy ?? course.policy,
    locale,
    progress: {
      theory: metric.theory ?? null,
      application: metric.application ?? null,
      problems: metric.problems ?? null,
    },
    completedPracticeIds: [...new Set(attempts.map((row) => row.practiceId))],
    errors,
    sources: courseSources(ctx, course.id, locale, topic?.id),
  };
};
