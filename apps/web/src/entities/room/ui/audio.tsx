import { useState } from 'react';
import { useLocale } from '@/shared/project';
import { Button, ContentSection, Link, Row, Stack, Text, TextInput } from '@/shared/ui';
import type { IRoom } from '../data/types';
import { meetingLink } from '../model/meeting-link';
export const RoomAudio = ({
  row,
  teacher,
  onSave,
}: {
  row: IRoom;
  teacher: boolean;
  onSave: (row: IRoom) => Promise<boolean>;
}) => {
  const { t } = useLocale();
  const meeting = meetingLink(row.meetingUrl);
  const [url, setUrl] = useState(meeting);
  return (
    <Stack>
      <Text size="sm" tone="muted">
        {t('audioNeedsService')}
      </Text>
      <Link href={meeting} disabled={!meeting} disabledHint={t('meetingNotCreated')}>
        {t('joinMeeting')}
      </Link>
      {teacher && (
        <>
          <TextInput label={t('meetingUrl')} type="url" value={url} onChange={setUrl} />
          <Row justify="end">
            {' '}
            <Button
              disabled={Boolean(url.trim()) && !meetingLink(url)}
              onClick={() => {
                void onSave({ ...row, meetingUrl: meetingLink(url) });
              }}
            >
              {t('save')}
            </Button>
          </Row>
        </>
      )}
      <ContentSection title={t('transcript')} level={3}>
        <Text>{row.transcript || t('empty')}</Text>
      </ContentSection>
    </Stack>
  );
};
