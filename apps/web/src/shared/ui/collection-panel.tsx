import type { ReactNode } from 'react';
import { ScrollRegion } from './scroll-region';
import s from './styles.module.css';

export const CollectionPanel = ({
  label,
  header,
  children,
}: {
  label: string;
  header?: ReactNode;
  children: ReactNode;
}) => (
  <div className={s.collectionPanel}>
    {header && <div className={s.collectionHeader}>{header}</div>}
    <ScrollRegion viewport label={label}>
      {children}
    </ScrollRegion>
  </div>
);
