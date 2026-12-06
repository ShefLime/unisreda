import { isRecord } from '@/shared/lib/data';
export interface ISubmissionDisclosure {
  hints: number;
  sources: number;
  steps: number;
  blocked: number;
  violations: number;
  policy: string;
  at: string;
  references: { id: string; title: string; version: number }[];
}
export const isSubmissionDisclosure = (value: unknown): value is ISubmissionDisclosure =>
  isRecord(value) &&
  ['hints', 'sources', 'steps', 'blocked', 'violations'].every(
    (key) => typeof value[key] === 'number' && Number.isFinite(value[key]) && value[key] >= 0,
  ) &&
  typeof value.policy === 'string' &&
  typeof value.at === 'string' &&
  Array.isArray(value.references) &&
  value.references.every(
    (ref) =>
      isRecord(ref) &&
      typeof ref.id === 'string' &&
      typeof ref.title === 'string' &&
      typeof ref.version === 'number' &&
      Number.isFinite(ref.version),
  );
