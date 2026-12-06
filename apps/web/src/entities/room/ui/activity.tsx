import { calendarDaysUntil, formatDate, useNow } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Stack, Text } from '@/shared/ui';
import type { IRoom } from '../data/types';

export const RoomActivity = ({ row }: { row: IRoom }) => {
  const { t, locale } = useLocale();
  const now = useNow();
  const days = row.lastMessageAt ? calendarDaysUntil(row.lastMessageAt, now) : undefined;
  return (
    <Stack compact>
      <Text size="sm">
        {row.messages.length === 0
          ? t('emptyChat')
          : row.lastMessageAt && days !== undefined
            ? formatDate(row.lastMessageAt, locale)
            : t('messageDateUnknown')}
      </Text>
      {row.messages.length > 0 && days !== undefined && (
        <Badge dot tone={days >= -1 ? 'positive' : days >= -7 ? 'warning' : 'neutral'}>
          {t(days >= -1 ? 'roomRecentlyActive' : days >= -7 ? 'roomActiveWeek' : 'roomQuiet')}
        </Badge>
      )}
    </Stack>
  );
};
