import { getLearningMetrics, getLearningTopics } from '@/entities/learning';
import type { ILearningSnapshot } from '@/entities/learning';
import type { IPortalContext } from './types';
export const learningSnapshot = (ctx: IPortalContext): ILearningSnapshot => ({
  courses: ctx.data.course.rows,
  practices: ctx.data.practice.rows.filter(
    (row) =>
      row.visibility !== 'personal' ||
      (ctx.role === 'student' && row.ownerId === ctx.identity.userId),
  ),
  attempts: ctx.data.attempt.rows,
  assignments: ctx.data.assignment.rows,
  submissions: ctx.data.submission.rows,
});
export const learningTopics = (ctx: IPortalContext, courseId: string) =>
  getLearningTopics(learningSnapshot(ctx), courseId);
export const learningMetrics = (
  ctx: IPortalContext,
  courseId: string,
  topicId?: string,
  studentId = ctx.identity.userId,
) => getLearningMetrics(learningSnapshot(ctx), courseId, studentId, topicId);
