import { useLocale } from '@/shared/project';
import { Button, Disclosure, Stack, Text } from '@/shared/ui';
import type { IAssistantEvent } from '../data/types';
import s from './styles.module.css';
const Message = ({ row, onSource }: { row: IAssistantEvent; onSource: (id: string) => void }) => {
  const { t } = useLocale();
  return (
    <section className={s.message}>
      {row.prompt && <Text strong>{row.prompt}</Text>}
      <Text>{row.answer}</Text>
      {row.references?.map((ref) => (
        <Button key={ref.id} tone="quiet" leadingIcon="file" onClick={() => onSource(ref.id)}>
          {ref.title} · {t('version')} {ref.version}
        </Button>
      ))}
      {!row.references?.length && row.sourceId && (
        <Button tone="quiet" onClick={() => onSource(row.sourceId)}>
          {t('showSource')}
        </Button>
      )}
    </section>
  );
};
export const AssistantMessages = ({
  rows,
  onSource,
}: {
  rows: IAssistantEvent[];
  onSource: (id: string) => void;
}) => {
  const { t } = useLocale();
  return (
    <Stack>
      {rows.length > 6 && (
        <Disclosure title={t('history')}>
          {rows.slice(0, -6).map((row) => (
            <Message key={row.id} row={row} onSource={onSource} />
          ))}
        </Disclosure>
      )}
      {rows.length ? (
        <div role="log" aria-label={t('conversation')} aria-live="polite" className={s.messages}>
          {rows.slice(-6).map((row) => (
            <Message key={row.id} row={row} onSource={onSource} />
          ))}
        </div>
      ) : (
        <Text tone="muted">{t('conversationStart')}</Text>
      )}
    </Stack>
  );
};
