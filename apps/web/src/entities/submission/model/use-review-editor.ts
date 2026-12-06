import { useState } from 'react';
import { useLeaveWarning } from '@/shared/lib/navigation';
import { useLocale } from '@/shared/project';
import type { ISubmission } from '../data/types';

export const useReviewEditor = (
  row: ISubmission,
  maximum: number,
  onSave: (row: ISubmission) => Promise<boolean>,
) => {
  const { t } = useLocale();
  const initialGrade = row.status === 'accepted' || row.grade > 0 ? String(row.grade) : '';
  const [feedback, setFeedback] = useState(row.feedback);
  const [grade, setGrade] = useState(initialGrade);
  const [checkpoint, setCheckpoint] = useState({ feedback: row.feedback, grade: initialGrade });
  const [attempted, setAttempted] = useState('');
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const dirty = feedback !== checkpoint.feedback || grade !== checkpoint.grade;
  useLeaveWarning(dirty, t('unsavedReviewWarning'));
  const invalidGrade =
    grade.trim() !== '' &&
    (!Number.isFinite(Number(grade)) || Number(grade) < 0 || Number(grade) > maximum);
  const gradeError = attempted
    ? attempted === 'accepted' && !grade.trim()
      ? t('gradeRequired')
      : invalidGrade
        ? t('gradeInvalid')
        : undefined
    : undefined;
  const save = async (status: string) => {
    if (busy) return;
    setAttempted(status);
    if (!feedback.trim() || invalidGrade || (status === 'accepted' && !grade.trim())) return;
    setSaveError(false);
    setBusy(true);
    const points = grade.trim() ? Number(grade) : row.grade;
    const updatedAt = new Date().toISOString();
    try {
      const saved = await onSave({
        ...row,
        status,
        feedback,
        grade: points,
        updatedAt,
        history: [
          ...row.history,
          JSON.stringify({
            answer: row.answer,
            feedback,
            grade: points,
            status,
            at: updatedAt,
            disclosure: row.disclosure,
          }),
        ],
      });
      if (saved) {
        setCheckpoint({ feedback, grade });
        setAttempted('');
      } else setSaveError(true);
    } catch {
      setSaveError(true);
    } finally {
      setBusy(false);
    }
  };
  return {
    feedback,
    setFeedback,
    grade,
    setGrade,
    busy,
    save,
    gradeError,
    saveError,
    feedbackError: attempted && !feedback.trim() ? t('feedbackRequired') : undefined,
  };
};
