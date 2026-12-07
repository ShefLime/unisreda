import type { MouseEvent, ReactNode } from 'react';
import type { TUiTone } from './types';
import s from './styles.module.css';
export const Card = ({
  children,
  className,
  onOpen,
  tone = 'neutral',
}: {
  children: ReactNode;
  className?: string | undefined;
  onOpen?: (() => void) | undefined;
  tone?: TUiTone;
}) => {
  const open = (event: MouseEvent<HTMLDivElement>) => {
    if (
      !onOpen ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (!(event.target instanceof Element)) return;
    if (!event.currentTarget.contains(event.target)) return;
    const control = event.target.closest('a, button, input, textarea, select, label, [tabindex]');
    if (control && event.currentTarget.contains(control)) return;
    const selection = globalThis.getSelection();
    if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode))
      return;
    onOpen();
  };
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events -- Pointer delegation supplements the existing keyboard-accessible action button and preserves text selection.
    <div
      className={[s.card, className ?? '', s[`card-${tone}`], onOpen ? s.actionSurface : ''].join(
        ' ',
      )}
      onClick={onOpen ? open : undefined}
    >
      {children}
    </div>
  );
};
