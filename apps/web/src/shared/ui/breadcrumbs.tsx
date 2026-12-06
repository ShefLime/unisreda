import type { ReactNode } from 'react';
import { Icon } from './icon';
import { Link } from './link';
import { Heading } from './heading';
import { IconButton } from './primitives';
import s from './styles.module.css';

export interface IBreadcrumb {
  label: string;
  href?: string;
  current?: boolean;
  meta?: ReactNode;
}
export const Breadcrumbs = ({
  label,
  items,
  onBack,
  backLabel,
}: {
  label: string;
  items: IBreadcrumb[];
  onBack?: (() => void) | undefined;
  backLabel?: string;
}) => (
  <nav aria-label={label} className={s.breadcrumbs}>
    {onBack && <IconButton icon="chevron-left" label={backLabel ?? label} onClick={onBack} />}
    <ol>
      {items.map((item, index) => (
        <li
          key={`${item.href ?? item.label}/${index}`}
          aria-current={item.current ? 'page' : undefined}
        >
          {index > 0 && <Icon name="chevron" size={14} />}
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <Heading size="sm" className={s.breadcrumbCurrent}>
              {item.label}
            </Heading>
          )}
          {item.meta}
        </li>
      ))}
    </ol>
  </nav>
);
