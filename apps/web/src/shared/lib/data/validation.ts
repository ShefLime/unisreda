export interface ILocalizedText {
  ru: string;
  en: string;
}
export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
export const isText = (value: unknown): value is ILocalizedText =>
  isRecord(value) && typeof value.ru === 'string' && typeof value.en === 'string';
export const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');
export const localText = (value: string): ILocalizedText => ({ ru: value, en: value });
export const readText = (value: ILocalizedText, locale: 'ru' | 'en'): string => value[locale];
export const createId = (): string => crypto.randomUUID();
