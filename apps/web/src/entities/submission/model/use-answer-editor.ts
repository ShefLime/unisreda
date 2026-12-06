import { useState } from 'react';
import { createId } from '@/shared/lib/data';
import { readFile } from '@/shared/lib/files';
import { useLocale } from '@/shared/project';
import { useAnswerDraft } from './use-answer-draft';
import type { ISubmission } from '../data/types';
export interface IAnswerEditorOptions {
  initial?: ISubmission | undefined;
  assignmentId: string;
  studentId: string;
  cacheScope: string;
  onSave: (row: ISubmission) => Promise<boolean>;
}
export const useAnswerEditor = (options: IAnswerEditorOptions) => {
  const { initial, assignmentId, studentId, onSave } = options;
  const { t } = useLocale();
  const [loadingFile, setLoadingFile] = useState(false);
  const draft = useAnswerDraft({
    ...options,
    pending: loadingFile,
    warning: t(loadingFile ? 'fileReadingWarning' : 'unsavedAnswerWarning'),
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const load = async (value: File | undefined) => {
    if (!value) return;
    setLoadingFile(true);
    try {
      const file = await readFile(value);
      draft.change({ file: { name: file.name, data: file.data } });
      setError('');
    } catch {
      setError(t('fileUnsupported'));
    } finally {
      setLoadingFile(false);
    }
  };
  const save = async (submit: boolean) => {
    if (busy || loadingFile || draft.locked) return;
    const value = draft.value;
    setSubmitted(submit);
    if (submit && ((!value.answer.trim() && !value.file.data) || !value.assessment.trim())) return;
    setError('');
    setBusy(true);
    try {
      const saved = await onSave({
        id: initial?.id ?? createId(),
        assignmentId,
        studentId,
        answer: value.answer,
        selfAssessment: value.assessment,
        status: submit ? 'submitted' : 'draft',
        feedback: initial?.feedback ?? '',
        grade: initial?.grade ?? 0,
        attempt: (initial?.attempt ?? 0) + (submit ? 1 : 0),
        updatedAt: new Date().toISOString(),
        history: initial?.history ?? [],
        fileName: value.file.name,
        fileData: value.file.data,
      });
      if (saved) draft.clear(value);
      else setError(t('answerSaveFailed'));
    } catch {
      setError(t('operationFailed'));
    } finally {
      setBusy(false);
    }
  };
  return { ...draft, error, submitted, busy: busy || loadingFile, load, save };
};
