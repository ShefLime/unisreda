import { useLocale } from '@/shared/project';
import { Checkbox, ContentSection, Grid, Text } from '@/shared/ui';
export const TeacherSources = ({
  sources,
  selected,
  onChange,
}: {
  sources: { id: string; title: string }[];
  selected: string[] | null;
  onChange: (ids: string[]) => void;
}) => {
  const { t } = useLocale();
  const ids = selected ?? sources.map((row) => row.id);
  return (
    <ContentSection title={t('sources')}>
      <Grid columns={2} compact>
        {sources.map((row) => (
          <Checkbox
            key={row.id}
            label={row.title}
            checked={ids.includes(row.id)}
            onChange={(checked) =>
              onChange(checked ? [...ids, row.id] : ids.filter((id) => id !== row.id))
            }
          />
        ))}
      </Grid>
      {!ids.length && <Text tone="muted">{t('noSource')}</Text>}
    </ContentSection>
  );
};
