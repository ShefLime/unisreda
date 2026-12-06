import { useState } from 'react';
import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Button, Card, ContentSection, Row, Stack, Text, Workspace } from '@/shared/ui';
import type { IRoom } from '../data/types';
import { MessageTranslation } from './message-translation';
import { RoomChat } from './chat';
import { RoomTopic } from './topic';
import { RoomTools } from './tools';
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
      <Workspace
        main={
          <Stack>
            <RoomTopic row={row} teacher={teacher} onSave={onSave} />
            <RoomChat
              messages={row.messages}
              author={author}
              language={row.language}
              readOnly={teacher && observer}
              onTranslate={setSelected}
              onSend={(body) => onSave({ ...row, messages: [...row.messages, body] })}
            />
            <RoomTools row={row} teacher={teacher} onSave={onSave} />
          </Stack>
        }
        aside={
          <Stack>
            <Card>
              <ContentSection title={t('members')}>
                {memberSummary}
                {members}
              </ContentSection>
            </Card>
            <Card>
              <ContentSection title={t('materials')}>{materials}</ContentSection>
            </Card>
            <Card>
              <ContentSection title={t('glossary')}>
                <Text>{readText(row.glossary, locale)}</Text>
              </ContentSection>
            </Card>
          </Stack>
        }
      />
      <MessageTranslation message={selected} onClose={() => setSelected('')} />
    </Stack>
  );
};
