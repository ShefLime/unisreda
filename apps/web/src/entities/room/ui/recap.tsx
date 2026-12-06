import { useLocale } from '@/shared/project';
import { ContentSection, MessageRow, Stack, Text } from '@/shared/ui';

export const RoomRecap = ({ topic, messages }: { topic: string; messages: string[] }) => {
  const { t } = useLocale();
  return (
    <ContentSection title={t('discussionRecap')}>
      <Text strong>{topic}</Text>
      <Stack compact>
        {messages.slice(-4).map((message, index) => {
          const split = message.indexOf(':');
          return (
            <MessageRow key={index} author={split > 0 ? message.slice(0, split) : t('participant')}>
              {split > 0 ? message.slice(split + 1).trimStart() : message}
            </MessageRow>
          );
        })}
      </Stack>
    </ContentSection>
  );
};
