import { createCoverSample } from '@/shared/lib/files';
import { useLocale } from './i18n';
export const useCoverPrompt = () => {
  const { t } = useLocale();
  return {
    copy: {
      trigger: t('coverAiTrigger'),
      prompt: t('coverPrompt'),
      hint: t('coverPromptHint'),
      demo: t('coverDemo'),
      explanation: t('coverDemoHint'),
      preview: t('coverDemoPreview'),
      apply: t('coverDemoApply'),
      cancel: t('cancel'),
    },
    createExample: (prompt: string) => {
      const style = getComputedStyle(document.body);
      return createCoverSample(
        prompt,
        style.getPropertyValue('--unis-color-accent').trim(),
        style.getPropertyValue('--unis-color-accent-soft').trim(),
      );
    },
  };
};
