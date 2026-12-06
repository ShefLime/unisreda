import { useState } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Dialog, Stack, Text } from '@/shared/ui';
import { QuestionEditor } from './question-editor';
import type { IPracticeQuestion } from '../data/types';
export const QuestionList = ({
  value,
  onChange,
}: {
  value: IPracticeQuestion[];
  onChange: (rows: IPracticeQuestion[]) => void;
}) => {
  const { t, locale } = useLocale();
  const [opened, setOpened] = useState(false);
  const [initial, setInitial] = useState<IPracticeQuestion>();
  return (
    <Stack>
      {value.map((item, index) => (
        <Button
          key={item.id}
          fullWidth
          align="start"
          tone="secondary"
          trailingIcon="edit"
          ariaLabel={`${t('editQuestion')}: ${readText(item.prompt, locale)}`}
          tooltip={t('goToEditing')}
          onClick={() => {
            setInitial(item);
            setOpened(true);
          }}
        >
          <Text as="span">
            {index + 1}. {readText(item.prompt, locale)}
          </Text>
        </Button>
      ))}
      <Button
        tone="secondary"
        leadingIcon="plus"
        onClick={() => {
          setInitial(undefined);
          setOpened(true);
        }}
      >
        {t('newQuestion')}
      </Button>
      <Dialog
        opened={opened}
        title={t(initial ? 'editQuestion' : 'newQuestion')}
        closeLabel={t('close')}
        onClose={() => setOpened(false)}
      >
        {opened && (
          <QuestionEditor
            key={initial?.id ?? 'new'}
            initial={initial}
            onSave={(item) =>
              onChange(
                value.some((row) => row.id === item.id)
                  ? value.map((row) => (row.id === item.id ? item : row))
                  : [...value, item],
              )
            }
            onCancel={() => setOpened(false)}
          />
        )}
      </Dialog>
    </Stack>
  );
};
