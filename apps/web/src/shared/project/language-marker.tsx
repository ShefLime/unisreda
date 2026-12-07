import { FlagArtwork, LanguageFlag, Row } from '@/shared/ui';
import { useLocale } from './i18n';

const useLanguageName = () => {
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
export const LanguageMarker = ({ code }: { code: string }) => {
  const name = useLanguageName();
  return (
    <Row>
      {code
        .split(/[\s/,·]+/u)
        .filter(Boolean)
        .map((value) => (
          <LanguageFlag key={value} code={value} label={name(value)} />
        ))}
    </Row>
  );
};
export const useLanguageOptions = () => {
  const name = useLanguageName();
  return (codes: readonly string[]) =>
    codes.map((code) => ({
      value: code,
      label: name(code),
      leading: code === 'all' ? undefined : <FlagArtwork code={code} />,
    }));
};
