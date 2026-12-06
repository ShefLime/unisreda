import { QuestionList } from './question-list';
import { PracticeSettings } from './settings';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { createId, localText, readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Notice, Select, Stack, Textarea, TextInput, FormActions } from '@/shared/ui';
import type { IPractice, IPracticeQuestion } from '../data/types';

export const PracticeEditor = ({
  initial,
  courseId,
  policy,
  policyControl,
  onSave,
  onCancel,
  preview,
}: {
  initial?: IPractice | undefined;
  courseId: string;
  policy: string;
  policyControl: ReactNode;
  onSave: (row: IPractice) => Promise<boolean>;
  onCancel: () => void;
  preview: (row: IPractice) => void;
}) => {
  const { t, label, locale } = useLocale();
  const [title, setTitle] = useState(initial ? readText(initial.title, locale) : '');
  const [kind, setKind] = useState(initial?.kind ?? 'quiz');
  const [taskTemplate, setTaskTemplate] = useState(initial?.taskTemplate ?? '');
  const [minutes, setMinutes] = useState(String(initial?.minutes ?? 8));
  const [limit, setLimit] = useState(String(initial?.attemptLimit ?? 3));
  const [difficulty, setDifficulty] = useState(initial?.difficulty ?? 'basic');
  const [reveal, setReveal] = useState(initial?.reveal ?? 'after');
  const [required, setRequired] = useState(initial?.required ?? false);
  const [prompt, setPrompt] = useState(initial ? readText(initial.prompt, locale) : '');
  const [explanation, setExplanation] = useState(
    initial ? readText(initial.explanation, locale) : '',
  );
  const [cards, setCards] = useState(
    initial?.cards.map((card) => readText(card, locale)).join('\n') ?? '',
  );
  const [questions, setQuestions] = useState<IPracticeQuestion[]>(initial?.questions ?? []);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const options = ['quiz', 'cards', 'task', 'mistakes', 'oral', 'exam'].map((value) => ({
    value,
    label: label(value),
  }));
  const build = (): IPractice => ({
    ...initial,
    id: initial?.id ?? createId(),
    courseId,
    title: localText(title),
    kind,
    taskTemplate,
    policy,
    difficulty,
    minutes: Number(minutes),
    attemptLimit: Number(limit),
    reveal,
    required,
    published: false,
    prompt: localText(prompt),
    explanation: localText(explanation),
    cards: cards.split('\n').filter(Boolean).map(localText),
    options: questions[0]?.options ?? [],
    correct: questions[0]?.correct ?? 0,
    questions,
  });
  const valid = () =>
    Boolean(title.trim()) &&
    Number.isFinite(Number(minutes)) &&
    Number(minutes) > 0 &&
    Number(limit) > 0 &&
    Number.isInteger(Number(limit)) &&
    (kind === 'quiz' || kind === 'exam'
      ? questions.length > 0
      : kind === 'cards'
        ? cards.trim().length > 0
        : taskTemplate === 'derivative' || prompt.trim().length > 0);
  const save = async () => {
    if (!valid()) {
      setError(true);
      return;
    }
    setBusy(true);
    const saved = await onSave(build());
    setBusy(false);
    if (saved) onCancel();
  };
  const showPreview = () => {
    if (!valid()) {
      setError(true);
      return;
    }
    preview(build());
  };
  return (
    <Stack>
      <TextInput label={t('title')} value={title} onChange={setTitle} required />
      <Select label={t('kind')} value={kind} onChange={setKind} options={options} />
      {kind === 'quiz' || kind === 'exam' ? (
        <QuestionList value={questions} onChange={setQuestions} />
      ) : kind === 'cards' ? (
        <Textarea label={t('cards')} value={cards} onChange={setCards} />
      ) : (
        <>
          <Textarea label={t('question')} value={prompt} onChange={setPrompt} />
          <Textarea label={t('explanation')} value={explanation} onChange={setExplanation} />
        </>
      )}
      {policyControl}
      <PracticeSettings
        kind={kind}
        taskTemplate={taskTemplate}
        setTaskTemplate={setTaskTemplate}
        difficulty={difficulty}
        minutes={minutes}
        limit={limit}
        reveal={reveal}
        required={required}
        setDifficulty={setDifficulty}
        setMinutes={setMinutes}
        setLimit={setLimit}
        setReveal={setReveal}
        setRequired={setRequired}
      />
      {error && (
        <Notice title={t('required')} tone="danger">
          {t('question')}
        </Notice>
      )}
      <FormActions>
        <Button tone="secondary" onClick={showPreview}>
          {t('previewAsStudent')}
        </Button>
        <Button tone="quiet" onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button
          loading={busy}
          onClick={() => {
            void save();
          }}
        >
          {t('saveDraft')}
        </Button>
      </FormActions>
    </Stack>
  );
};
