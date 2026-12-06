import { RoomActivity, roomTitle } from '@/entities/room';
import { routePath } from './route';
import { useState } from 'react';
import { PracticeGenerator, usePracticeCopy } from '@/entities/practice';
import type { IPracticeGenerationApi } from '@/entities/practice';
import type { ILearningInsight } from '@/entities/learning';
import { localText, readText } from '@/shared/lib/data';
import { LanguageMarker, useLocale } from '@/shared/project';
import { Card, Disclosure, Link, EmptyState, Grid, Stack, Table, ScrollRegion } from '@/shared/ui';
import { learningInsights } from './learning-insights';
import { practiceRequest } from './practice-request';
import { InsightCard } from './insight-card';
import { AnalyticsFilters } from './analytics-filters';
import type { IPortalContext } from './types';
const AnalyticsContent = ({
  ctx,
  generator,
}: {
  ctx: IPortalContext;
  generator: IPracticeGenerationApi;
}) => {
  const { t, label, locale } = useLocale();
  const copy = usePracticeCopy();
  const [group, setGroup] = useState('');
  const [stream, setStream] = useState('');
  const [support, setSupport] = useState('all');
  const [busy, setBusy] = useState('');
  const groups = ctx.data.group.rows.filter(
    (row) => !ctx.courseId || row.courseIds.includes(ctx.courseId),
  );
  const streams = [
    ...new Map(
      ctx.data.participant.rows.flatMap((row) =>
        row.stream && groups.some((group) => group.studentIds.includes(row.id))
          ? [[row.stream.id, row.stream] as const]
          : [],
      ),
    ).values(),
  ];
  const insights = learningInsights(ctx, group, stream)
    .filter((row) => support === 'all' || row.supportStudents.length > 0 === (support === 'needed'))
    .sort(
      (a, b) =>
        b.supportStudents.length - a.supportStudents.length ||
        b.repeated.length - a.repeated.length,
    );
  const reinforce = async (insight: ILearningInsight) => {
    setBusy(insight.courseId + insight.topic.id);
    try {
      const title = `${t('reinforcement')}: ${readText(insight.topic.title, locale)}`;
      const request = practiceRequest(
        ctx,
        insight.courseId,
        insight.topic.id,
        title,
        locale,
        copy,
        15,
      );
      const drafts = await generator.package(request);
      const draft = drafts.find(
        (row) =>
          row.kind ===
          (insight.reason === 'repeated-error'
            ? 'mistakes'
            : insight.reason === 'application'
              ? 'task'
              : 'quiz'),
      );
      if (!draft) {
        ctx.notify(t('noSource'));
        return;
      }
      const saved = await ctx.run(() =>
        ctx.data.practice.save({
          ...draft,
          title: localText(title),
          minutes: 15,
          focus: label(`insight-${insight.reason}`),
        }),
      );
      if (saved) ctx.go('practice-edit', draft.id, insight.courseId);
    } catch {
      ctx.notify(t('noSource'));
    } finally {
      setBusy('');
    }
  };
  const rooms = ctx.data.room.rows.filter((row) => !ctx.courseId || row.courseId === ctx.courseId);
  return (
    <Stack>
      <AnalyticsFilters
        courseFilter={ctx.filter}
        support={support}
        onSupport={setSupport}
        group={group}
        onGroup={setGroup}
        stream={stream}
        onStream={setStream}
        groups={groups.map((row) => ({ value: row.id, label: readText(row.title, locale) }))}
        streams={streams.map((row) => ({ value: row.id, label: readText(row.title, locale) }))}
      />
      <ScrollRegion viewport label={t('analytics')}>
        <Grid columns={2}>
          {insights.map((insight) => (
            <InsightCard
              key={insight.courseId + insight.topic.id}
              ctx={ctx}
              insight={insight}
              busy={busy === insight.courseId + insight.topic.id}
              onReinforce={() => {
                void reinforce(insight);
              }}
            />
          ))}
        </Grid>
        {!insights.length && <EmptyState title={t('empty')} description={t('emptyHint')} />}
      </ScrollRegion>
      <Disclosure title={t('roomLearningActivity')}>
        <Card>
          <Table
            label={t('rooms')}
            headers={[
              t('rooms'),
              t('language'),
              t('members'),
              t('messagesCount'),
              t('latestMessage'),
            ]}
            rows={rooms.map((row) => [
              <Link
                key={row.id}
                href={`/portal#${routePath(ctx.role, 'room', row.courseId, row.id)}`}
                variant="emphasis"
              >
                {roomTitle(row, locale)}
              </Link>,
              <LanguageMarker key={row.id} code={row.language} />,
              row.members.length,
              row.messages.length,
              <RoomActivity key={row.id} row={row} />,
            ])}
          />
        </Card>
      </Disclosure>
    </Stack>
  );
};
export const TeacherAnalytics = ({ ctx }: { ctx: IPortalContext }) => (
  <PracticeGenerator>
    {(generator) => <AnalyticsContent ctx={ctx} generator={generator} />}
  </PracticeGenerator>
);
