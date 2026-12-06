import '@mantine/dates/styles.layer.css';
import { DatePickerInput, DateTimePicker } from '@mantine/dates';
import { formatDate } from '@/shared/lib/date';
import { Icon } from './icon';
import s from './styles.module.css';

export interface IDateInputLabels {
  nextMonth: string;
  previousMonth: string;
  nextYear: string;
  previousYear: string;
  nextDecade: string;
  previousDecade: string;
  yearLevelControl: string;
  monthLevelControl: string;
  hours: string;
  minutes: string;
  confirm: string;
}
export const DateInput = ({
  label,
  value,
  onChange,
  locale,
  labels,
  dateOnly = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  locale: string;
  labels: IDateInputLabels;
  dateOnly?: boolean;
}) => {
  const dateFormat = locale === 'ru' ? 'D MMMM YYYY' : 'MMM D, YYYY';
  const timeFormat = '24h';
  const shared = {
    label,
    locale,
    ariaLabels: labels,
    leftSection: <Icon name="calendar" size={18} />,
    classNames: {
      input: s.input,
      label: s.label,
      day: s.calendarDay,
      calendarHeaderControl: s.calendarControl,
      calendarHeaderLevel: s.calendarControl,
      monthsListControl: s.calendarControl,
      yearsListControl: s.calendarControl,
    },
    popoverProps: { withinPortal: true, trapFocus: true, classNames: { dropdown: s.dropdown } },
  };
  return dateOnly ? (
    <DatePickerInput
      {...shared}
      value={value || null}
      onChange={(next) => onChange(next ?? '')}
      valueFormat={dateFormat}
    />
  ) : (
    <DateTimePicker
      {...shared}
      value={value.replace('T', ' ') || null}
      onChange={(next) => onChange(next?.replace(' ', 'T') ?? '')}
      valueFormat={(next) => formatDate(next, locale)}
      timePickerProps={{
        format: timeFormat,
        hoursInputLabel: labels.hours,
        minutesInputLabel: labels.minutes,
      }}
      submitButtonProps={{ 'aria-label': labels.confirm, className: s.calendarControl }}
    />
  );
};
