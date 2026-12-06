import { useLocale } from '@/shared/project';
import { Button, IconButton, Notice, Row, ScrollRegion, Stack, Text } from '@/shared/ui';
import type { ICourseSource } from '../data/context';
import s from './styles.module.css';
export const AssistantSources = ({
  rows,
  selectedId,
  onSelect,
  onOpen,
}: {
  rows: ICourseSource[];
  selectedId: string;
  onSelect: (id: string) => void;
  onOpen: (id: string) => void;
}) => {
  const { t } = useLocale();
  const selected = selectedId ? rows.find((row) => row.id === selectedId) : rows[0];
  return (
    <Stack>
      {rows.map((row) => (
        <Button
          key={row.id}
          tone={row.id === selected?.id ? 'secondary' : 'quiet'}
          align="start"
          onClick={() => onSelect(row.id)}
        >
          {row.title}
        </Button>
      ))}
      {selected ? (
        <>
          <Row>
            <Text size="sm" tone="muted">
              {t('version')} {selected.version}
            </Text>
            <IconButton
              icon="chevron"
              label={t('openMaterial')}
              onClick={() => onOpen(selected.id)}
            />
          </Row>
          <div className={s.sourceText}>
            <ScrollRegion vertical label={selected.title}>
              <Text>{selected.text}</Text>
            </ScrollRegion>
          </div>
        </>
      ) : (
        <Notice title={t('sources')} tone="warning">
          {t(selectedId ? 'sourceUnavailable' : 'noSource')}
        </Notice>
      )}
    </Stack>
  );
};
