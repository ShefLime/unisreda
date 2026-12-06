import { materialContent } from '@/entities/material';
import type { ICourseSource } from '@/entities/assistant';
import { readText } from '@/shared/lib/data';
import type { IPortalContext } from './types';
export const courseSources = (
  ctx: IPortalContext,
  courseId: string,
  locale: 'ru' | 'en',
  topicId?: string,
): ICourseSource[] => {
  const topic = ctx.data.course.rows
    .find((row) => row.id === courseId)
    ?.program?.flatMap((module) => module.topics)
    .find((row) => row.id === topicId);
  const materialIds = ctx.data.lesson.rows
    .filter(
      (row) =>
        row.courseId === courseId &&
        row.published &&
        (row.topicId === topicId || topic?.lessonIds.includes(row.id)),
    )
    .flatMap((row) => row.materialIds);
  return ctx.data.material.rows
    .filter(
      (row) =>
        row.courseId === courseId &&
        row.published &&
        row.studentAllowed !== false &&
        row.aiAllowed &&
        (!topicId ||
          materialIds.includes(row.id) ||
          (topic && readText(row.topic ?? row.title, locale) === readText(topic.title, locale))),
    )
    .map((row) => ({
      id: row.id,
      title: readText(row.title, locale),
      version: row.version,
      text: materialContent(row, locale.toUpperCase()),
    }))
    .filter((row) => row.text.trim());
};
