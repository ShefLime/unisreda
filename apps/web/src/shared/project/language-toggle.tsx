import { Button } from '@/shared/ui';
import { useLocale } from './i18n';
export const LanguageToggle = () => {
  const { t, locale, setLocale } = useLocale();
  return (
    <Button
      tone="quiet"
      square
      ariaLabel={t('switchLanguage')}
      onClick={() => {
        void setLocale(locale === 'ru' ? 'en' : 'ru');
      }}
    >
      {t('languageName')}
    </Button>
  );
};
