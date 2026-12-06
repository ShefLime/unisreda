import { useState } from 'react';
import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Button, Card, ContentSection, Grid, Row, Stack, Text } from '@/shared/ui';
import type { IRoom } from '../data/types';
import { MessageTranslation } from './message-translation';
import { RoomChat } from './chat';
import { RoomTopic } from './topic';
import { RoomTools } from './tools';
import s from './styles.module.css';
export const RoomConversation = ({
  row,
  teacher,
  author,
  materials,
  members,
  memberSummary,
  onSave,
}: {
  row: IRoom;
  teacher: boolean;
  author: string;
  materials: ReactNode;
  members: ReactNode;
  memberSummary: ReactNode;
  onSave: (row: IRoom) => Promise<boolean>;
}) => {
  const { t, locale } = useLocale();
  const [observer, setObserver] = useState(teacher);
  const [selected, setSelected] = useState('');
  return (
    <Stack>
      {teacher && (
        <Row justify="between">
          {observer ? <Badge>{t('observer')}</Badge> : <span />}
          <Button
            tone="secondary"
            leadingIcon={observer ? 'message' : 'eye'}
            onClick={() => setObserver(!observer)}
          >
            {t(observer ? 'intervene' : 'observe')}
          </Button>
        </Row>
      )}
      <div className={s.roomWorkspace}>
        <div className={s.roomMain}>
          <Stack>
            <RoomChat
              header={<RoomTopic row={row} teacher={teacher} onSave={onSave} />}
              messages={row.messages}
              author={author}
              language={row.language}
              readOnly={teacher && observer}
              onTranslate={setSelected}
              onSend={(body) => onSave({ ...row, messages: [...row.messages, body] })}
            />
            <Grid columns={2} align="start">
              <Card>
                <ContentSection title={t('materials')}>{materials}</ContentSection>
              </Card>
              <Card>
                <ContentSection title={t('glossary')}>
                  <Text>{readText(row.glossary, locale)}</Text>
                </ContentSection>
              </Card>
            </Grid>
          </Stack>
        </div>
        <div className={s.roomAside}>
          <Stack>
            <RoomTools row={row} teacher={teacher} onSave={onSave} />
            <Card>
              <ContentSection title={t('members')}>
                {memberSummary}
                {members}
              </ContentSection>
            </Card>
          </Stack>
        </div>
      </div>
      <MessageTranslation message={selected} onClose={() => setSelected('')} />
    </Stack>
  );
};
