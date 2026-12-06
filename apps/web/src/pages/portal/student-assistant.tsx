import { AssistantGateway, CourseConversation } from '@/entities/assistant';
import { PracticeGenerator, usePracticeCopy } from '@/entities/practice';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { EmptyState } from '@/shared/ui';
import { assistantContext } from './assistant-context';
import type { IPortalContext } from './types';
export const StudentAssistant = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const copy = usePracticeCopy();
  const context = assistantContext(ctx, locale);
  if (!context) return <EmptyState title={t('course')} description={t('emptyHint')} />;
  return (
    <PracticeGenerator>
      {(generator) => (
        <AssistantGateway>
          {(gateway) => (
            <CourseConversation
              context={context}
              gateway={gateway}
              history={ctx.data.assistant.rows}
              onEvent={async (event) => {
                try {
                  await ctx.data.assistant.save(event);
                  return true;
                } catch {
                  ctx.notify(t('operationFailed'));
                  return false;
                }
              }}
              onSource={(id) => ctx.go('material', id, context.courseId)}
              onPractice={(id) => ctx.go('practice-run', id, context.courseId)}
              onQuiz={async () => {
                try {
                  const quiz = await generator.quiz({
                    courseId: context.courseId,
                    topicId: context.topicId,
                    title: `${t('miniQuiz')}: ${context.topicTitle || context.courseTitle}`,
                    language: locale.toUpperCase(),
                    policy: context.policy,
                    minutes: 8,
                    ownerId: ctx.identity.userId,
                    personal: true,
                    sources: context.sources,
                    copy,
                  });
                  await ctx.data.practice.save(quiz);
                  return { id: quiz.id, title: readText(quiz.title, locale) };
                } catch {
                  ctx.notify(t('noSource'));
                  return undefined;
                }
              }}
            />
          )}
        </AssistantGateway>
      )}
    </PracticeGenerator>
  );
};
