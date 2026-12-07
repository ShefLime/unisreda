import { getWeakTopics } from '@/entities/learning';
import { learningSnapshot } from './learning-metrics';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, ContentSection, Grid, ResourceCard, ResourceContext, Text } from '@/shared/ui';
import type { IPortalContext } from './types';
const sessionFormats = [
  { key: 'quickReview', kind: 'cards' },
  { key: 'intensive', kind: 'task' },
  { key: 'examPreparation', kind: 'exam' },
];
export const TutorSessions = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const practices = ctx.data.practice.rows.filter((row) => row.published);
  const weak = getWeakTopics(learningSnapshot(ctx), ctx.identity.userId);
  return (
    <ContentSection title={t('recommendedSession')} icon="clock">
      <Grid columns={3}>
        {sessionFormats.map((session) => {
          const practice =
            weak.flatMap((topic) =>
              practices.filter(
                (row) =>
                  row.courseId === topic.course.id &&
                  (row.topicId ?? '') === topic.topic.id &&
                  row.kind === session.kind,
              ),
            )[0] ?? practices.find((row) => row.kind === session.kind);
          return practice ? (
            <ResourceCard
              key={session.key}
              title={label(session.key)}
              kind={
                <ResourceContext
                  icon={
                    session.kind === 'cards'
                      ? 'layers'
                      : session.kind === 'exam'
                        ? 'clock'
                        : 'practice'
                  }
                >
                  <Text size="sm" tone="muted">
                    {label(practice.kind)}
                  </Text>
                </ResourceContext>
              }
              onOpen={() => ctx.go('practice-run', practice.id, practice.courseId)}
              description={readText(practice.title, locale)}
              footer={
                <Text>
                  {practice.minutes} {t('minutes')}
                </Text>
              }
              actions={
                <IconButton
                  icon="play"
                  label={`${t('startTraining')}: ${readText(practice.title, locale)}`}
                  tooltip={t('startTraining')}
                  onClick={() => ctx.go('practice-run', practice.id, practice.courseId)}
                />
              }
            />
          ) : null;
        })}
      </Grid>
    </ContentSection>
  );
};
