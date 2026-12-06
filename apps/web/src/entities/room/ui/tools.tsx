import { useState } from 'react';
import { useLeaveWarning } from '@/shared/lib/navigation';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Card, FormActions, Row, Stack, Tabs, Text, Textarea } from '@/shared/ui';
import { RoomRecap } from './recap';
import { RoomAudio } from './audio';
import { RoomLanguageHelp } from './language-help';
import type { IRoom } from '../data/types';
export const RoomTools = ({
  row,
  teacher,
  onSave,
}: {
  row: IRoom;
  teacher: boolean;
  onSave: (row: IRoom) => Promise<boolean>;
}) => {
  const { t, locale } = useLocale();
  const [tab, setTab] = useState('notes');
  const [notes, setNotes] = useState(row.notes);
  const [summary, setSummary] = useState(false);
  const [questions, setQuestions] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const dirty = notes !== row.notes;
  useLeaveWarning(dirty, t('unsavedNotesWarning'));
  const save = async () => {
    setBusy(true);
    try {
      setSaved(await onSave({ ...row, notes }));
    } finally {
      setBusy(false);
    }
  };
  const items = [
    {
      value: 'notes',
      label: t('notesTab'),
      content: (
        <Stack>
          <Textarea
            label={t('notes')}
            value={notes}
            onChange={setNotes}
            disabled={busy}
            minRows={4}
          />
          <FormActions>
            {saved && !dirty && (
              <Text size="sm" tone="muted">
                {t('notesSaved')}
              </Text>
            )}
            <Button
              loading={busy}
              disabled={!dirty}
              onClick={() => {
                void save();
              }}
            >
              {t('save')}
            </Button>
          </FormActions>
        </Stack>
      ),
    },
    {
      value: 'language',
      label: t('languageHelp'),
      content: (
        <Stack>
          <Row>
            <Button tone="secondary" onClick={() => setSummary(!summary)}>
              {t('summary')}
            </Button>
            <Button tone="secondary" onClick={() => setQuestions(!questions)}>
              {t('discussionQuestions')}
            </Button>
          </Row>
          <RoomLanguageHelp glossary={readText(row.glossary, locale)} language={row.language} />
          {summary && <RoomRecap topic={readText(row.topic, locale)} messages={row.messages} />}
          {questions && (
            <Text>
              {t('aiQuestion')} {readText(row.topic, locale)}
            </Text>
          )}
        </Stack>
      ),
    },
    {
      value: 'audio',
      label: t('audioTab'),
      content: <RoomAudio row={row} teacher={teacher} onSave={onSave} />,
    },
  ];
  return (
    <Card>
      <Tabs keepMounted value={tab} onChange={setTab} label={t('roomTools')} items={items} />
    </Card>
  );
};
