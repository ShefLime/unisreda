import { useState } from 'react';
import { useLocale } from '@/shared/project';
import { Dialog, Select, Stack, Text } from '@/shared/ui';
import translations from '../data/translations.json';
const languages = ['RU', 'EN', 'FR'];
export const MessageTranslation = ({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) => {
  const { t } = useLocale();
  const [language, setLanguage] = useState('RU');
  const lookup = Object.entries(translations).find(([key]) => key === message)?.[1];
  const translated = lookup
    ? Object.entries(lookup).find(([key]) => key === language)?.[1]
    : undefined;
  return (
    <Dialog
      opened={Boolean(message)}
      title={t('selectedMessage')}
      onClose={onClose}
      closeLabel={t('close')}
    >
      <Stack>
        <Text>{message}</Text>
        <Select
          label={t('language')}
          value={language}
          onChange={setLanguage}
          options={languages.map((value) => ({ value, label: value }))}
        />
        <Text>{translated ?? t('translationNeedsModel')}</Text>
      </Stack>
    </Dialog>
  );
};
