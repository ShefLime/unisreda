import type { ReactNode } from 'react';
import { Icon } from './icon';
import type { TIconName } from './icon';

import s from './styles.module.css';
export const ResourceContext = ({
  children,
  icon = 'file',
}: {
  children: ReactNode;
  icon?: TIconName;
}) => (
  <div className={s.resourceContext}>
    <span className={s.resourceMark}>
      <Icon name={icon} size={19} />
    </span>
    <div className={s.resourceContextText}>{children}</div>
  </div>
);
