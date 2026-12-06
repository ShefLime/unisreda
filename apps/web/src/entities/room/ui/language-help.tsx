import { useState } from 'react';
import { useLocale } from '@/shared/project';
import { Button, Notice, Row, Stack, Text, TextInput } from '@/shared/ui';
export const RoomLanguageHelp = ({
  glossary,
  language,
}: {
  glossary: string;
  language: string;
}) => {
  const { t } = useLocale();
  const [term, setTerm] = useState('');
  const [result, setResult] = useState('');
  const [kind, setKind] = useState('term');
  const explain = () => {
    setKind('term');
    setResult(
      glossary
        .split('\n')
        .find((line) => line.toLocaleLowerCase().includes(term.trim().toLocaleLowerCase())) ??
        t('noSource'),
    );
  };
  return (
    <Stack>
      <TextInput label={t('term')} value={term} onChange={setTerm} />
      <Row>
        <Button tone="secondary" disabled={!term.trim()} onClick={explain}>
          {t('explainTerm')}
        </Button>
        <Button
          tone="quiet"
          leadingIcon="sparkles"
          onClick={() => {
            setKind('wording');
            setResult(
              t(
                language === 'FR'
                  ? 'roomWordingFrench'
                  : language === 'EN'
                    ? 'roomWordingEnglish'
                    : 'roomWordingRussian',
              ),
            );
          }}
        >
          {t('suggestWording')}
        </Button>
      </Row>
      {result && (
        <Notice title={t(kind === 'wording' ? 'wordingSuggestion' : 'explainTerm')}>
          <div lang={kind === 'wording' ? language.toLowerCase() : undefined}>
            <Text>{result}</Text>
          </div>
        </Notice>
      )}
    </Stack>
  );
};
