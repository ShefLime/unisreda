import { useState } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Dialog, Heading, IconButton, Row, Stack, Text, Textarea } from '@/shared/ui';
import s from './styles.module.css';
import type { IRoom } from '../data/types';
export const RoomTopic = ({
  row,
  teacher,
  onSave,
}: {
  row: IRoom;
  teacher: boolean;
  onSave: (row: IRoom) => Promise<boolean>;
}) => {
  const { t, locale } = useLocale();
  const [opened, setOpened] = useState(false);
  const [topic, setTopic] = useState(readText(row.topic, locale));
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try {
      if (await onSave({ ...row, topic: { ...row.topic, [locale]: topic } })) setOpened(false);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <div className={s.roomTopic}>
        <Row justify="between" wrap={false}>
          <Stack compact>
            <Text size="sm" tone="muted">
              {t('roomTopic')}
            </Text>
            <Heading level={2} size="md" className={s.topicTitle}>
              {readText(row.topic, locale)}
            </Heading>
          </Stack>
          {teacher && (
            <IconButton
              icon="edit"
              label={t('assignTopic')}
              onClick={() => {
                setTopic(readText(row.topic, locale));
                setOpened(true);
              }}
            />
          )}
        </Row>
      </div>
      <Dialog
        opened={opened}
        title={t('assignTopic')}
        closeLabel={t('close')}
        onClose={() => setOpened(false)}
      >
        <Stack>
          <Textarea label={t('roomTopic')} value={topic} onChange={setTopic} />
          <Row justify="end">
            <Button
              loading={busy}
              onClick={() => {
                void save();
              }}
            >
              {t('save')}
            </Button>
          </Row>
        </Stack>
      </Dialog>
    </>
  );
};
