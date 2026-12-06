import { assignmentTitle } from '../model/title';
import { createId, localText, readText } from '@/shared/lib/data';
import { DateField, useLocale } from '@/shared/project';
import { Button, Notice, Stack, Textarea, TextInput, FormActions } from '@/shared/ui';
import type { ReactNode } from 'react';
import { useState } from 'react';
import type { IAssignment } from '../data/types';
export const AssignmentEditor = ({
  initial,
  courseId,
  policy,
  policyControl,
  onSave,
  onCancel,
}: {
  initial?: IAssignment | undefined;
  courseId: string;
  policy: string;
  policyControl: ReactNode;
  onSave: (row: IAssignment) => Promise<boolean>;
  onCancel: () => void;
}) => {
  const { t, locale } = useLocale();
  const [title, setTitle] = useState(initial ? assignmentTitle(initial, locale) : '');
  const [instructions, setInstructions] = useState(
    initial ? readText(initial.instructions, locale) : '',
  );
  const [criteria, setCriteria] = useState(initial ? readText(initial.criteria, locale) : '');
  const [points, setPoints] = useState(String(initial?.maxPoints ?? 20));
  const [due, setDue] = useState(initial?.due ?? '2026-12-04T18:00');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const save = async () => {
    const maximum = Number(points);
    if (
      !title.trim() ||
      !instructions.trim() ||
      !criteria.trim() ||
      !Number.isFinite(maximum) ||
      maximum < 1 ||
      !due
    ) {
      setError(true);
      return;
    }
    setBusy(true);
    const saved = await onSave({
      id: initial?.id ?? createId(),
      courseId,
      title: localText(title),
      instructions: localText(instructions),
      criteria: localText(criteria),
      maxPoints: maximum,
      due,
      policy,
      published: false,
      quizId: initial?.quizId ?? '',
    });
    setBusy(false);
    if (saved) onCancel();
  };
  return (
    <Stack>
      <TextInput label={t('title')} value={title} onChange={setTitle} required />
      <Textarea
        label={t('instructions')}
        value={instructions}
        onChange={setInstructions}
        required
      />
      <Textarea label={t('criteria')} value={criteria} onChange={setCriteria} required />
      <TextInput type="number" label={t('maxPoints')} value={points} onChange={setPoints} />
      <DateField label={t('due')} value={due} onChange={setDue} />
      {policyControl}
      {error && (
        <Notice title={t('required')} tone="danger">
          {t('assignmentFieldsRequired')}
        </Notice>
      )}
      <FormActions>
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
