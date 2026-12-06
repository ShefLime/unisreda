import { useState } from 'react';
import { createId, localText, readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Select, Stack, Textarea, FormActions } from '@/shared/ui';
import type { IPracticeQuestion } from '../data/types';
export const QuestionEditor = ({
  initial,
  onSave,
  onCancel,
}: {
  initial?: IPracticeQuestion | undefined;
  onSave: (row: IPracticeQuestion) => void;
  onCancel: () => void;
}) => {
  const { t, locale } = useLocale();
  const [prompt, setPrompt] = useState(initial ? readText(initial.prompt, locale) : '');
  const [options, setOptions] = useState(
    initial?.options.map((option) => readText(option, locale)).join('\n') ?? '',
  );
  const [correct, setCorrect] = useState(initial ? String(initial.correct) : '');
  const [explanation, setExplanation] = useState(
    initial ? readText(initial.explanation, locale) : '',
  );
  const [submitted, setSubmitted] = useState(false);
  const choices = options
    .split('\n')
    .map((value) => value.trim())
    .filter(Boolean);
  const validChoice =
    correct !== '' &&
    Number.isInteger(Number(correct)) &&
    Number(correct) >= 0 &&
    Number(correct) < choices.length;
  const duplicate =
    new Set(choices.map((value) => value.toLocaleLowerCase())).size !== choices.length;
  const save = () => {
    setSubmitted(true);
    if (!prompt.trim() || choices.length < 2 || duplicate || !validChoice || !explanation.trim())
      return;
    onSave({
      ...initial,
      id: initial?.id ?? createId(),
      prompt: localText(prompt),
      options: choices.map(localText),
      correct: Number(correct),
      explanation: localText(explanation),
    });
    onCancel();
  };
  return (
    <Stack>
      <Textarea
        label={t('question')}
        value={prompt}
        onChange={setPrompt}
        required
        error={submitted && !prompt.trim() ? t('questionPromptRequired') : undefined}
      />
      <Textarea
        label={t('options')}
        value={options}
        onChange={(value) => {
          setOptions(value);
          setCorrect('');
        }}
        required
        description={t('questionOptionsHint')}
        error={
          submitted
            ? choices.length < 2
              ? t('questionOptionsMin')
              : duplicate
                ? t('questionOptionsUnique')
                : undefined
            : undefined
        }
      />
      <Select
        required
        label={t('correctAnswer')}
        value={validChoice ? correct : ''}
        onChange={setCorrect}
        disabled={choices.length < 2}
        options={choices.map((label, index) => ({ value: String(index), label }))}
        error={
          submitted && choices.length >= 2 && !duplicate && !validChoice
            ? t('questionCorrectRequired')
            : undefined
        }
      />
      <Textarea
        label={t('explanation')}
        value={explanation}
        onChange={setExplanation}
        required
        error={submitted && !explanation.trim() ? t('questionExplanationRequired') : undefined}
      />
      <FormActions>
        <Button tone="quiet" onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button onClick={save}>{t('save')}</Button>
      </FormActions>
    </Stack>
  );
};
