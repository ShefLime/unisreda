import { LanguageFlag, Row } from '@/shared/ui';
import { useLanguageName } from './language-options';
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
