import en from './locales/en/common.json';
import ru from './locales/ru/common.json';

export const resources = { ru: { common: ru }, en: { common: en } };
export type TLocale = keyof typeof resources;
export type TTranslationKey = keyof typeof ru;
