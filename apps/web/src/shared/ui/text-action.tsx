import type { ReactNode } from 'react';
import { UnstyledButton } from '@mantine/core';
import s from './styles.module.css';
export const TextAction = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => (
  <UnstyledButton type="button" className={s.textAction} onClick={onClick}>
    {children}
  </UnstyledButton>
);
