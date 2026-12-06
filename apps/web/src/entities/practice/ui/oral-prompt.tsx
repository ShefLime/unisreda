import { useLocale } from '@/shared/project';
import { Button, Notice, Text } from '@/shared/ui';

export const OralPracticePrompt = ({
  onListen,
  voiceError,
}: {
  onListen: () => void;
  voiceError: boolean;
}) => {
  const { t } = useLocale();
  return (
    <>
      <Button tone="secondary" onClick={onListen}>
        {t('listen')}
      </Button>
      <Text size="sm" tone="muted">
        {t('oralHint')}
      </Text>
      {voiceError && (
        <Notice title={t('voiceUnavailable')} tone="warning">
          {t('question')}
        </Notice>
      )}
    </>
  );
};
