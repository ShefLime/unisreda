import { useLocale } from '@/shared/project';
import { Badge, Select, Stack, Text } from '@/shared/ui';
export const PolicySummary = ({
  value,
  compact = false,
  descriptionOnly = false,
}: {
  value: string;
  compact?: boolean;
  descriptionOnly?: boolean;
}) => {
  const { t, label } = useLocale();
  const description =
    value === 'free'
      ? t('policyFree')
      : value === 'exam'
        ? t('policyExam')
        : value === 'assignment'
          ? t('policyAssignment')
          : t('policyStudy');
  return (
    <Stack>
      {!descriptionOnly && (
        <Badge
          tone="assistance"
          icon="sparkles"
          hint={compact ? description : undefined}
          ariaLabel={compact ? `${t('policy')}: ${label(value)}. ${description}` : undefined}
        >
          {t(compact ? 'policyShort' : 'policy')}: {label(value)}
        </Badge>
      )}
      {!compact && (
        <Text size={descriptionOnly ? 'md' : 'sm'} tone="muted">
          {description}
        </Text>
      )}
    </Stack>
  );
};
export const PolicySelect = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const { t, label } = useLocale();
  return (
    <Select
      label={t('policy')}
      value={value}
      onChange={onChange}
      options={['free', 'study', 'assignment', 'exam'].map((value) => ({
        value,
        label: label(value),
      }))}
    />
  );
};
