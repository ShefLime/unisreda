import { LearningIllustration, PublicationCover } from '@/shared/ui';
import { useLocale } from './i18n';
export const SubjectArtwork = ({
  courseId,
  image,
  title,
}: {
  courseId: string;
  image?: string | undefined;
  title: string;
}) => {
  const { t } = useLocale();
  if (image) return <PublicationCover label={title} mark="" image={image} />;
  const variant =
    courseId === 'math' ? 'graph' : courseId === 'english' ? 'conversation' : 'reasoning';
  const labels =
    variant === 'graph'
      ? ['y = x²', 'y′ = 2x']
      : variant === 'reasoning'
        ? [t('artworkQuestion'), t('artworkArgument'), t('artworkConclusion')]
        : [t('artworkConversation'), t('artworkResponse')];
  return <LearningIllustration variant={variant} labels={labels} />;
};
