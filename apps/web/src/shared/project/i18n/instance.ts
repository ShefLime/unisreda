import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { resources } from './resources';
import type { TLocale } from './resources';

export const instance = createInstance();
const storageKey = 'unisreda.locale';
let initialization: Promise<unknown> | undefined;

const readLocale = (): TLocale => {
  try {
    return localStorage.getItem(storageKey) === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
};

const synchronizeLocale = (locale: string) => {
  document.documentElement.lang = locale;
  document.title = instance.t('documentTitle');
  try {
    localStorage.setItem(storageKey, locale);
  } catch {
    // Translation remains available when browser storage is denied.
  }
};

export const initializeI18n = async (): Promise<void> => {
  initialization ??= instance.use(initReactI18next).init({
    resources,
    lng: readLocale(),
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'en'],
    defaultNS: 'common',
    returnNull: false,
    interpolation: { escapeValue: false },
  });
  await initialization;
  synchronizeLocale(instance.resolvedLanguage ?? 'ru');
};

instance.on('languageChanged', synchronizeLocale);
