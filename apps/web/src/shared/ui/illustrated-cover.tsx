import type { ReactNode } from 'react';
import s from './styles.module.css';
export const IllustratedCover = ({
  children,
  tone = 'accent',
  banner = false,
}: {
  children: ReactNode;
  tone?: 'accent' | 'positive' | 'warning';
  banner?: boolean;
}) => (
  <div
    className={[s.illustratedCover, banner ? s.illustratedBanner : ''].join(' ')}
    data-tone={tone}
    aria-hidden="true"
  >
    {children}
  </div>
);
