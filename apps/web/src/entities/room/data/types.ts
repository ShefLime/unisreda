import { isRecord, isText, isStrings } from '@/shared/lib/data';
import type { ILocalizedText } from '@/shared/lib/data';
export interface IRoom {
  id: string;
  courseId: string;
  title: ILocalizedText;
  language: string;
  topic: ILocalizedText;
  members: string[];
  notes: string;
  glossary: ILocalizedText;
  messages: string[];
  lastMessageAt?: string;
  meetingUrl: string;
  transcript: string;
}
export const isRoom = (value: unknown): value is IRoom =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.courseId === 'string' &&
  isText(value.title) &&
  typeof value.language === 'string' &&
  isText(value.topic) &&
  isStrings(value.members) &&
  typeof value.notes === 'string' &&
  isText(value.glossary) &&
  isStrings(value.messages) &&
  (value.lastMessageAt === undefined || typeof value.lastMessageAt === 'string') &&
  typeof value.meetingUrl === 'string' &&
  typeof value.transcript === 'string';
