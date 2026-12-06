import { useState } from 'react';
import { PracticeGenerator, usePracticeCopy } from '@/entities/practice';
import { getWeakTopics } from '@/entities/learning';
import { useLocale } from '@/shared/project';
import { Button } from '@/shared/ui';
import { learningSnapshot } from './learning-metrics';
import { practiceRequest } from './practice-request';
import type { IPortalContext } from './types';
export const TutorDiagnostic = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const copy = usePracticeCopy();
  const [busy, setBusy] = useState(false);
  const weak = getWeakTopics(learningSnapshot(ctx), ctx.identity.userId);
  const candidates = weak.length
    ? weak
    : ctx.data.course.rows
        .filter((row) => row.published)
        .map((course) => ({ course, topic: { id: '' } }));
  const request = candidates
    .map((row) =>
      practiceRequest(ctx, row.course.id, row.topic.id, t('diagnostics'), locale, copy, 8),
    )
    .find((row) => row.sources.length > 0 && ['free', 'study'].includes(row.policy));
  return (
    <PracticeGenerator>
      {(generator) => (
        <Button
          tone="secondary"
          tooltip={t('diagnosticHint')}
          loading={busy}
          disabled={!request}
          onClick={() => {
            void (async () => {
              if (!request) return;
              setBusy(true);
              try {
                const quiz = await generator.quiz({ ...request, personal: true });
                const saved = await ctx.run(() => ctx.data.practice.save(quiz));
                if (saved) ctx.go('practice-run', quiz.id, quiz.courseId);
              } catch {
                ctx.notify(t('generationFailed'));
              } finally {
                setBusy(false);
              }
            })();
          }}
        >
          {t('diagnostics')}
        </Button>
      )}
    </PracticeGenerator>
  );
};
