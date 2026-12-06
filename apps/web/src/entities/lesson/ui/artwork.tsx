import { useLocale } from '@/shared/project';
import { IllustratedCover, PublicationCover } from '@/shared/ui';
import { lessonArtwork } from '../model/artwork';
import { MathArtwork } from './math-artwork';
import { LawArtwork } from './law-artwork';
import { LanguageArtwork } from './language-artwork';
export const LessonArtwork = ({
  title,
  image,
  banner = false,
}: {
  title: string;
  image?: string | undefined;
  banner?: boolean;
}) => {
  const { t } = useLocale();
  if (image) return <PublicationCover label={title} mark="" image={image} />;
  const kind = lessonArtwork(title);
  if (kind === 'chain' || kind === 'product' || kind === 'function')
    return (
      <IllustratedCover banner={banner}>
        <MathArtwork kind={kind} />
      </IllustratedCover>
    );
  if (kind === 'treaty' || kind === 'position' || kind === 'note') {
    const labels =
      kind === 'treaty'
        ? [t('artworkText'), t('artworkContext')]
        : kind === 'position'
          ? [t('artworkEvidence'), t('artworkArgument'), t('artworkConclusion')]
          : [t('artworkQuestion'), t('artworkReasons'), t('artworkConclusion')];
    return (
      <IllustratedCover tone="positive" banner={banner}>
        <LawArtwork kind={kind} labels={labels} />
      </IllustratedCover>
    );
  }
  if (kind === 'argument' || kind === 'compromise' || kind === 'follow-up') {
    const labels =
      kind === 'argument'
        ? [t('artworkSuggest'), t('artworkBecause')]
        : kind === 'compromise'
          ? [t('artworkUnderstand'), t('artworkWhatIf'), t('artworkAgreement')]
          : [t('artworkAgree'), t('artworkRecord'), t('artworkFollowUp')];
    return (
      <IllustratedCover tone="warning" banner={banner}>
        <LanguageArtwork kind={kind} labels={labels} />
      </IllustratedCover>
    );
  }
  const mark = title
    .split(/\s+/u)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toLocaleUpperCase();
  return <PublicationCover label={t('lesson')} mark={mark} />;
};
