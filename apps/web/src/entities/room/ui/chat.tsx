import { useState } from 'react';
import type { ReactNode } from 'react';
import s from './styles.module.css';
import { useLocale } from '@/shared/project';
import {
  Card,
  ContentSection,
  EmptyState,
  IconButton,
  MessageRow,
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
  onTranslate,
  header,
}: {
  messages: string[];
  author: string;
  language: string;
  readOnly: boolean;
  onSend: (message: string) => Promise<boolean>;
  onTranslate: (message: string) => void;
  header: ReactNode;
}) => {
  const { t } = useLocale();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const rows = messages.map((raw) => {
    const split = raw.indexOf(':');
    return {
      raw,
      name: split > 0 && split < 80 ? raw.slice(0, split) : t('participant'),
      body: split > 0 && split < 80 ? raw.slice(split + 1).trimStart() : raw,
    };
  });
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
        <ScrollRegion vertical label={t('chat')} scrollToEndKey={rows.length}>
          <Stack compact>
            {!rows.length && <EmptyState title={t('emptyChat')} description={t('emptyChatHint')} />}
            {rows.map((row, index) => (
              <MessageRow
                variant="stream"
                key={index}
                author={row.name}
                own={row.name === author}
                action={
                  <IconButton
                    icon="translate"
                    label={t('translateMessage')}
                    onClick={() => onTranslate(row.raw)}
                  />
                }
              >
                {row.body}
              </MessageRow>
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
