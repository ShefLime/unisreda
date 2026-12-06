import type { IKeyFact } from '@/shared/ui';
import { useState } from 'react';
import {
  PracticeIntro,
  PracticeRunner,
  canAccessPractice,
  practiceAttemptsLeft,
  PracticeSessionScope,
  resumableSession,
} from '@/entities/practice';
import { PolicySummary } from '@/entities/assistant';
import { useLocale } from '@/shared/project';
import { Button, EmptyState, KeyFacts, Stack } from '@/shared/ui';
import { formatDate } from '@/shared/lib/date';
import type { IPortalContext } from './types';
export const PracticeView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [started, setStarted] = useState(false);
  const row = ctx.data.practice.rows.find(
    (row) => row.id === ctx.itemId && canAccessPractice(row, ctx.role, ctx.identity.userId),
  );
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const attempts = ctx.data.attempt.rows.filter(
    (item) => item.practiceId === row.id && item.studentId === ctx.identity.userId,
  );
  const latest = [...attempts].sort(
    (a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt),
  )[0];
  const limit = practiceAttemptsLeft(row.attemptLimit, attempts.length) === 0;
  const facts: IKeyFact[] = latest
    ? [
        {
          label: t('lastResult'),
          value: `${latest.score}/${latest.total}`,
          icon: 'chart',
          tone: 'accent',
        },
        { label: t('completedAt'), value: formatDate(latest.completedAt, locale), tone: 'neutral' },
      ]
    : [];
  return (
    <PracticeSessionScope cacheScope={ctx.identity.cacheScope}>
      {(session) => {
        const draft = resumableSession(session.rows, row, ctx.identity.userId);
        return (
          <Stack>
            {!started ? (
              <PracticeIntro
                row={row}
                attempts={attempts.length}
                meta={<PolicySummary value={row.policy} compact />}
                context={latest && <KeyFacts compact items={facts} />}
                action={
                  <Button
                    disabled={limit || Boolean(session.error)}
                    trailingIcon="arrow"
                    tooltip={
                      limit
                        ? `${t('attemptsExhausted')} ${t('attempt')}: ${attempts.length}/${row.attemptLimit}`
                        : undefined
                    }
                    onClick={() => setStarted(true)}
                  >
                    {t(draft ? 'continue' : 'startTraining')}
                  </Button>
                }
              />
            ) : (
              <PracticeRunner
                key={row.id}
                row={row}
                meta={<PolicySummary value={row.policy} compact />}
                userId={ctx.identity.userId}
                initialSession={draft}
                onProgress={session.save}
                onComplete={(result) =>
                  ctx.run(async () => {
                    await ctx.data.attempt.save({
                      id: result.attemptId,
                      practiceId: row.id,
                      studentId: ctx.identity.userId,
                      answers: result.answers,
                      responses: result.responses,
                      score: result.score,
                      total: result.total,
                      completedAt: new Date().toISOString(),
                      durationSeconds: result.durationSeconds,
                    });
                    await session.remove(`${ctx.identity.userId}/${row.id}`);
                  }, '')
                }
              />
            )}
          </Stack>
        );
      }}
    </PracticeSessionScope>
  );
};
