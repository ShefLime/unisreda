import type { IKeyFact } from '@/shared/ui';
import { assignmentTitle, nextAssignment as getNextAssignment } from '@/entities/assignment';
import { nextLesson } from '@/entities/lesson';
import { PolicySummary } from '@/entities/assistant';
import { readText } from '@/shared/lib/data';
import { formatDate, useNow } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import {
  Badge,
  KeyFacts,
  Card,
  ContentSection,
  EmptyState,
  Grid,
  IconButton,
  ResourceCard,
  PersonIdentity,
  Row,
  Stack,
  Text,
} from '@/shared/ui';
import { CourseProgram } from './course-program';
import type { IPortalContext } from './types';
export const CourseOverview = ({ ctx }: { ctx: IPortalContext }) => {
  const now = useNow();
  const { t, locale } = useLocale();
  const row = ctx.data.course.rows.find(
    (row) => row.id === ctx.courseId && (ctx.role === 'teacher' || row.published),
  );
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const assignment = getNextAssignment(
    ctx.data.assignment.rows,
    ctx.data.submission.rows,
    ctx.identity.userId,
    row.id,
  );
  const lesson = nextLesson(
    ctx.data.lesson.rows.filter((item) => item.courseId === row.id),
    now,
  );
  const facts: IKeyFact[] = assignment
    ? [
        {
          label: t('due'),
          value: formatDate(assignment.due, locale),
          icon: 'calendar',
        },
        { label: t('maxPoints'), value: assignment.maxPoints, icon: 'chart' },
      ]
    : [];
  return (
    <Stack>
      <Row justify="between">
        <PersonIdentity prominent name={readText(row.teacher, locale)} detail={t('teacher')} />
        <Badge>{row.language}</Badge>
      </Row>
      <Text tone="muted">{readText(row.description, locale)}</Text>
      <Grid columns={2} align="start">
        <Card>
          <ContentSection title={t('program')}>
            <CourseProgram ctx={ctx} />
          </ContentSection>
        </Card>
        <Stack>
          {ctx.role === 'student' && assignment && (
            <ResourceCard
              onOpen={() => ctx.go('assignment', assignment.id, row.id)}
              title={assignmentTitle(assignment, locale)}
              kind={
                <Text size="sm" tone="muted">
                  {t('nearestDeadline')}
                </Text>
              }
              meta={<PolicySummary value={assignment.policy} compact />}
              footer={<KeyFacts compact items={facts} />}
              actions={
                <IconButton
                  icon="chevron"
                  label={`${t('openAssignment')}: ${assignmentTitle(assignment, locale)}`}
                  tooltip={t('open')}
                  onClick={() => ctx.go('assignment', assignment.id, row.id)}
                />
              }
            />
          )}
          {lesson ? (
            <ResourceCard
              onOpen={() => ctx.go('lesson', lesson.id, row.id)}
              title={readText(lesson.title, locale)}
              kind={
                <Text size="sm" tone="muted">
                  {t('nextLesson')}
                </Text>
              }
              footer={
                <Text size="sm" tone="muted">
                  {formatDate(lesson.date, locale)}
                </Text>
              }
              actions={
                <IconButton
                  icon="chevron"
                  label={`${t('openLesson')}: ${readText(lesson.title, locale)}`}
                  tooltip={t('open')}
                  onClick={() => ctx.go('lesson', lesson.id, row.id)}
                />
              }
            />
          ) : (
            <Card>
              <ContentSection title={t('nextLesson')}>
                <Text tone="muted">{t('empty')}</Text>
              </ContentSection>
            </Card>
          )}
        </Stack>
      </Grid>
    </Stack>
  );
};
