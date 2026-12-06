import { isRecord, isText } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface IOrganization {
  id: string;
  kind: string;
  title: ILocalizedText;
}
export interface IStream {
  id: string;
  title: ILocalizedText;
}
const isOrganization = (value: unknown): value is IOrganization =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  ['branch', 'campus', 'partner', 'online'].includes(String(value.kind)) &&
  isText(value.title);
const isStream = (value: unknown): value is IStream =>
  isRecord(value) && typeof value.id === 'string' && isText(value.title);
export interface IParticipant {
  organization?: IOrganization;
  stream?: IStream;
  id: string;
  name: ILocalizedText;
  region: ILocalizedText;
  language: string;
  groupId: string;
  progress: number;
  active: boolean;
}
export const isParticipant = (value: unknown): value is IParticipant =>
  isRecord(value) &&
  (value.organization === undefined || isOrganization(value.organization)) &&
  (value.stream === undefined || isStream(value.stream)) &&
  typeof value.id === 'string' &&
  isText(value.name) &&
  isText(value.region) &&
  typeof value.language === 'string' &&
  typeof value.groupId === 'string' &&
  typeof value.progress === 'number' &&
  typeof value.active === 'boolean';
