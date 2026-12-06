import { useLocale } from '@/shared/project';
import { ContentSection, Grid, VisualChoice } from '@/shared/ui';
import { CourseCover } from './cover';
import { courseCoverStyles } from './cover-styles';
export const CourseCoverGallery = ({
  id,
  title,
  value,
  disabled,
  onChange,
}: {
  id: string;
  title: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) => {
  const { t } = useLocale();
  const matching = courseCoverStyles.filter((option) => option.courseId === id);
  const options = matching.length ? matching : courseCoverStyles;
  return (
    <ContentSection title={t('readyCovers')} level={3}>
      <Grid columns={3} compact>
        <VisualChoice
          label={t('coverAbstract')}
          selected={!value}
          disabled={disabled}
          onSelect={() => onChange('')}
        >
          <CourseCover id={id} title={title} compact />
        </VisualChoice>
        {options.map((option) => (
          <VisualChoice
            key={option.value}
            label={t(option.label)}
            selected={value === option.value}
            disabled={disabled}
            onSelect={() => onChange(option.value)}
          >
            <CourseCover id={id} title={title} variant={option.value} compact />
          </VisualChoice>
        ))}
      </Grid>
    </ContentSection>
  );
};
