import { LanguageFlag } from '@/shared/ui';
import { useLocale } from './i18n';
export const LanguageToggle = () => {
  const { t, locale, setLocale } = useLocale();
  return (
    <LanguageFlag
      code={locale.toUpperCase()}
      label={`${t('switchLanguage')}: ${t(locale === 'ru' ? 'languageRussian' : 'languageEnglish')}`}
      onClick={() => {
        void setLocale(locale === 'ru' ? 'en' : 'ru');
      }}
    />
  );
};
