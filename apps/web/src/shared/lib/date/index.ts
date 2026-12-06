import dayjs from 'dayjs';
import 'dayjs/locale/ru';

export const formatDate = (value: string, locale: string, includeTime = true): string => {
  const date = dayjs(value).locale(locale);
  return date.isValid() ? date.format(includeTime ? 'D MMM YYYY, HH:mm' : 'D MMM YYYY') : value;
};
export { useNow } from './use-now';
export const calendarDaysUntil = (value: string, now: number): number | undefined => {
  const date = dayjs(value);
  return date.isValid() ? date.startOf('day').diff(dayjs(now).startOf('day'), 'day') : undefined;
};
