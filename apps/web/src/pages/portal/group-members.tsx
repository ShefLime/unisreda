import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { ParticipantTile } from '@/entities/participant';
import type { IParticipant } from '@/entities/participant';
import { ResponsiveList, Card, IconButton, Grid, Table, TextAction } from '@/shared/ui';

export const GroupMembers = ({
  rows,
  progress,
  onOpen,
}: {
  rows: IParticipant[];
  progress: Record<string, number | undefined>;
  onOpen: (id: string) => void;
}) => {
  const { t, locale } = useLocale();
  return (
    <ResponsiveList
      compact={
        <Grid columns={2}>
          {rows.map((row) => (
            <ParticipantTile
              key={row.id}
              row={row}
              progress={progress[row.id]}
              onOpen={() => onOpen(row.id)}
            />
          ))}
        </Grid>
      }
      full={
        <Card>
          <Table
            label={t('groups')}
            actionLabel={t('actions')}
            headers={[
              t('student'),
              t('region'),
              t('language'),
              t('averageResult'),
              t('activity'),
              '',
            ]}
            rows={rows.map((row) => [
              <TextAction key={row.id} onClick={() => onOpen(row.id)}>
                {readText(row.name, locale)}
              </TextAction>,
              readText(row.region, locale),
              row.language,
              progress[row.id] === undefined ? t('insufficientData') : `${progress[row.id]}%`,
              t(row.active ? 'active' : 'inactive'),
              <IconButton
                key={row.id}
                icon="chevron"
                label={`${t('participantProfile')}: ${readText(row.name, locale)}`}
                onClick={() => onOpen(row.id)}
              />,
            ])}
          />
        </Card>
      }
    />
  );
};
