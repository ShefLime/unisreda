import type { IPortalContext } from './types';
export const assignmentQueue = (ctx: IPortalContext) =>
  ctx.data.assignment.rows
    .filter(
      (row) =>
        (!ctx.courseId || row.courseId === ctx.courseId) &&
        (ctx.role === 'teacher' || row.published),
    )
    .map((row) => {
      const work = ctx.data.submission.rows.find(
        (work) => work.assignmentId === row.id && work.studentId === ctx.identity.userId,
      );
      const state =
        ctx.role === 'teacher'
          ? row.published
            ? 'published'
            : 'draft'
          : (work?.status ?? 'notStarted');
      const actionable = !['submitted', 'accepted'].includes(state);
      return { row, work, state, actionable };
    })
    .sort(
      (a, b) =>
        Number(b.actionable) - Number(a.actionable) ||
        Number(b.state === 'revision') - Number(a.state === 'revision') ||
        a.row.due.localeCompare(b.row.due),
    );
