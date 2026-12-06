import type { ReactNode } from 'react';
import s from './styles.module.css';
export const IllustratedCover = ({
  children,
  tone = 'accent',
}: {
  children: ReactNode;
  tone?: 'accent' | 'positive' | 'warning';
}) => (
  <div className={s.illustratedCover} data-tone={tone} aria-hidden="true">
    {children}
  </div>
);
