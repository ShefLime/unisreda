import { FlagArtwork } from '@/shared/ui';
import { useLocale } from './i18n';
export const useLanguageName = () => {
  const { t } = useLocale();
  return (code: string) =>
    code === 'RU'
      ? t('languageRussian')
      : code === 'EN'
        ? t('languageEnglish')
        : code === 'FR'
          ? t('languageFrench')
          : code === 'CN'
            ? t('languageChinese')
            : code === 'all'
              ? t('all')
              : code;
};
export const useLanguageOptions = (withFlags = true) => {
  const name = useLanguageName();
  return (codes: readonly string[]) =>
    codes.map((code) => ({
      value: code,
      label: name(code),
      leading: withFlags && code !== 'all' ? <FlagArtwork code={code} /> : undefined,
    }));
};
