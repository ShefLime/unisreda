import dictionary from '../data/word-dictionary.json';
import { readText } from '@/shared/lib/data';
import { LanguageMarker, useLocale } from '@/shared/project';
import { Row, Stack, Text, WordLookup } from '@/shared/ui';
export const RoomTranslatedText = ({ text, language }: { text: string; language: string }) => {
  const { t, locale } = useLocale();
  const entries = dictionary.flatMap((entry) => {
    const words = Object.entries(entry.words).find(([key]) => key === language)?.[1] ?? [];
    const equivalents = Object.entries(entry.translations).filter(([key]) => key !== language);
    const content = (
      <Stack compact>
        {equivalents.map(([key, value]) => (
          <Row key={key}>
            <LanguageMarker code={key} />
            <Text>{value}</Text>
          </Row>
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
