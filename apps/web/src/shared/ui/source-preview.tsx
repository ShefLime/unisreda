import { Text } from './primitives';
import s from './styles.module.css';
export const SourcePreview = ({
  text,
  fileName = '',
  image = '',
  tone = 'neutral',
}: {
  text: string;
  fileName?: string;
  image?: string;
  tone?: 'neutral' | 'positive' | 'warning' | 'accent';
}) => {
  const hasImage = /^data:image\/(png|jpeg|webp);base64,/u.test(image);
  return (
    <div className={s.sourcePreview} data-tone={tone}>
      {hasImage ? (
        <img src={image} alt={fileName} loading="lazy" />
      ) : (
        <div className={s.sourceExcerpt}>{text && <Text>{text}</Text>}</div>
      )}
      {fileName && (
        <Text size="sm" tone="muted">
          {fileName}
        </Text>
      )}
    </div>
  );
};
