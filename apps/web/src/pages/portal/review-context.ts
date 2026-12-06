import { createUiStore } from '@/shared/lib/store';
import type { IPortalContext } from './types';
import { readText } from '@/shared/lib/data';
import { assignmentTitle } from '@/entities/assignment';
export const reviewContext = createUiStore({
  scope: '',
  filter: 'submitted',
  courseId: '',
  search: '',
  order: new Array<string>(),
});
export const reviewOrigin = (ctx: IPortalContext) => {
  const current = reviewContext.get();
  return current.scope === ctx.identity.cacheScope
    ? current
    : {
        scope: ctx.identity.cacheScope,
        filter: 'submitted',
        courseId: ctx.courseId,
        search: '',
        order: new Array<string>(),
      };
};
export const reviewRows = (
  ctx: IPortalContext,
  status: string,
  courseId: string,
  search = '',
  locale: 'ru' | 'en' = 'ru',
) =>
  ctx.data.submission.rows
    .filter(
      (row) =>
        (status === 'all' || row.status === status) &&
        ctx.data.assignment.rows.some(
          (item) => item.id === row.assignmentId && (!courseId || item.courseId === courseId),
        ),
    )
    .filter((row) => {
      const student = ctx.data.participant.rows.find((item) => item.id === row.studentId);
      const assignment = ctx.data.assignment.rows.find((item) => item.id === row.assignmentId);
      return `${student ? readText(student.name, locale) : row.studentId} ${assignment ? assignmentTitle(assignment, locale) : ''}`
        .toLocaleLowerCase(locale)
        .includes(search.toLocaleLowerCase(locale).trim());
    })
    .sort((a, b) => a.updatedAt.localeCompare(b.updatedAt) || a.id.localeCompare(b.id));
