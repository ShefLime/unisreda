import type { ReactNode } from 'react';
import type { TIconName } from './icon';
import { Icon } from './icon';
import s from './styles.module.css';

export interface IKeyFact {
  label: string;
  value: ReactNode;
  icon?: TIconName;
  tone?: 'neutral' | 'accent' | 'positive' | 'warning' | 'danger';
}
export const KeyFacts = ({
  items,
  compact = false,
  prominent = false,
  labelFirst = false,
  plain = false,
}: {
  items: readonly IKeyFact[];
  compact?: boolean;
  prominent?: boolean;
  labelFirst?: boolean;
  plain?: boolean;
}) => (
  <dl
    className={[
      s.keyFacts,
      compact ? s.keyFactsCompact : '',
      prominent ? s.keyFactsProminent : '',
      labelFirst ? s.keyFactsLabelFirst : '',
      plain ? s.keyFactsPlain : '',
    ].join(' ')}
  >
    {items.map((item) => (
      <div key={item.label} data-tone={item.tone ?? 'accent'}>
        <dt>
          {item.icon && <Icon name={item.icon} size={labelFirst ? 26 : 18} />}
          {item.label}
        </dt>
        <dd>{item.value}</dd>
      </div>
    ))}
  </dl>
);
