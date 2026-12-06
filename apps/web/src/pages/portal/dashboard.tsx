import { CourseSummaryCard } from './course-status';
import { learningInsights } from './learning-insights';

import { useLocale } from '@/shared/project';
import { Button, Card, Grid, Heading, Row, Stack, KeyFacts } from '@/shared/ui';
import type { IKeyFact } from '@/shared/ui';
import type { IPortalContext } from './types';
export { StudentHome } from './student-home';
export const TeacherHome = ({ ctx }: { ctx: IPortalContext }) => {
  const { t } = useLocale();
  const queue = ctx.data.submission.rows.filter((row) => row.status === 'submitted').length;
  const drafts =
    ctx.data.lesson.rows.filter((row) => !row.published).length +
    ctx.data.practice.rows.filter((row) => !row.published && row.visibility !== 'personal').length;
  const attention = learningInsights(ctx).filter((row) => row.supportStudents.length > 0);
  const facts: IKeyFact[] = [
    {
      label: t('reviewCount'),
      value: queue,
      icon: 'practice',
      tone: queue ? 'warning' : 'neutral',
    },
    { label: t('draftsLabel'), value: drafts, icon: 'file', tone: 'neutral' },
  ];
  return (
    <Stack>
      <Card>
        <Stack>
          <Heading level={2}>{t('attention')}</Heading>
          <KeyFacts compact items={facts} />
          <Row>
            <Button tone={queue ? 'primary' : 'secondary'} onClick={() => ctx.go('review', '', '')}>
              {t('reviewWorks')}
            </Button>
            {attention.length > 0 && (
              <Button
                tone="warning"
                leadingIcon="alert"
                onClick={() => ctx.go('analytics', '', '')}
              >
                {t('topicsNeedSupport')}: {attention.length}
              </Button>
            )}
          </Row>
        </Stack>
      </Card>
      <Grid columns={2}>
        {ctx.data.course.rows.map((row) => (
          <CourseSummaryCard key={row.id} ctx={ctx} course={row} />
        ))}
      </Grid>
    </Stack>
  );
};
