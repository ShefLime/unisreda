import { calendarDaysUntil, formatDate, useNow } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Tooltip } from '@/shared/ui';
import s from './styles.module.css';
export const Deadline = ({ value, active = true }: { value: string; active?: boolean }) => {
  const { t, locale } = useLocale();
  const now = useNow();
  const days = active ? calendarDaysUntil(value, now) : undefined;
  const tone = days === undefined || days > 2 ? 'neutral' : days <= 0 ? 'danger' : 'warning';
  const hint =
    days === undefined || days > 2
      ? ''
      : t(
          days < 0
            ? 'deadlineOverdue'
            : days === 0
              ? 'today'
              : days === 1
                ? 'deadlineTomorrow'
                : 'deadlineSoon',
        );
  const date = (
    <span
      className={s.deadline}
      data-tone={tone}
      role={hint ? 'img' : undefined}
      aria-label={hint ? `${formatDate(value, locale)}. ${hint}` : undefined}
      tabIndex={hint ? 0 : undefined}
    >
      <time dateTime={value}>{formatDate(value, locale)}</time>
    </span>
  );
  return hint ? <Tooltip label={hint}>{date}</Tooltip> : date;
};
