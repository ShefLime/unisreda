import { courseSources } from './course-sources';
import type { IPracticeGenerationRequest } from '@/entities/practice';

import type { IPortalContext } from './types';
export const practiceRequest = (
  ctx: IPortalContext,
  courseId: string,
  topicId: string,
  title: string,
  locale: 'ru' | 'en',
  copy: IPracticeGenerationRequest['copy'],
  minutes = 15,
): IPracticeGenerationRequest => {
  const course = ctx.data.course.rows.find((row) => row.id === courseId);
  return {
    courseId,
    topicId,
    title,
    language: locale.toUpperCase(),
    policy: course?.policy ?? 'study',
    minutes,
    ownerId: ctx.identity.userId,
    personal: false,
    copy,
    sources: courseSources(ctx, courseId, locale, topicId),
  };
};
