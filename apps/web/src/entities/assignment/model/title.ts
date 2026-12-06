import { readText } from '@/shared/lib/data';
import type { IAssignment } from '../data/types';
import prefixes from '../data/title-prefixes.json';
export const assignmentTitle = (item: IAssignment, locale: 'ru' | 'en') => {
  const title = readText(item.title, locale);
  const prefix = prefixes.find((value) =>
    title.toLocaleLowerCase(locale).startsWith(value.toLocaleLowerCase(locale)),
  );
  return prefix ? title.slice(prefix.length).trimStart() : title;
};
