import { Deadline, nextAssignment } from '@/entities/assignment';
import { CourseTile } from '@/entities/course';
import type { ICourse } from '@/entities/course';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, IconButton, Progress, Stack, Text } from '@/shared/ui';
import { useState } from 'react';
import { CourseCoverDialog } from './course-cover-dialog';
import { learningMetrics } from './learning-metrics';
import type { IPortalContext } from './types';
export const CourseSummaryCard = ({ ctx, course }: { ctx: IPortalContext; course: ICourse }) => {
  const { t, locale } = useLocale();
  const [editingCover, setEditingCover] = useState(false);
  const metric = learningMetrics(ctx, course.id);
  const next = nextAssignment(
    ctx.data.assignment.rows,
    ctx.data.submission.rows,
    ctx.identity.userId,
    course.id,
  );
  return (
    <>
      <CourseTile
        item={course}
        onOpen={() => ctx.go('course', 'overview', course.id)}
        meta={<Badge>{course.language}</Badge>}
        actions={
          ctx.role === 'teacher' ? (
            <IconButton icon="edit" label={t('editCover')} onClick={() => setEditingCover(true)} />
          ) : undefined
        }
        context={
          <Text tone="muted">
            {t('teacher')}:{' '}
            <Text as="span" strong>
              {readText(course.teacher, locale)}
            </Text>
          </Text>
        }
        footer={
          ctx.role === 'student' &&
          next && (
            <Stack compact>
              <Text size="sm" tone="muted">
                {t('nearestDeadline')}
              </Text>
              <Deadline value={next.due} />
            </Stack>
          )
        }
        footerDetails={
          ctx.role === 'student' && (
            <Stack compact>
              <Text size="sm" tone="muted">
                {t('completedActivities')}: {metric.completion}%
              </Text>
              <Progress value={metric.completion} label={t('completedActivities')} />
            </Stack>
          )
        }
      />
      {editingCover && (
        <CourseCoverDialog ctx={ctx} course={course} onClose={() => setEditingCover(false)} />
      )}
    </>
  );
};
