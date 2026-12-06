import { LanguageFlag } from '@/shared/ui';
import { useLocale } from './i18n';

export const LanguageMarker = ({ code }: { code: string }) => {
  const { t } = useLocale();
  const label =
    code === 'RU'
      ? t('languageRussian')
      : code === 'EN'
        ? t('languageEnglish')
        : code === 'FR'
          ? t('languageFrench')
          : code;
  return <LanguageFlag code={code} label={label} />;
};
