import { useLocale } from '@/shared/project';
import { Disclosure, Text } from '@/shared/ui';
import type { IAssistantContext } from '../data/context';
export const AssistantContext = ({ context }: { context: IAssistantContext }) => {
  const { t } = useLocale();
  return (
    <Disclosure title={t('learningContext')}>
      <Text>
        {context.courseTitle}
        {context.topicTitle ? ` · ${context.topicTitle}` : ''}
      </Text>
      <Text size="sm">
        {t('practiceCompleted')}: {context.completedPracticeIds.length} · {t('repeatedErrors')}:{' '}
        {context.errors.length}
      </Text>
      <Text size="sm">
        {t('theory')}:{' '}
        {context.progress.theory === null ? t('insufficientData') : `${context.progress.theory}%`} ·{' '}
        {t('application')}:{' '}
        {context.progress.application === null
          ? t('insufficientData')
          : `${context.progress.application}%`}
      </Text>
    </Disclosure>
  );
};
