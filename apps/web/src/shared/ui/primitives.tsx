import type { ReactNode } from 'react';

import { Button } from './button';
import { TextAction } from './text-action';
import { Heading } from './heading';
import { Icon } from './icon';
import { Tooltip } from './tooltip';
import type { TIconName } from './icon';
import type { TUiTone } from './types';
import s from './styles.module.css';

export const Text = ({
  children,
  tone = 'default',
  size = 'md',
  strong = false,
  as = 'p',
}: {
  children: ReactNode;
  tone?: 'default' | 'muted';
  size?: 'sm' | 'md' | 'lg';
  strong?: boolean;
  as?: 'p' | 'span' | 'div';
}) => {
  const Component = as;
  return (
    <Component
      className={[s.text, s[`text-${tone}`], s[`text-${size}`], strong ? s.strong : ''].join(' ')}
    >
      {children}
    </Component>
  );
};

export { Card } from './card';

export const Badge = ({
  children,
  tone = 'neutral',
  dot = false,
  icon,
  ariaLabel,
  hint,
}: {
  children: ReactNode;
  tone?: TUiTone;
  dot?: boolean;
  icon?: TIconName;
  ariaLabel?: string | undefined;
  hint?: string | undefined;
}) => {
  const content = (
    <span
      className={[s.badge, s[`badge-${tone}`]].join(' ')}
      role={ariaLabel || hint ? 'img' : undefined}
      aria-label={ariaLabel ?? hint}
      tabIndex={hint ? 0 : undefined}
    >
      {icon && <Icon name={icon} size={16} />}
      {dot && <span className={s.dot} aria-hidden="true" />}
      {children}
    </span>
  );
  return hint ? <Tooltip label={hint}>{content}</Tooltip> : content;
};

export const Progress = ({ value, label }: { value: number; label: string }) => {
  const progress = Math.min(100, Math.max(0, value));
  return (
    <div
      className={s.progress}
      role="progressbar"
      aria-label={label}
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span className={s.progressFill} style={{ inlineSize: `${progress}%` }} />
    </div>
  );
};

export const Notice = ({
  title,
  children,
  tone = 'accent',
}: {
  title: string;
  children: ReactNode;
  tone?: 'accent' | 'positive' | 'warning' | 'danger';
}) => (
  <div
    className={[s.notice, s[`badge-${tone}`]].join(' ')}
    role={tone === 'danger' ? 'alert' : 'status'}
  >
    <Icon name={tone === 'danger' || tone === 'warning' ? 'alert' : 'info'} />
    <div>
      <Text strong>{title}</Text>
      <Text size="sm" as="div">
        {children}
      </Text>
    </div>
  </div>
);

export const Skeleton = ({ label }: { label: string }) => (
  <div className={s.skeletonGroup} role="status">
    <Text size="sm" tone="muted">
      {label}
    </Text>
    <span className={s.skeleton} aria-hidden="true" />
    <span className={s.skeleton} aria-hidden="true" />
    <span className={s.skeletonShort} aria-hidden="true" />
  </div>
);

export const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction,
  visual,
  inlineAction = false,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  visual?: ReactNode;
  inlineAction?: boolean;
}) => (
  <div className={s.empty}>
    {visual ? (
      <div className={s.emptyVisual}>{visual}</div>
    ) : (
      <span className={s.emptyIcon}>
        <Icon name="search" size={26} />
      </span>
    )}
    <Heading level={3}>{title}</Heading>
    <div className={s.emptyCopy}>
      <Text tone="muted">{description}</Text>
      {inlineAction && actionLabel && onAction && (
        <TextAction onClick={onAction}>{actionLabel}</TextAction>
      )}
    </div>
    {!inlineAction && actionLabel && onAction && (
      <Button tone="secondary" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);

export const IconButton = ({
  id,
  icon,
  iconSize = 20,
  label,
  tooltip,
  onClick,
  expanded,
  controls,
  disabled = false,
  loading = false,
}: {
  id?: string;
  disabled?: boolean;
  loading?: boolean;
  icon: TIconName;
  iconSize?: number;
  expanded?: boolean;
  controls?: string;
  label: string;
  tooltip?: string;
  onClick: () => void;
}) => (
  <Button
    {...(id ? { id } : {})}
    tooltip={tooltip ?? label}
    disabled={disabled}
    loading={loading}
    tone="quiet"
    square
    ariaLabel={label}
    expanded={expanded}
    controls={controls}
    onClick={onClick}
  >
    <Icon name={icon} size={iconSize} />
  </Button>
);
