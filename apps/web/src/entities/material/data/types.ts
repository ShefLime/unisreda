import { isRecord, isText } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface IMaterialTranslation {
  language: string;
  body: string;
  status: string;
}
const isTranslation = (value: unknown): value is IMaterialTranslation =>
  isRecord(value) &&
  typeof value.language === 'string' &&
  typeof value.body === 'string' &&
  typeof value.status === 'string';
export interface IMaterial {
  translations?: IMaterialTranslation[];
  topic?: ILocalizedText;
  studentAllowed?: boolean;
  id: string;
  courseId: string;
  title: ILocalizedText;
  body: ILocalizedText;
  kind: string;
  owner: string;
  version: number;
  published: boolean;
  aiAllowed: boolean;
  language: string;
  translationLanguage: string;
  translationBody: string;
  translationStatus: string;
  fileName: string;
  fileData: string;
}
export const isMaterial = (value: unknown): value is IMaterial =>
  isRecord(value) &&
  (value.translations === undefined ||
    (Array.isArray(value.translations) && value.translations.every(isTranslation))) &&
  (value.topic === undefined || isText(value.topic)) &&
  (value.studentAllowed === undefined || typeof value.studentAllowed === 'boolean') &&
  typeof value.id === 'string' &&
  typeof value.courseId === 'string' &&
  isText(value.title) &&
  isText(value.body) &&
  typeof value.kind === 'string' &&
  typeof value.owner === 'string' &&
  typeof value.version === 'number' &&
  typeof value.published === 'boolean' &&
  typeof value.aiAllowed === 'boolean' &&
  typeof value.language === 'string' &&
  typeof value.translationLanguage === 'string' &&
  typeof value.translationBody === 'string' &&
  typeof value.translationStatus === 'string' &&
  typeof value.fileName === 'string' &&
  typeof value.fileData === 'string';
