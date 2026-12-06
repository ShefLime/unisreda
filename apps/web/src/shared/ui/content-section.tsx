import type { ReactNode } from 'react';
import { Heading } from './heading';
import { Icon } from './icon';
import type { TIconName } from './icon';
import s from './styles.module.css';

export const ContentSection = ({
  title,
  children,
  level = 2,
  icon,
  accent = false,
}: {
  title: string;
  children: ReactNode;
  level?: 2 | 3;
  icon?: TIconName;
  accent?: boolean;
}) => (
  <section aria-label={title} className={s.stack}>
    <Heading
      level={level}
      size="sm"
      className={[s.sectionHeading, accent ? s.sectionAccent : ''].join(' ')}
    >
      {icon && <Icon name={icon} />}
      {title}
    </Heading>
    {children}
  </section>
);

export const Disclosure = ({
  title,
  children,
  collapsible = false,
}: {
  title: string;
  children: ReactNode;
  collapsible?: boolean;
}) =>
  collapsible ? (
    <details className={s.disclosure}>
      <summary>{title}</summary>
      <div className={s.stack}>{children}</div>
    </details>
  ) : (
    <ContentSection title={title} level={3}>
      {children}
    </ContentSection>
  );
