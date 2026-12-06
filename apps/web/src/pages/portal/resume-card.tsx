import { assignmentTitle, nextAssignment } from '@/entities/assignment';
import { LessonArtwork } from '@/entities/lesson';
import { readText } from '@/shared/lib/data';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Button, Grid, ResourceCard, Text } from '@/shared/ui';
import type { IPortalContext } from './types';
export const ResumeCard = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const last = ctx.data.learning.rows.find((row) => row.userId === ctx.identity.userId);
  const assignment = nextAssignment(
    ctx.data.assignment.rows,
    ctx.data.submission.rows,
    ctx.identity.userId,
  );
  const work =
    assignment &&
    ctx.data.submission.rows.find(
      (row) => row.assignmentId === assignment.id && row.studentId === ctx.identity.userId,
    );
  const collection =
    last?.kind === 'material'
      ? ctx.data.material.rows
      : last?.kind === 'lesson'
        ? ctx.data.lesson.rows
        : last?.kind === 'practice'
          ? ctx.data.practice.rows
          : ctx.data.assignment.rows;
  const target =
    last &&
    collection.find(
      (row) =>
        row.id === last.targetId &&
        (row.published || ('ownerId' in row && row.ownerId === ctx.identity.userId)) &&
        (!('studentAllowed' in row) || row.studentAllowed !== false),
    );
  const showLast = target && (!assignment || target.id !== assignment.id);
  const course = (id: string) =>
    readText(
      ctx.data.course.rows.find((row) => row.id === id)?.title ?? { ru: '', en: '' },
      locale,
    );
  if (!assignment && !target) return null;
  return (
    <Grid columns={assignment && showLast ? 2 : 1}>
      {assignment && (
        <ResourceCard
          onOpen={() => ctx.go('assignment', assignment.id, assignment.courseId)}
          emphasis
          metaInHeader
          visual={<LessonArtwork title={assignmentTitle(assignment, locale)} banner />}
          title={assignmentTitle(assignment, locale)}
          kind={<Text size="sm">{course(assignment.courseId)}</Text>}
          meta={
            <Badge tone="warning">
              {t(work?.status === 'revision' ? 'revision' : 'nearestDeadline')}
            </Badge>
          }
          footer={<Text size="sm">{formatDate(assignment.due, locale)}</Text>}
          actions={
            <Button
              tone="secondary"
              size="sm"
              trailingIcon="arrow"
              onClick={() => ctx.go('assignment', assignment.id, assignment.courseId)}
            >
              {t(work?.status === 'revision' ? 'reviseWork' : 'openAssignment')}
            </Button>
          }
        />
      )}
      {showLast && target && last && (
        <ResourceCard
          onOpen={() =>
            ctx.go(
              last.kind === 'practice' ? 'practice-run' : last.kind,
              last.targetId,
              last.courseId,
            )
          }
          title={
            'maxPoints' in target ? assignmentTitle(target, locale) : readText(target.title, locale)
          }
          meta={<Badge>{t('lastActivity')}</Badge>}
          metaInHeader
          visual={
            <LessonArtwork
              banner
              title={
                'maxPoints' in target
                  ? assignmentTitle(target, locale)
                  : readText(target.title, locale)
              }
              image={'coverImage' in target ? target.coverImage : undefined}
            />
          }
          footer={
            <Text size="sm" tone="muted">
              {course(last.courseId)}
            </Text>
          }
          actions={
            <Button
              tone={assignment ? 'secondary' : 'primary'}
              trailingIcon="arrow"
              onClick={() =>
                ctx.go(
                  last.kind === 'practice' ? 'practice-run' : last.kind,
                  last.targetId,
                  last.courseId,
                )
              }
            >
              {t('continue')}
            </Button>
          }
        />
      )}
    </Grid>
  );
};
