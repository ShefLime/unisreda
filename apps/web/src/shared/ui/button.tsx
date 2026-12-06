import { Tooltip } from './tooltip';
import { Button as MantineButton } from '@mantine/core';

import type { IButtonProps } from './types';
import { Icon } from './icon';
import s from './styles.module.css';

export const Button = ({
  children,
  tooltip,
  current,
  pressed,
  onClick,
  ariaLabel,
  expanded,
  controls,
  disabled = false,
  tone = 'primary',
  loading = false,
  size = 'md',
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  align = 'center',
  square = false,
  round = false,
  type = 'button',
  ...targetProps
}: IButtonProps) => {
  const control = (
    <MantineButton
      {...targetProps}
      type={type}
      variant={tone === 'quiet' ? 'subtle' : tone === 'secondary' ? 'default' : 'filled'}
      disabled={disabled}
      loading={loading}
      size={size}
      fullWidth={fullWidth}
      aria-label={ariaLabel}
      aria-pressed={pressed}
      aria-current={current ? 'page' : undefined}
      aria-expanded={expanded ?? targetProps['aria-expanded']}
      aria-controls={controls ?? targetProps['aria-controls']}
      aria-busy={loading}
      classNames={{
        inner: align === 'start' ? s.buttonInnerStart : s.buttonInner,
        label: s.buttonLabel,
      }}
      leftSection={leadingIcon ? <Icon name={leadingIcon} size={18} /> : undefined}
      rightSection={trailingIcon ? <Icon name={trailingIcon} size={18} /> : undefined}
      onClick={onClick}
      className={[s.button, s[tone], square ? s.square : '', round ? s.round : ''].join(' ')}
    >
      {children}
    </MantineButton>
  );
  return tooltip ? (
    <Tooltip label={tooltip}>
      {disabled ? (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Focus exposes the explanation for an unavailable action without creating another action.
        <span className={s.disabledHint} role="img" aria-label={tooltip} tabIndex={0}>
          {control}
        </span>
      ) : (
        control
      )}
    </Tooltip>
  ) : (
    control
  );
};
