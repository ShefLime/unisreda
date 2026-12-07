import type { MouseEventHandler, KeyboardEventHandler, ReactNode, Ref } from 'react';

import type { TIconName } from './icon';

export type TUiTone = 'neutral' | 'accent' | 'assistance' | 'positive' | 'warning' | 'danger';

export interface IUiConfiguration {
  fontFamily: string;
  brand: readonly [string, string, string, string, string, string, string, string, string, string];
  radius: string;
  onAccent: string;
  colors: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    controlBorder: string;
    assistance?: string;
    assistanceSoft?: string;
    navigationBackground?: string;
    navigationMuted?: string;
    positive: string;
    positiveSoft: string;
    warning: string;
    warningSoft: string;
    danger: string;
    dangerSoft: string;
  };
}

export interface IUiProviderProps {
  children: ReactNode;
  config: IUiConfiguration;
  colorScheme?: 'light' | 'dark';
}

export interface IButtonProps {
  ref?: Ref<HTMLButtonElement>;
  id?: string;
  onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
  'aria-haspopup'?: 'menu' | boolean;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  tooltip?: string | undefined;
  current?: boolean;
  pressed?: boolean;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
  expanded?: boolean | undefined;
  controls?: string | undefined;
  disabled?: boolean;
  tone?: 'primary' | 'secondary' | 'quiet' | 'danger' | 'warning';
  loading?: boolean;
  size?: 'sm' | 'md';
  leadingIcon?: TIconName;
  trailingIcon?: TIconName;
  fullWidth?: boolean;
  align?: 'start' | 'center';
  square?: boolean;
  round?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export interface IHeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3;
  size?: 'sm' | 'md' | 'lg';
  className?: string | undefined;
}

export interface IFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  description?: string | undefined;
  error?: string | undefined;
  disabled?: boolean;
  required?: boolean;
}

export interface ITextareaProps extends IFieldProps {
  minRows?: number;
  maxRows?: number;
}

export interface ITextInputProps extends IFieldProps {
  type?: 'text' | 'number' | 'date' | 'datetime-local' | 'url';
  icon?: TIconName;
}

export interface ISelectProps {
  required?: boolean;
  error?: string | undefined;
  label: string;
  value: string;
  options: readonly { value: string; label: string; leading?: ReactNode }[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

export interface ITabsProps {
  keepMounted?: boolean;
  value: string;
  onChange: (value: string) => void;
  label: string;
  items: readonly { value: string; label: string; content: ReactNode }[];
}
