import { readText } from '@/shared/lib/data';
import type { IRoom } from '../data/types';
export const roomTitle = (row: IRoom, locale: 'ru' | 'en') =>
  readText(row.title, locale)
    .split('·')
    .map((part) => part.trim())
    .filter((part) => part.toLocaleUpperCase() !== row.language.toLocaleUpperCase())
    .join(' · ') || readText(row.topic, locale);
