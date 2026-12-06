import type { ReactNode } from 'react';
import { useLocale } from '@/shared/project';
import { FilterSummary, Select, Stack, Toolbar } from '@/shared/ui';

export const AnalyticsFilters = ({
  courseFilter,
  support,
  onSupport,
  group,
  onGroup,
  stream,
  onStream,
  groups,
  streams,
}: {
  courseFilter: ReactNode;
  support: string;
  onSupport: (value: string) => void;
  group: string;
  onGroup: (value: string) => void;
  stream: string;
  onStream: (value: string) => void;
  groups: { value: string; label: string }[];
  streams: { value: string; label: string }[];
}) => {
  const { t } = useLocale();
  const selected = [
    { id: 'group', value: group, title: t('groups'), options: groups, onRemove: () => onGroup('') },
    {
      id: 'stream',
      value: stream,
      title: t('stream'),
      options: streams,
      onRemove: () => onStream(''),
    },
  ].filter((item) => item.value !== '');
  return (
    <Stack compact>
      <Toolbar
        filters={
          <>
            {courseFilter}
            <Select
              label={t('supportFilter')}
              value={support}
              onChange={onSupport}
              options={[
                { value: 'all', label: t('all') },
                { value: 'needed', label: t('needsSupport') },
                { value: 'none', label: t('noSupportNeeded') },
              ]}
            />
            <Select
              label={t('groups')}
              value={group}
              onChange={onGroup}
              options={[{ value: '', label: t('all') }, ...groups]}
            />
            <Select
              label={t('stream')}
              value={stream}
              onChange={onStream}
              options={[{ value: '', label: t('all') }, ...streams]}
            />
          </>
        }
      />
      <FilterSummary
        items={selected.map((item) => ({
          id: item.id,
          label: `${item.title}: ${item.options.find((row) => row.value === item.value)?.label ?? t('notProvided')}`,
          onRemove: item.onRemove,
        }))}
        clearLabel={t('clearFilters')}
        removeLabel={t('removeFilter')}
        onClear={() => {
          onGroup('');
          onStream('');
        }}
      />
    </Stack>
  );
};
