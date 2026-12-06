import { useState } from 'react';
import type { ReactNode } from 'react';
import s from './styles.module.css';
import { RoomMessage } from './message';
import { messageTranslation } from '../model/message-translation';
import { useLocale } from '@/shared/project';
import {
  Card,
  ContentSection,
  EmptyState,
  Button,
  LanguagePicker,
  Text,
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
  const [targets, setTargets] = useState<Record<number, string>>({});
  const [bulkLanguage, setBulkLanguage] = useState('');
  const translationOptions = [
    { value: 'RU', label: t('languageRussian') },
    { value: 'EN', label: t('languageEnglish') },
    { value: 'FR', label: t('languageFrench') },
  ];
  const hasTranslations = Object.values(targets).some(Boolean);
  const translateAll = (target: string) => {
    setBulkLanguage(target);
    setTargets(
      Object.fromEntries(
        messages.map((message, index) => [
          index,
          (messageTranslation(message).source ?? language) === target ? '' : target,
        ]),
      ),
    );
  };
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
      <ContentSection
        title={t('chat')}
        actions={
          messages.length > 0 &&
          (bulkLanguage ? (
            <Button
              tone="secondary"
              leadingIcon="close"
              onClick={() => {
                setTargets({});
                setBulkLanguage('');
              }}
            >
              {t('hideAllTranslations')}
            </Button>
          ) : (
            <LanguagePicker
              label={t('translateAllMessages')}
              triggerLabel={t('translateAllMessages')}
              icon="translate"
              value={bulkLanguage}
              options={translationOptions}
              onChange={translateAll}
            />
          ))
        }
      >
        {bulkLanguage && !hasTranslations && (
          <Text size="sm" tone="muted">
            {t('messagesAlreadyInLanguage')}
          </Text>
        )}
        {bulkLanguage && Object.keys(targets).length < messages.length && (
          <Text size="sm" tone="muted">
            {t('translationNewMessages')}
          </Text>
        )}
        {hasTranslations && (
          <Text size="sm" tone="muted">
            {t('wordLookupHint')}
          </Text>
        )}
        <ScrollRegion vertical label={t('chat')} scrollToEndKey={messages.length}>
          <Stack compact>
            {!messages.length && (
              <EmptyState title={t('emptyChat')} description={t('emptyChatHint')} />
            )}
            {messages.map((message, index) => (
              <RoomMessage
                key={index}
                message={message}
                author={author}
                language={language}
                target={targets[index] ?? ''}
                bulk={Boolean(bulkLanguage)}
                onTargetChange={(value) => {
                  setBulkLanguage('');
                  setTargets((current) => ({ ...current, [index]: value }));
                }}
              />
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
