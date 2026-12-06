import { useTranslation } from 'react-i18next';

import { resources } from './resources';
import type { TLocale, TTranslationKey } from './resources';

interface ILocale {
  locale: TLocale;
  t: (key: TTranslationKey) => string;
  label: (key: string) => string;
  setLocale: (locale: TLocale) => Promise<void>;
}

export const useLocale = (): ILocale => {
  const { t, i18n } = useTranslation('common');
  const locale = i18n.resolvedLanguage === 'en' ? 'en' : 'ru';
  const translate = (key: TTranslationKey): string => t(key);
  const setLocale = async (nextLocale: TLocale): Promise<void> => {
    await i18n.changeLanguage(nextLocale);
  };

  const label = (key: string): string =>
    Object.entries(resources[locale].common).find(([name]) => name === key)?.[1] ?? key;
  return { t: translate, label, locale, setLocale };
};
