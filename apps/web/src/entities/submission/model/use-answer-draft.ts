import { useRef, useState } from 'react';
import { getDataSource, isRecord } from '@/shared/lib/data';
import { readStoredValue, removeStoredValue, writeStoredValue } from '@/shared/lib/storage';
import { useLeaveWarning } from '@/shared/lib/navigation';
import type { ISubmission } from '../data/types';

interface IAnswerValue {
  answer: string;
  assessment: string;
  file: { name: string; data: string };
}
interface IAnswerDraft {
  version: string;
  value: IAnswerValue;
}
const decodeDraft = (raw: unknown): raw is IAnswerDraft =>
  isRecord(raw) &&
  typeof raw.version === 'string' &&
  isRecord(raw.value) &&
  typeof raw.value.answer === 'string' &&
  typeof raw.value.assessment === 'string' &&
  isRecord(raw.value.file) &&
  typeof raw.value.file.name === 'string' &&
  typeof raw.value.file.data === 'string';

export const useAnswerDraft = ({
  initial,
  assignmentId,
  studentId,
  cacheScope,
  warning,
  pending = false,
}: {
  initial?: ISubmission | undefined;
  assignmentId: string;
  studentId: string;
  cacheScope: string;
  warning: string;
  pending?: boolean;
}) => {
  const key = `answer-draft/${getDataSource({ domain: 'submission', operation: 'list' })}/${cacheScope}/${studentId}/${assignmentId}`;
  const version = initial?.updatedAt ?? '';
  const locked = initial?.status === 'submitted' || initial?.status === 'accepted';
  const original = {
    answer: initial?.answer ?? '',
    assessment: initial?.selfAssessment ?? '',
    file: { name: initial?.fileName ?? '', data: initial?.fileData ?? '' },
  };
  const [loaded] = useState(() => {
    const saved = readStoredValue(key, decodeDraft);
    const restored = !locked && saved?.version === version;
    const value = restored
      ? {
          answer: saved.value.answer,
          assessment: saved.value.assessment,
          file: { name: saved.value.file.name, data: saved.value.file.data },
        }
      : original;
    return { value, restored };
  });
  const [value, setValue] = useState(loaded.value);
  const current = useRef(value);
  const [persisted, setPersisted] = useState(true);
  const dirty = !locked && JSON.stringify(value) !== JSON.stringify(original);
  const change = (patch: Partial<IAnswerValue>) => {
    const next = { ...current.current, ...patch };
    current.current = next;
    setValue(next);
    setPersisted(writeStoredValue(key, { version, value: next }));
  };
  const clear = (savedValue: IAnswerValue) => {
    if (current.current === savedValue) removeStoredValue(key);
  };
  useLeaveWarning(pending || (dirty && !persisted), warning);
  return { value, change, clear, locked, dirty, persisted, restored: loaded.restored };
};
