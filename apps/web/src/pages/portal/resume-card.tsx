import { assignmentTitle, nextAssignment, Deadline } from '@/entities/assignment';
import { LessonArtwork } from '@/entities/lesson';
import { readText } from '@/shared/lib/data';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Button, Grid, ResourceCard, Stack, Text } from '@/shared/ui';
import type { IPortalContext } from './types';
import { ActivityArtwork } from './activity-artwork';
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
  const targetFormat = target && 'kind' in target ? target.kind : 'quiz';
  const showLast = target && (!assignment || target.id !== assignment.id);
  const lastDate =
    target && 'due' in target
      ? target.due
      : target && 'date' in target
        ? target.date
        : last?.updatedAt;
  const lastDateLabel =
    target && 'due' in target ? 'due' : target && 'date' in target ? 'lessonDate' : 'lastOpened';
  const lastWork = ctx.data.submission.rows.find(
    (row) => row.assignmentId === target?.id && row.studentId === ctx.identity.userId,
  );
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
          stackFooter
          onOpen={() => ctx.go('assignment', assignment.id, assignment.courseId)}
          emphasis
          visual={<LessonArtwork title={assignmentTitle(assignment, locale)} />}
          title={assignmentTitle(assignment, locale)}
          kind={<Text size="sm">{course(assignment.courseId)}</Text>}
          meta={
            <Badge tone="warning">
              {t(work?.status === 'revision' ? 'revision' : 'nearestDeadline')}
            </Badge>
          }
          footer={
            <Stack compact>
              <Text size="sm" tone="muted">
                {t('due')}
              </Text>
              <Deadline value={assignment.due} />
            </Stack>
          }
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
          stackFooter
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
          kind={<Text size="sm">{course(last.courseId)}</Text>}
          visual={
            <ActivityArtwork
              kind={last.kind}
              courseId={last.courseId}
              format={targetFormat}
              sameTopic={Boolean(
                assignment &&
                assignmentTitle(assignment, locale) ===
                  ('maxPoints' in target
                    ? assignmentTitle(target, locale)
                    : readText(target.title, locale)),
              )}
              title={
                'maxPoints' in target
                  ? assignmentTitle(target, locale)
                  : readText(target.title, locale)
              }
              image={'coverImage' in target ? target.coverImage : undefined}
            />
          }
          footer={
            <Stack compact>
              <Text size="sm" tone="muted">
                {t(lastDateLabel)}
              </Text>
              {lastDate &&
                (target && 'due' in target ? (
                  <Deadline
                    value={lastDate}
                    active={!lastWork || ['draft', 'revision'].includes(lastWork.status)}
                  />
                ) : (
                  <Text size="sm">{formatDate(lastDate, locale)}</Text>
                ))}
            </Stack>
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
