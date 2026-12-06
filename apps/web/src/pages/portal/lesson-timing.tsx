import type { ILesson } from '@/entities/lesson';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Stack, Text } from '@/shared/ui';
import type { IPortalContext } from './types';
export const LessonTiming = ({ ctx, lesson }: { ctx: IPortalContext; lesson: ILesson }) => {
  const { t, label, locale } = useLocale();
  const practice = ctx.data.practice.rows.find((row) => row.id === lesson.practiceId);
  return (
    <Stack compact>
      <Text size="sm" tone="muted">
        {formatDate(lesson.date, locale)}
      </Text>
      <Text size="sm">
        {t('lesson')}: {lesson.duration} {t('minutes')}
        {practice ? ` · ${label(practice.kind)}: ${practice.minutes} ${t('minutes')}` : ''}
      </Text>
    </Stack>
  );
};
