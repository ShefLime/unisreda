import { useLocale } from '@/shared/project';
import { PublicationCover, SceneIllustration } from '@/shared/ui';
import { courseCoverStyles } from './cover-styles';
export const CourseCover = ({
  id,
  title,
  image,
  variant,
  compact = false,
}: {
  id: string;
  title: string;
  image?: string | undefined;
  variant?: string | undefined;
  compact?: boolean;
}) => {
  const { t, locale } = useLocale();
  const style = courseCoverStyles.find((option) => option.value === variant);
  if (!image && style)
    return <SceneIllustration scene={style.scene} tone={style.tone} compact={compact} />;
  const motifs = ['orbit', 'grid', 'waves'] as const;
  const mark = title
    .split(/\s+/u)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toLocaleUpperCase(locale);
  const motif = motifs[(id.codePointAt(0) ?? 0) % 3] ?? 'orbit';
  return (
    <PublicationCover
      label={t('course')}
      mark={mark}
      motif={motif}
      image={image}
      compact={compact}
    />
  );
};
