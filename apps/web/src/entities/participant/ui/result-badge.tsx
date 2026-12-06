import { useLocale } from '@/shared/project';
import { Badge } from '@/shared/ui';

export const ParticipantResult = ({ value }: { value: number | undefined }) => {
  const { t } = useLocale();
  return (
    <Badge
      tone={
        value === undefined
          ? 'neutral'
          : value >= 80
            ? 'positive'
            : value >= 60
              ? 'warning'
              : 'danger'
      }
    >
      {value === undefined ? t('insufficientData') : `${value}%`}
    </Badge>
  );
};
