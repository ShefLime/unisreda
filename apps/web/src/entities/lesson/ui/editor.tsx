import { useState } from 'react';
import { createId, localText, readText } from '@/shared/lib/data';
import { DateField, useCoverCopy, useCoverPrompt, useLocale } from '@/shared/project';
import {
  Button,
  CoverEditor,
  CoverPrompt,
  Checkbox,
  ContentSection,
  Disclosure,
  Grid,
  Notice,
  Select,
  Stack,
  Textarea,
  TextInput,
  FormActions,
} from '@/shared/ui';
import { LessonArtwork } from './artwork';
import type { ILesson } from '../data/types';
export const LessonEditor = ({
  initial,
  courseId,
  materials,
  practices,
  onSave,
  onCancel,
}: {
  initial?: ILesson | undefined;
  courseId: string;
  materials: { id: string; title: string }[];
  practices: { id: string; title: string }[];
  onSave: (row: ILesson) => Promise<boolean>;
  onCancel: () => void;
}) => {
  const { t, locale } = useLocale();
  const coverCopy = useCoverCopy();
  const generator = useCoverPrompt();
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  const [coverPending, setCoverPending] = useState(false);
  const [title, setTitle] = useState(initial ? readText(initial.title, locale) : '');
  const [goals, setGoals] = useState(initial ? readText(initial.goals, locale) : '');
  const [plan, setPlan] = useState(initial ? readText(initial.plan, locale) : '');
  const [cases, setCases] = useState(initial?.cases ? readText(initial.cases, locale) : '');
  const [questions, setQuestions] = useState(
    initial?.questions ? readText(initial.questions, locale) : '',
  );
  const [practiceSuggestion, setPracticeSuggestion] = useState(
    initial?.practiceSuggestion ? readText(initial.practiceSuggestion, locale) : '',
  );
  const [duration, setDuration] = useState(String(initial?.duration ?? 90));
  const [date, setDate] = useState(initial?.date ?? '2026-12-01T10:00');
  const [meetingUrl, setMeetingUrl] = useState(initial?.meetingUrl ?? '');
  const [materialIds, setMaterialIds] = useState(initial?.materialIds ?? []);
  const [practiceId, setPracticeId] = useState(initial?.practiceId ?? '');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    if (
      !title.trim() ||
      !goals.trim() ||
      !plan.trim() ||
      Number(duration) < 1 ||
      !Number.isFinite(Number(duration)) ||
      (meetingUrl && !/^https:\/\//u.test(meetingUrl))
    ) {
      setError(true);
      return;
    }
    setBusy(true);
    const saved = await onSave({
      ...initial,
      coverImage,
      cases: localText(cases),
      questions: localText(questions),
      practiceSuggestion: localText(practiceSuggestion),
      id: initial?.id ?? createId(),
      courseId,
      title: localText(title),
      goals: localText(goals),
      plan: localText(plan),
      duration: Number(duration),
      date,
      meetingUrl,
      materialIds,
      published: false,
      practiceId,
    });
    setBusy(false);
    if (saved) onCancel();
  };
  return (
    <Stack>
      <TextInput label={t('title')} value={title} onChange={setTitle} required />
      <CoverPrompt
        initialPrompt={title}
        disabled={coverPending}
        copy={generator.copy}
        createExample={generator.createExample}
        onApply={setCoverImage}
      />
      <CoverEditor
        value={coverImage}
        onChange={setCoverImage}
        onPendingChange={setCoverPending}
        copy={coverCopy}
        fallback={<LessonArtwork title={title} />}
      />
      <Textarea label={t('goals')} value={goals} onChange={setGoals} required />
      <Textarea label={t('plan')} value={plan} onChange={setPlan} required />
      <Disclosure title={t('discussionAndPractice')}>
        <Textarea label={t('cases')} value={cases} onChange={setCases} />
        <Textarea label={t('discussionQuestions')} value={questions} onChange={setQuestions} />
        <Textarea
          label={t('practiceSuggestion')}
          value={practiceSuggestion}
          onChange={setPracticeSuggestion}
        />
      </Disclosure>
      <ContentSection title={t('materials')}>
        <Grid columns={2} compact>
          {materials.map((item) => (
            <Checkbox
              key={item.id}
              label={item.title}
              checked={materialIds.includes(item.id)}
              onChange={(checked) =>
                setMaterialIds(
                  checked ? [...materialIds, item.id] : materialIds.filter((id) => id !== item.id),
                )
              }
            />
          ))}
        </Grid>
        <Select
          label={t('practice')}
          value={practiceId}
          onChange={setPracticeId}
          options={[
            { value: '', label: t('withoutPractice') },
            ...practices.map((item) => ({ value: item.id, label: item.title })),
          ]}
        />
      </ContentSection>
      <TextInput label={t('duration')} type="number" value={duration} onChange={setDuration} />
      <DateField label={t('date')} value={date} onChange={setDate} />
      <TextInput label={t('meetingUrl')} type="url" value={meetingUrl} onChange={setMeetingUrl} />
      {error && (
        <Notice title={t('required')} tone="danger">
          {t('operationFailed')}
        </Notice>
      )}
      <FormActions>
        <Button tone="quiet" onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button
          loading={busy}
          disabled={coverPending}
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
