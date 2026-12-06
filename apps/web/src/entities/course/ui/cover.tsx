import { useLocale } from '@/shared/project';
import { PublicationCover } from '@/shared/ui';
export const CourseCover = ({
  id,
  title,
  image,
}: {
  id: string;
  title: string;
  image?: string | undefined;
}) => {
  const { t, locale } = useLocale();
  const motifs = ['orbit', 'grid', 'waves'] as const;
  const mark = title
    .split(/\s+/u)
    .filter((word) => word.length > 2)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toLocaleUpperCase(locale);
  const motif = motifs[(id.codePointAt(0) ?? 0) % 3] ?? 'orbit';
  return <PublicationCover label={t('course')} mark={mark} motif={motif} image={image} />;
};
