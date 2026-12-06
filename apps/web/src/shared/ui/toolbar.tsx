import type { ReactNode } from 'react';
import s from './styles.module.css';
export const Toolbar = ({ filters, children }: { filters?: ReactNode; children?: ReactNode }) =>
  filters || children ? (
    <div className={s.toolbar}>
      {filters && <div className={s.toolbarFilters}>{filters}</div>}
      {children && <div className={s.toolbarActions}>{children}</div>}
    </div>
  ) : null;
export const DescriptionList = ({
  items,
  grid = false,
}: {
  items: { label: string; value: ReactNode }[];
  grid?: boolean;
}) => (
  <dl className={[s.descriptionList, grid ? s.descriptionGrid : ''].join(' ')}>
    {items.map((item) => (
      <div key={item.label}>
        <dt>{item.label}</dt>
        <dd>{item.value}</dd>
      </div>
    ))}
  </dl>
);
