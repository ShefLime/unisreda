import { useState } from 'react';
import type { ReactNode } from 'react';
import s from './styles.module.css';
import { RoomMessage } from './message';
import { useLocale } from '@/shared/project';
import {
  Card,
  ContentSection,
  EmptyState,
  MessageComposer,
  Stack,
  ScrollRegion,
} from '@/shared/ui';
export const RoomChat = ({
  messages,
  author,
  language,
  readOnly,
  onSend,
  header,
}: {
  messages: string[];
  author: string;
  language: string;
  readOnly: boolean;
  onSend: (message: string) => Promise<boolean>;
  header: ReactNode;
}) => {
  const { t } = useLocale();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const send = async () => {
    if (!message.trim() || readOnly || busy) return;
    setBusy(true);
    try {
      if (await onSend(`${author}: ${message.trim()}`)) setMessage('');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Card className={s.chatPanel}>
      {header}
      <ContentSection title={t('chat')}>
        <ScrollRegion vertical label={t('chat')} scrollToEndKey={messages.length}>
          <Stack compact>
            {!messages.length && (
              <EmptyState title={t('emptyChat')} description={t('emptyChatHint')} />
            )}
            {messages.map((message, index) => (
              <RoomMessage key={index} message={message} author={author} language={language} />
            ))}
          </Stack>
        </ScrollRegion>
        {!readOnly && (
          <MessageComposer
            variant="integrated"
            label={t('message')}
            placeholder={t(
              language === 'FR'
                ? 'roomPlaceholderFrench'
                : language === 'EN'
                  ? 'roomPlaceholderEnglish'
                  : 'roomPlaceholderRussian',
            )}
            value={message}
            onChange={setMessage}
            busy={busy}
            sendLabel={t('send')}
            onSend={() => {
              void send();
            }}
          />
        )}
      </ContentSection>
    </Card>
  );
};
