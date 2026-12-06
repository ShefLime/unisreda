import { UnstyledButton } from '@mantine/core';
import type { ReactNode } from 'react';
import { Icon } from './icon';
import s from './styles.module.css';
export const VisualChoice = ({
  label,
  selected,
  disabled = false,
  onSelect,
  children,
}: {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
  children: ReactNode;
}) => (
  <UnstyledButton
    type="button"
    className={s.visualChoice}
    aria-label={label}
    aria-pressed={selected}
    disabled={disabled}
    onClick={onSelect}
  >
    {children}
    <span className={s.visualChoiceLabel}>
      {label}
      {selected && <Icon name="check" size={16} />}
    </span>
  </UnstyledButton>
);
