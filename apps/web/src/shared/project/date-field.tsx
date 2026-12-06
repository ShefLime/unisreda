import { DateInput } from '@/shared/ui';
import { useLocale } from './i18n/use-locale';
export const DateField = ({
  label,
  value,
  onChange,
  dateOnly = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  dateOnly?: boolean;
}) => {
  const { t, locale } = useLocale();
  return (
    <DateInput
      label={label}
      value={value}
      onChange={onChange}
      locale={locale}
      dateOnly={dateOnly}
      labels={{
        nextMonth: t('calendarNextMonth'),
        previousMonth: t('calendarPreviousMonth'),
        nextYear: t('calendarNextYear'),
        previousYear: t('calendarPreviousYear'),
        nextDecade: t('calendarNextDecade'),
        previousDecade: t('calendarPreviousDecade'),
        yearLevelControl: t('calendarDecades'),
        monthLevelControl: t('calendarMonths'),
        hours: t('hours'),
        minutes: t('minutes'),
        confirm: t('confirmDate'),
      }}
    />
  );
};
