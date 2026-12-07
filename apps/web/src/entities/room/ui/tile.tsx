import { roomTitle } from '../model/title';
import { useRoomPresence } from '../model/use-room-presence';
import s from './styles.module.css';
import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { sentencePreview } from '@/shared/lib/text';
import { LanguageMarker, useLocale } from '@/shared/project';
import { Badge, Icon, IconButton, ResourceCard, Row, Text } from '@/shared/ui';
import type { IRoom } from '../data/types';
export const RoomTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  currentUserId = '',
}: {
  item: IRoom;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  currentUserId?: string;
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
            <LanguageMarker code={item.language} />
            <Badge
              icon="users"
              tone={online > 0 ? 'positive' : 'neutral'}
              ariaLabel={known ? presenceLabel : `${t('members')}: ${item.members.length}`}
              hint={known ? presenceLabel : undefined}
            >
              {known ? `${online}/${item.members.length} ${t('onlineShort')}` : item.members.length}
            </Badge>
            <Badge icon="message" hint={`${t('messagesCount')}: ${item.messages.length}`}>
              {item.messages.length}
            </Badge>
          </Row>
        )
      }
      footer={
        <div className={s.topicPreview}>
          <Text strong>{readText(item.topic, locale)}</Text>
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
      <div className={s.messageBubble} aria-label={t('latestMessage')}>
        {item.messages.length > 0 && (
          <Row>
            <Icon name="message" size={16} />
            <Text size="sm" tone="muted">
              {t('latestChatMessage')}
            </Text>
          </Row>
        )}
        <div className={s.messagePreview}>
          <Text size="sm">
            {item.messages.length
              ? sentencePreview(item.messages.at(-1) ?? '', locale, 1)
              : t('emptyChat')}
          </Text>
        </div>
      </div>
    </ResourceCard>
  );
};
