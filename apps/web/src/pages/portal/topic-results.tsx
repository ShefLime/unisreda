import { getMasteryStatus } from '@/entities/learning';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, HintedValue, IconButton, Table } from '@/shared/ui';
import { learningMetrics, learningTopics } from './learning-metrics';
import { practiceTopicKey } from './practice-topic';
import type { IPortalContext } from './types';
export const TopicResults = ({
  ctx,
  courseId,
  studentId,
}: {
  ctx: IPortalContext;
  courseId: string;
  studentId: string;
}) => {
  const { t, locale } = useLocale();
  const topics = learningTopics(ctx, courseId);
  const results = topics.map((topic) => ({
    topic,
    metric: learningMetrics(ctx, courseId, topic.id, studentId),
  }));
  const firstMissing = results
    .flatMap(({ metric }) => [metric.theory, metric.application, metric.problems])
    .findIndex((value) => value === undefined);
  const result = (value: number | undefined, index: number) =>
    value === undefined ? (
      <HintedValue
        value={t('noResultValue')}
        description={t('noResultHint')}
        focusable={index === firstMissing}
      />
    ) : (
      `${value}%`
    );
  return (
    <Table
      columnWidths={
        ctx.role === 'student'
          ? ['33%', '12%', '15%', '12%', '16%', '12%']
          : ['44%', '12%', '16%', '12%', '16%']
      }
      label={t('knowledgeMap')}
      headers={[
        t('topic'),
        t('theory'),
        t('application'),
        t('problems'),
        t('status'),
        ...(ctx.role === 'student' ? [''] : []),
      ]}
      actionLabel={t('startTraining')}
      rows={results.map(({ topic, metric }, index) => {
        const status = getMasteryStatus(metric.total);
        return [
          topic.id ? readText(topic.title, locale) : t('wholeCourse'),
          result(metric.theory, index * 3),
          result(metric.application, index * 3 + 1),
          result(metric.problems, index * 3 + 2),
          <Badge
            key={topic.id}
            tone={status === 'mastered' ? 'positive' : status === 'unseen' ? 'neutral' : 'warning'}
          >
            {t(status)}
          </Badge>,
          ...(ctx.role === 'student'
            ? [
                <IconButton
                  key={topic.id}
                  icon="practice"
                  label={`${t('startTraining')}: ${readText(topic.title, locale)}`}
                  onClick={() => ctx.go('practice', practiceTopicKey(courseId, topic.id), courseId)}
                />,
              ]
            : []),
        ];
      })}
    />
  );
};
