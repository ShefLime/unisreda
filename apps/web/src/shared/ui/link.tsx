import type { MouseEvent, ReactNode } from 'react';
import s from './styles.module.css';
import { Tooltip } from './tooltip';
interface ILinkProps {
  href: string;
  children: ReactNode;
  ariaLabel?: string;
  variant?: 'text' | 'brand' | 'card' | 'row' | 'emphasis';
  selectable?: boolean;
  disabled?: boolean;
  disabledHint?: string;
  onNavigate?: (() => void) | undefined;
}
export const Link = ({
  href,
  children,
  ariaLabel,
  variant = 'text',
  selectable = false,
  disabled = false,
  disabledHint,
  onNavigate,
}: ILinkProps) => {
  if (disabled) {
    const content = (
      <span role="link" aria-disabled="true" tabIndex={0} aria-label={ariaLabel} className={s.link}>
        {children}
      </span>
    );
    return disabledHint ? <Tooltip label={disabledHint}>{content}</Tooltip> : content;
  }
  const preserveSelection = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const selection = globalThis.getSelection();
    if (
      event.detail > 0 &&
      selection &&
      !selection.isCollapsed &&
      event.currentTarget.contains(selection.anchorNode)
    )
      event.preventDefault();
  };
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      draggable={selectable ? false : undefined}
      onClick={(event) => {
        if (selectable) preserveSelection(event);
        if (
          event.defaultPrevented ||
          !onNavigate ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        onNavigate();
      }}
      className={[
        s.link,
        variant === 'card' ? s.card : '',
        variant === 'card' ? s.linkCard : '',
        variant === 'brand' ? s.linkBrand : '',
        variant === 'row' ? s.linkRow : '',
        variant === 'emphasis' ? s.linkEmphasis : '',
      ].join(' ')}
    >
      {children}
    </a>
  );
};
