import { useLocale } from '@/shared/project';
import { FilterSummary, Disclosure, Grid, Select, Stack, Toolbar } from '@/shared/ui';
import type { ReactNode } from 'react';
import type { IParticipantFilters } from '@/entities/participant';
const statuses = ['all', 'needsPractice', 'shaky', 'mastered', 'unseen'];
const kinds = ['all', 'campus', 'branch', 'partner', 'online'];
const activity = ['all', 'active', 'inactive'];
export const GroupFilters = ({
  value,
  onChange,
  regions,
  streams,
  languages,
  courseFilter,
}: {
  value: IParticipantFilters;
  onChange: (value: IParticipantFilters) => void;
  regions: { value: string; label: string }[];
  streams: { value: string; label: string }[];
  languages: string[];
  courseFilter: ReactNode;
}) => {
  const { t, label } = useLocale();
  const extraOptions: {
    id: 'region' | 'activity' | 'organization' | 'stream';
    label: string;
    text: string | undefined;
  }[] = [
    {
      id: 'region',
      label: t('region'),
      text: regions.find((row) => row.value === value.region)?.label,
    },
    { id: 'activity', label: t('activity'), text: label(value.activity) },
    { id: 'organization', label: t('organizationType'), text: label(value.organization) },
    {
      id: 'stream',
      label: t('stream'),
      text: streams.find((row) => row.value === value.stream)?.label,
    },
  ];
  const extras = extraOptions.filter((item) => value[item.id] !== 'all');
  const selected = extras.map((item) => ({
    id: item.id,
    label: `${item.label}: ${item.text ?? t('notProvided')}`,
    onRemove: () => onChange({ ...value, [item.id]: 'all' }),
  }));
  const clearExtras = () =>
    onChange({ ...value, region: 'all', activity: 'all', organization: 'all', stream: 'all' });
  return (
    <Stack>
      <Toolbar
        filters={
          <>
            {courseFilter}
            <Select
              label={t('language')}
              value={value.language}
              onChange={(language) => onChange({ ...value, language })}
              options={[
                { value: 'all', label: t('all') },
                ...languages.map((value) => ({ value, label: value })),
              ]}
            />
            <Select
              label={t('progress')}
              value={value.progress}
              onChange={(progress) => onChange({ ...value, progress })}
              options={statuses.map((value) => ({ value, label: label(value) }))}
            />
          </>
        }
      />
      <Disclosure
        collapsible
        title={`${t('additionalFilters')}${extras.length ? ` · ${extras.length}` : ''}`}
      >
        <Grid columns={2}>
          <Select
            label={t('region')}
            value={value.region}
            onChange={(region) => onChange({ ...value, region })}
            options={[{ value: 'all', label: t('all') }, ...regions]}
          />
          <Select
            label={t('activity')}
            value={value.activity}
            onChange={(activity) => onChange({ ...value, activity })}
            options={activity.map((value) => ({ value, label: label(value) }))}
          />
          <Select
            label={t('organizationType')}
            value={value.organization}
            onChange={(organization) => onChange({ ...value, organization })}
            options={kinds.map((value) => ({ value, label: label(value) }))}
          />
          <Select
            label={t('stream')}
            value={value.stream}
            onChange={(stream) => onChange({ ...value, stream })}
            options={[{ value: 'all', label: t('all') }, ...streams]}
          />
        </Grid>
      </Disclosure>
      <FilterSummary
        items={selected}
        clearLabel={t('resetAdditionalFilters')}
        removeLabel={t('removeFilter')}
        onClear={clearExtras}
      />
    </Stack>
  );
};
