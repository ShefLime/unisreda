import type { ReactNode } from 'react';
import s from './styles.module.css';
export const Stats = ({
  label,
  items,
}: {
  label: string;
  items: readonly { label: string; value: ReactNode }[];
}) => (
  <dl className={s.stats} aria-label={label}>
    {items.map((item) => (
      <div key={item.label} className={s.stat}>
        <dt className={s.statLabel}>{item.label}</dt>
        <dd className={s.statValue}>{item.value}</dd>
      </div>
    ))}
  </dl>
);
