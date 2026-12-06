import { assignmentTitle } from '@/entities/assignment';
import { ContentSection } from '@/shared/ui';
import { useState } from 'react';
import { AssistantJournal, PolicySummary, passportSummary } from '@/entities/assistant';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Card, Heading, Select, Stack, Text } from '@/shared/ui';
import type { IPortalContext } from './types';

export const PassportView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [selectedId, setSelectedId] = useState(ctx.itemId);
  const rows = ctx.data.assignment.rows.filter(
    (row) => row.published && (!ctx.courseId || row.courseId === ctx.courseId),
  );
  const selected = rows.find((row) => row.id === selectedId) ?? rows[0];
  const courseIds = [
    ...new Set(
      ctx.data.assistant.rows
        .filter(
          (event) =>
            event.studentId === ctx.identity.userId &&
            !event.assignmentId &&
            (!ctx.courseId || event.courseId === ctx.courseId),
        )
        .map((event) => event.courseId),
    ),
  ];
  return (
    <Stack>
      <Text tone="muted">{t('passportHint')}</Text>
      {selected && (
        <Select
          label={t('assignment')}
          value={selected.id}
          onChange={setSelectedId}
          options={rows.map((row) => ({ value: row.id, label: assignmentTitle(row, locale) }))}
        />
      )}
      <Stack>
        {rows
          .filter((row) => row.id === selected?.id)
          .map((row) => {
            const events = ctx.data.assistant.rows.filter(
              (event) => event.studentId === ctx.identity.userId && event.assignmentId === row.id,
            );
            const work = ctx.data.submission.rows.find(
              (work) => work.assignmentId === row.id && work.studentId === ctx.identity.userId,
            );
            const summary = passportSummary(events);
            return (
              <Stack key={row.id}>
                <Card>
                  <Stack>
                    <Heading level={2} size="sm">
                      {assignmentTitle(row, locale)}
                    </Heading>
                    <PolicySummary value={row.policy} compact />
                    <Text>
                      {t('hintsUsed')}: {summary.hints} · {t('sourcesUsed')}: {summary.sources} ·{' '}
                      {t('stepsChecked')}: {summary.steps}
                    </Text>
                    <Text>
                      {t('violations')}: {summary.violations}
                    </Text>
                    <ContentSection title={t('selfAssessment')}>
                      <Text>{work?.selfAssessment || t('empty')}</Text>
                    </ContentSection>
                    {summary.blocked > 0 && (
                      <Text size="sm" tone="muted">
                        {t('blockedRequests')}: {summary.blocked}
                      </Text>
                    )}
                  </Stack>
                </Card>
                <Card>
                  <ContentSection title={t('journal')} icon="sparkles" accent>
                    <AssistantJournal
                      events={events}
                      onSource={(id) => ctx.go('material', id, row.courseId)}
                    />
                  </ContentSection>
                </Card>
              </Stack>
            );
          })}
      </Stack>
      {courseIds.map((courseId) => {
        const course = ctx.data.course.rows.find((row) => row.id === courseId);
        const events = ctx.data.assistant.rows.filter(
          (event) =>
            event.studentId === ctx.identity.userId &&
            event.courseId === courseId &&
            !event.assignmentId,
        );
        return (
          <Card key={courseId}>
            <Stack>
              <Heading level={2} size="sm">
                {course ? readText(course.title, locale) : t('course')}
              </Heading>
              <ContentSection title={t('courseAssistanceJournal')} icon="sparkles" accent>
                <AssistantJournal
                  events={events}
                  onSource={(id) => ctx.go('material', id, courseId)}
                />
              </ContentSection>
            </Stack>
          </Card>
        );
      })}
    </Stack>
  );
};
