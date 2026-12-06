import { roomTitle } from '../model/title';
import { useRoomPresence } from '../model/use-room-presence';
import s from './styles.module.css';
import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { sentencePreview } from '@/shared/lib/text';
import { useLocale } from '@/shared/project';
import { Badge, Icon, IconButton, ResourceCard, Row, Stack, Text } from '@/shared/ui';
import type { IRoom } from '../data/types';
export const RoomTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  currentUserId = '',
  messagesInHeader = false,
}: {
  item: IRoom;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  currentUserId?: string;
  messagesInHeader?: boolean;
}) => {
  const { t, locale } = useLocale();
  const presence = useRoomPresence(currentUserId);
  const online = item.members.filter((id) => presence.statusFor(id) === 'online').length;
  const known = item.members.some((id) => presence.statusFor(id) !== 'unknown');
  const presenceLabel = t('roomPresenceCount')
    .replace('{online}', String(online))
    .replace('{total}', String(item.members.length));
  return (
    <ResourceCard
      titleLines={2}
      onOpen={actions ? undefined : onOpen}
      title={roomTitle(item, locale)}
      meta={
        meta ?? (
          <Row>
            <Badge tone="accent">{item.language}</Badge>
            <Badge
              icon="users"
              tone={online > 0 ? 'positive' : 'neutral'}
              ariaLabel={known ? presenceLabel : `${t('members')}: ${item.members.length}`}
              hint={known ? presenceLabel : undefined}
            >
              {known ? `${online}/${item.members.length} ${t('onlineShort')}` : item.members.length}
            </Badge>
            {messagesInHeader && (
              <Badge icon="message" ariaLabel={`${t('messagesCount')}: ${item.messages.length}`}>
                {item.messages.length}
              </Badge>
            )}
          </Row>
        )
      }
      footer={
        <div className={s.topicPreview}>
          <Text>{readText(item.topic, locale)}</Text>
        </div>
      }
      actions={
        <>
          {actions}
          <IconButton
            icon="chevron"
            label={openLabel ?? `${t('openRoom')}: ${roomTitle(item, locale)} · ${item.language}`}
            onClick={onOpen}
          />
        </>
      }
    >
      {children}
      {!messagesInHeader && (
        <Row>
          <Icon name="message" size={16} />
          <Text size="sm" tone="muted">
            {t('messagesCount')}: {item.messages.length}
          </Text>
        </Row>
      )}
      <Stack compact>
        <Text size="sm" tone="muted">
          {t('latestMessage')}
        </Text>
        <div className={s.messagePreview}>
          <Text size="sm">
            {item.messages.length
              ? sentencePreview(item.messages.at(-1) ?? '', locale, 1)
              : t('emptyChat')}
          </Text>
        </div>
      </Stack>
    </ResourceCard>
  );
};
