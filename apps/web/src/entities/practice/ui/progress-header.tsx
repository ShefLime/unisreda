import type { ReactNode } from 'react';
import { useLocale } from '@/shared/project';
import { Badge, Progress, Row, Stack, Text } from '@/shared/ui';
export const PracticeProgress = ({
  preview,
  exam,
  seconds,
  index,
  total,
  meta,
}: {
  preview: boolean;
  exam: boolean;
  seconds: number;
  index: number;
  total: number;
  meta?: ReactNode;
}) => {
  const { t } = useLocale();
  const remaining = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  return (
    <Stack>
      <Row justify="between">
        <Row>
          <Badge>{t(preview ? 'preview' : 'practice')}</Badge>
          {meta}
        </Row>
        {exam && (
          <Badge tone="warning">
            {t('timeRemaining')}: {remaining}
          </Badge>
        )}
        <Text size="sm">
          {index + 1}/{Math.max(total, 1)}
        </Text>
      </Row>
      <Progress value={(index / Math.max(total, 1)) * 100} label={t('progress')} />
    </Stack>
  );
};
