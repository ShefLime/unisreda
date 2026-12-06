import { Tooltip as MantineTooltip } from '@mantine/core';
import type { ReactElement } from 'react';
import s from './styles.module.css';
export const Tooltip = ({ label, children }: { label: string; children: ReactElement }) => (
  <MantineTooltip
    label={label}
    withArrow
    events={{ hover: true, focus: true, touch: true }}
    classNames={{ tooltip: s.tooltip }}
  >
    {children}
  </MantineTooltip>
);
