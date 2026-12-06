import { readText } from '@/shared/lib/data';
import type { IMaterial, IMaterialTranslation } from '../data/types';
export const materialTranslationLanguages = ['EN', 'FR', 'CN', 'RU'];
export const materialTranslations = (row: IMaterial): IMaterialTranslation[] =>
  row.translations ?? [
    {
      language: row.translationLanguage,
      body: row.translationBody,
      status: row.translationStatus,
    },
  ];
export const materialContent = (row: IMaterial, language: string): string => {
  const translation = materialTranslations(row).find(
    (item) => item.language === language && item.status === 'approved',
  );
  return translation?.body ?? readText(row.body, row.language === 'EN' ? 'en' : 'ru');
};
