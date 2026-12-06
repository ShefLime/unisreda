import { LessonArtwork } from '@/entities/lesson';
import { PracticeArtwork } from '@/entities/practice';
import { SceneIllustration } from '@/shared/ui';
export const ActivityArtwork = ({
  kind,
  courseId,
  title,
  format,
  image,
  sameTopic,
}: {
  kind: string;
  courseId: string;
  title: string;
  format: string;
  image: string | undefined;
  sameTopic: boolean;
}) => {
  if (image) return <LessonArtwork title={title} image={image} />;
  if (kind === 'practice') return <PracticeArtwork kind={format} />;
  if (kind === 'material' || sameTopic)
    return (
      <SceneIllustration
        scene={courseId === 'law' ? 'documents' : courseId === 'math' ? 'geometry' : 'globe'}
        tone={courseId === 'law' ? 'positive' : courseId === 'math' ? 'accent' : 'warning'}
      />
    );
  return <LessonArtwork title={title} />;
};
