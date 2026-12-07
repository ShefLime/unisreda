import { useState } from 'react';
import { readText } from '@/shared/lib/data';
import { useLanguageOptions, useLocale } from '@/shared/project';
import { Button, Dialog, FormActions, Notice, Select, Stack, Textarea } from '@/shared/ui';
import { materialTranslationLanguages, materialTranslations } from '../model/translations';
import type { IMaterial } from '../data/types';
const TranslationForm = ({
  item,
  onSave,
  onClose,
}: {
  item: IMaterial;
  onSave: (item: IMaterial) => Promise<boolean>;
  onClose: () => void;
}) => {
  const { t } = useLocale();
  const languageOptions = useLanguageOptions();
  const initialLanguage = item.language === 'EN' ? 'RU' : 'EN';
  const [language, setLanguage] = useState(initialLanguage);
  const [text, setText] = useState(
    materialTranslations(item).find((row) => row.language === initialLanguage)?.body ?? '',
  );
  const [busy, setBusy] = useState(false);
  const save = async (status: string) => {
    if (busy || !text.trim()) return;
    setBusy(true);
    try {
      const saved = await onSave({
        ...item,
        translations: [
          ...materialTranslations(item).filter((row) => row.language !== language),
          { language, body: text.trim(), status },
        ],
      });
      if (saved) onClose();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Stack>
      <Notice title={t('translations')}>{t('translationNeedsModel')}</Notice>
      <Select
        label={t('language')}
        value={language}
        onChange={(value) => {
          setLanguage(value);
          setText(materialTranslations(item).find((row) => row.language === value)?.body ?? '');
        }}
        options={languageOptions(
          materialTranslationLanguages.filter((value) => value !== item.language),
        )}
      />
      <Textarea label={t('translationText')} value={text} onChange={setText} />
      <FormActions>
        <Button
          tone="secondary"
          disabled={!text.trim() || busy}
          onClick={() => {
            void save('pending');
          }}
        >
          {t('saveDraft')}
        </Button>
        <Button
          disabled={!text.trim() || busy}
          loading={busy}
          onClick={() => {
            void save('approved');
          }}
        >
          {t('approve')}
        </Button>
      </FormActions>
    </Stack>
  );
};
export const MaterialTranslationDialog = ({
  item,
  onSave,
  onClose,
}: {
  item: IMaterial | undefined;
  onSave: (item: IMaterial) => Promise<boolean>;
  onClose: () => void;
}) => {
  const { t, locale } = useLocale();
  return (
    <Dialog
      opened={Boolean(item)}
      title={item ? `${t('translations')} — ${readText(item.title, locale)}` : t('translations')}
      closeLabel={t('close')}
      onClose={onClose}
    >
      {item && <TranslationForm key={item.id} item={item} onSave={onSave} onClose={onClose} />}
    </Dialog>
  );
};
