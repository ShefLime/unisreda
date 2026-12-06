import { nextAssignment } from '@/entities/assignment';
import { CourseTile } from '@/entities/course';
import type { ICourse } from '@/entities/course';
import { readText } from '@/shared/lib/data';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Progress, Text } from '@/shared/ui';
import { learningMetrics } from './learning-metrics';
import type { IPortalContext } from './types';
export const CourseSummaryCard = ({ ctx, course }: { ctx: IPortalContext; course: ICourse }) => {
  const { t, locale } = useLocale();
  const metric = learningMetrics(ctx, course.id);
  const next = nextAssignment(
    ctx.data.assignment.rows,
    ctx.data.submission.rows,
    ctx.identity.userId,
    course.id,
  );
  return (
    <CourseTile
      item={course}
      onOpen={() => ctx.go('course', 'overview', course.id)}
      meta={<Badge>{course.language}</Badge>}
      context={
        <Text tone="muted">
          {t('teacher')}:{' '}
          <Text as="span" strong>
            {readText(course.teacher, locale)}
          </Text>
        </Text>
      }
      footer={
        ctx.role === 'student' && (
          <Text size="sm">
            {next
              ? `${t('nearestDeadline')}: ${formatDate(next.due, locale)}`
              : `${t('completedActivities')}: ${metric.completion}%`}
          </Text>
        )
      }
    >
      {ctx.role === 'student' && (
        <>
          {next && (
            <Text size="sm" tone="muted">
              {t('completedActivities')}: {metric.completion}%
            </Text>
          )}
          <Progress value={metric.completion} label={t('completedActivities')} />
        </>
      )}
    </CourseTile>
  );
};
