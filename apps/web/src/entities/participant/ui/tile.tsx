import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, IconButton, Progress, ResourceCard, Row, Text } from '@/shared/ui';
import type { IParticipant } from '../data/types';

export const ParticipantTile = ({
  row,
  progress,
  onOpen,
}: {
  row: IParticipant;
  progress: number | undefined;
  onOpen: () => void;
}) => {
  const { t, locale } = useLocale();
  const name = readText(row.name, locale);
  return (
    <ResourceCard
      title={name}
      titleAction={onOpen}
      onOpen={onOpen}
      meta={<Badge>{row.language}</Badge>}
      footer={
        <Row>
          <Text size="sm">{readText(row.region, locale)}</Text>
          <Badge tone={row.active ? 'positive' : 'neutral'}>
            {t(row.active ? 'active' : 'inactive')}
          </Badge>
        </Row>
      }
      actions={
        <IconButton icon="chevron" label={`${t('participantProfile')}: ${name}`} onClick={onOpen} />
      }
    >
      <Row justify="between">
        <Text>{t('averageResult')}</Text>
        <Text strong>{progress === undefined ? t('insufficientData') : `${progress}%`}</Text>
      </Row>
      {progress !== undefined && (
        <Progress value={progress} label={`${t('averageResult')}: ${name}`} />
      )}
    </ResourceCard>
  );
};
