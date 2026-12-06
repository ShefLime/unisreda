import type { ReactNode } from 'react';
import { Icon } from './icon';

import s from './styles.module.css';
export const ResourceContext = ({ children }: { children: ReactNode }) => (
  <div className={s.resourceContext}>
    <span className={s.resourceMark}>
      <Icon name="file" size={19} />
    </span>
    <div className={s.resourceContextText}>{children}</div>
  </div>
);
