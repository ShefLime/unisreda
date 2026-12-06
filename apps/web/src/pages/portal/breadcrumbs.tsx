import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Breadcrumbs } from '@/shared/ui';
import type { IBreadcrumb } from '@/shared/ui';
import { courseSection, courseSections } from './course-navigation';
import { routePath } from './route';
import type { IPortalContext } from './types';

export const PortalBreadcrumbs = ({
  ctx,
  title,
}: {
  ctx: IPortalContext;
  title?: string | undefined;
}) => {
  const { t, label, locale } = useLocale();
  const course = ctx.data.course.rows.find(
    (row) => row.id === ctx.courseId && (ctx.role === 'teacher' || row.published),
  );
  const section = courseSection(ctx.section, ctx.itemId);
  if (!course || !section) return null;
  const href = (section: string, itemId = '', courseId = ctx.courseId) =>
    `/portal#${routePath(ctx.role, section, courseId, itemId)}`;
  const items: IBreadcrumb[] = [{ label: t('courses'), href: href('courses', '', '') }];
  if (ctx.section !== 'course')
    items.push({ label: readText(course.title, locale), href: href('course', 'overview') });
  items.push({
    label: label(section),
    href: courseSections(ctx.role).includes(section) ? href('course', section) : href(section),
    current: ctx.section === 'course',
  });
  const room =
    ctx.section === 'room' ? ctx.data.room.rows.find((row) => row.id === ctx.itemId) : undefined;
  const assignment =
    ctx.section === 'assignment'
      ? ctx.data.assignment.rows.find((row) => row.id === ctx.itemId)
      : undefined;
  if (title)
    items.push({
      label: title,
      current: true,
      meta: assignment ? (
        <PolicySummary value={assignment.policy} compact />
      ) : room ? (
        <Badge icon="globe">
          {t(
            room.language === 'FR'
              ? 'languageFrench'
              : room.language === 'EN'
                ? 'languageEnglish'
                : 'languageRussian',
          )}
        </Badge>
      ) : undefined,
    });
  const back =
    ctx.section === 'material'
      ? () =>
          navigateBack(
            routePath(
              ctx.role,
              ctx.role === 'teacher' ? 'knowledge' : 'course',
              ctx.courseId,
              ctx.role === 'teacher' ? '' : 'materials',
            ),
          )
      : undefined;
  return (
    <Breadcrumbs label={t('navigationPath')} items={items} onBack={back} backLabel={t('back')} />
  );
};
import { PolicySummary } from '@/entities/assistant';
import { navigateBack } from '@/shared/lib/navigation';
