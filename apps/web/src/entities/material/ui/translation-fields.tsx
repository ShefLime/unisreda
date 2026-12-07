import { useState } from 'react';
import { useLanguageOptions, useLocale } from '@/shared/project';
import { Badge, Button, Disclosure, FormActions, Select, Stack, Text, Textarea } from '@/shared/ui';
import type { IMaterialTranslation } from '../data/types';
import { materialTranslationLanguages } from '../model/translations';

export const MaterialTranslationFields = ({
  originalLanguage,
  value,
  onChange,
}: {
  originalLanguage: string;
  value: IMaterialTranslation[];
  onChange: (value: IMaterialTranslation[]) => void;
}) => {
  const { t, label } = useLocale();
  const languageOptions = useLanguageOptions(false);
  const [selected, setSelected] = useState(originalLanguage === 'EN' ? 'RU' : 'EN');
  const languages = materialTranslationLanguages.filter(
    (language) => language !== originalLanguage,
  );
  const language = languages.includes(selected) ? selected : (languages[0] ?? 'EN');
  const current = value.find((row) => row.language === language);
  const change = (body: string, status: string) =>
    onChange([...value.filter((row) => row.language !== language), { language, body, status }]);
  return (
    <Disclosure title={t('translations')}>
      <Stack>
        <Text size="sm">{t('translationEditorHint')}</Text>
        <Select
          label={t('language')}
          value={language}
          onChange={setSelected}
          options={languageOptions(languages)}
        />
        <Badge tone={current?.status === 'approved' ? 'positive' : 'neutral'}>
          {label(current?.status ?? 'missing')}
        </Badge>
        <Textarea
          label={t('translationText')}
          value={current?.body ?? ''}
          onChange={(body) => change(body, 'pending')}
        />
        <FormActions>
          <Button
            tone="secondary"
            disabled={!current?.body.trim()}
            onClick={() => change(current?.body ?? '', 'pending')}
          >
            {t('translationKeepDraft')}
          </Button>
          <Button
            disabled={!current?.body.trim()}
            onClick={() => change(current?.body ?? '', 'approved')}
          >
            {t('approve')}
          </Button>
        </FormActions>
      </Stack>
    </Disclosure>
  );
};
