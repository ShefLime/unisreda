import s from './styles.module.css';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, Card, EmptyState, Heading, Row, Stack, Toolbar } from '@/shared/ui';
import { TopicResults } from './topic-results';
import type { IPortalContext } from './types';
export const ProgressOverview = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const courses = ctx.data.course.rows.filter(
    (row) => row.published && (!ctx.courseId || row.id === ctx.courseId),
  );
  return (
    <Stack>
      <Toolbar filters={ctx.filter} />
      <Stack>
        {courses.map((course) => (
          <Card key={course.id}>
            <Stack>
              <Row justify="between">
                <Heading level={2} size="md">
                  {readText(course.title, locale)}
                </Heading>
                <div className={s.progressHeaderAction}>
                  <IconButton
                    icon="practice"
                    iconSize={26}
                    label={`${t('startTraining')}: ${readText(course.title, locale)}`}
                    tooltip={t('startTraining')}
                    onClick={() => ctx.go('practice', '', course.id)}
                  />
                </div>
              </Row>
              <TopicResults ctx={ctx} courseId={course.id} studentId={ctx.identity.userId} />
            </Stack>
          </Card>
        ))}
        {!courses.length && <EmptyState title={t('empty')} description={t('emptyHint')} />}
      </Stack>
    </Stack>
  );
};
