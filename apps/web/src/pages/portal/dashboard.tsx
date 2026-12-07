import { CourseSummaryCard } from './course-status';
import { learningInsights } from './learning-insights';

import { useLocale } from '@/shared/project';
import { Button, Grid, Row, Stack, KeyFacts, ResourceCard, SceneIllustration } from '@/shared/ui';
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
      <ResourceCard
        title={t('attention')}
        titleSize="md"
        visual={<SceneIllustration scene="study" />}
        visualPlacement="aside"
        footer={
          <Row>
            <Button
              tone={queue ? 'primary' : 'secondary'}
              leadingIcon="practice"
              onClick={() => ctx.go('review', '', '')}
            >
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
        }
      >
        <KeyFacts prominent items={facts} />
      </ResourceCard>
      <Grid columns={3}>
        {ctx.data.course.rows.map((row) => (
          <CourseSummaryCard key={row.id} ctx={ctx} course={row} />
        ))}
      </Grid>
    </Stack>
  );
};
