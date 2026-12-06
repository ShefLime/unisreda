import { getLearningInsights } from '@/entities/learning';
import { learningSnapshot } from './learning-metrics';
import type { IPortalContext } from './types';
export const learningInsights = (ctx: IPortalContext, groupId = '', streamId = '') => {
  const snapshot = learningSnapshot(ctx);
  return ctx.data.course.rows
    .filter((course) => !ctx.courseId || course.id === ctx.courseId)
    .flatMap((course) => {
      const groups = ctx.data.group.rows.filter(
        (group) => group.courseIds.includes(course.id) && (!groupId || group.id === groupId),
      );
      const members = ctx.data.participant.rows.filter(
        (row) =>
          groups.some((group) => group.studentIds.includes(row.id)) &&
          (!streamId || row.stream?.id === streamId),
      );
      return getLearningInsights(
        snapshot,
        members.map((row) => ({
          id: row.id,
          language: row.language,
          streamId: row.stream?.id ?? '',
        })),
        course.id,
      );
    });
};
