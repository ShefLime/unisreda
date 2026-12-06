import { Tooltip } from './tooltip';
import s from './styles.module.css';
export const HintedValue = ({
  value,
  description,
  focusable = false,
}: {
  value: string;
  description: string;
  focusable?: boolean;
}) => (
  <Tooltip label={description}>
    <span
      className={s.hintedValue}
      role="img"
      aria-label={description}
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Focus exposes the shared tooltip once per results table.
      tabIndex={focusable ? 0 : undefined}
    >
      {value}
    </span>
  </Tooltip>
);
