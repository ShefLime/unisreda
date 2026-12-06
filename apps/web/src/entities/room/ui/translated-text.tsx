import dictionary from '../data/word-dictionary.json';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Stack, Text, WordLookup } from '@/shared/ui';
export const RoomTranslatedText = ({ text, language }: { text: string; language: string }) => {
  const { t, locale } = useLocale();
  const languages = [
    { value: 'RU', label: t('languageRussian') },
    { value: 'EN', label: t('languageEnglish') },
    { value: 'FR', label: t('languageFrench') },
  ];
  const entries = dictionary.flatMap((entry) => {
    const words = Object.entries(entry.words).find(([key]) => key === language)?.[1] ?? [];
    const equivalents = Object.entries(entry.translations).filter(([key]) => key !== language);
    const content = (
      <Stack compact>
        {equivalents.map(([key, value]) => (
          <Text key={key}>
            <Text as="span" strong>
              {languages.find((item) => item.value === key)?.label}:{' '}
            </Text>
            {value}
          </Text>
        ))}
        <Text size="sm" tone="muted">
          {readText(entry.note, locale)}
        </Text>
      </Stack>
    );
    return words.map((word) => ({ word, content }));
  });
  return (
    <WordLookup text={text} entries={entries} label={t('wordMeaning')} closeLabel={t('close')} />
  );
};
