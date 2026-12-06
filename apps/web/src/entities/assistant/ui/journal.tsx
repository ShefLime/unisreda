import { useState } from 'react';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Button, IconButton, Card, Disclosure, Row, Stack, Text } from '@/shared/ui';
import type { IAssistantEvent } from '../data/types';
export const AssistantJournal = ({
  events,
  onSource,
}: {
  events: IAssistantEvent[];
  onSource: (id: string) => void;
}) => {
  const { t, label, locale } = useLocale();
  const [limit, setLimit] = useState(10);
  const rows = [...events].sort((a, b) => b.at.localeCompare(a.at));
  return (
    <Stack>
      {rows.slice(0, limit).map((event) => (
        <Card key={event.id}>
          <Stack>
            <Row>
              <Text size="sm" tone="muted">
                {formatDate(event.at, locale)}
              </Text>
              <Badge>{label(event.action ?? event.kind)}</Badge>
              <Badge
                tone={
                  event.decision === 'blocked' || event.kind === 'blocked' ? 'warning' : 'neutral'
                }
              >
                {label(event.decision ?? (event.kind === 'blocked' ? 'blocked' : 'allowed'))}
              </Badge>
            </Row>
            <Text size="sm">
              {t('policy')}: {label(event.policy)}
              {event.topicTitle ? ` · ${event.topicTitle}` : ''}
            </Text>
            {event.prompt && (
              <>
                <Text strong>{t('request')}</Text>
                <Text>{event.prompt}</Text>
              </>
            )}
            <Text strong>{t('answer')}</Text>
            <Text>{event.answer}</Text>
            {event.references?.map((ref) => (
              <Disclosure
                key={ref.id}
                title={`${t('source')}: ${ref.title} · ${t('version')} ${ref.version}`}
              >
                <Text>{ref.quote}</Text>
                <IconButton icon="chevron" label={t('open')} onClick={() => onSource(ref.id)} />
              </Disclosure>
            ))}
            {!event.references?.length && event.sourceId && (
              <Button tone="quiet" onClick={() => onSource(event.sourceId)}>
                {t('showSource')}
              </Button>
            )}
            {event.progress && (
              <Disclosure title={t('learningContext')}>
                <Text>
                  {t('theory')}: {event.progress.theory ?? t('insufficientData')} ·{' '}
                  {t('application')}: {event.progress.application ?? t('insufficientData')} ·{' '}
                  {t('problems')}: {event.progress.problems ?? t('insufficientData')}
                </Text>
              </Disclosure>
            )}
          </Stack>
        </Card>
      ))}
      {!rows.length && <Text tone="muted">{t('emptyJournal')}</Text>}
      {rows.length > limit && (
        <Button tone="secondary" onClick={() => setLimit(limit + 10)}>
          {t('showMore')}
        </Button>
      )}
    </Stack>
  );
};
