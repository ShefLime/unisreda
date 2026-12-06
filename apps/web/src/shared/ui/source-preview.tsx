import { Icon } from './icon';
import { Text } from './primitives';
import s from './styles.module.css';
export const SourcePreview = ({
  text,
  fileName,
  image,
  tone = 'neutral',
}: {
  text: string;
  fileName: string;
  image: string;
  tone?: 'neutral' | 'positive' | 'warning';
}) => {
  const hasImage = /^data:image\/(png|jpeg|webp);base64,/u.test(image);
  return (
    <div className={s.sourcePreview} data-tone={tone}>
      {hasImage ? (
        <img src={image} alt={fileName} loading="lazy" />
      ) : (
        <div className={s.sourceExcerpt}>
          <span className={s.sourceIcon}>
            <Icon name="file" size={24} />
          </span>
          {text && <Text>{text}</Text>}
        </div>
      )}
      {fileName && (
        <Text size="sm" tone="muted">
          {fileName}
        </Text>
      )}
    </div>
  );
};
