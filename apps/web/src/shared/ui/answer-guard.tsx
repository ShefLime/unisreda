import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Text } from './primitives';
import s from './styles.module.css';

export const AnswerGuard = ({
  active,
  message,
  children,
}: {
  active: boolean;
  message: string;
  children: ReactNode;
}) => {
  const root = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    if (!active) return;
    const node = root.current;
    if (!node) return;
    const prevent = (event: Event) => {
      event.preventDefault();
      setBlocked(true);
    };
    const clipboard = (event: Event) => {
      const selection = document.getSelection();
      const contains = (target: Node | null | undefined) =>
        Boolean(target && node.contains(target));
      if (
        contains(event.target instanceof Node ? event.target : null) ||
        contains(selection?.anchorNode) ||
        contains(selection?.focusNode)
      )
        prevent(event);
    };
    const beforeInput = (event: Event) => {
      if (
        'inputType' in event &&
        [
          'insertFromPaste',
          'insertFromPasteAsQuotation',
          'insertFromDrop',
          'insertFromYank',
        ].includes(String(event.inputType))
      )
        prevent(event);
    };
    document.addEventListener('copy', clipboard, true);
    document.addEventListener('cut', clipboard, true);
    node.addEventListener('paste', prevent, true);
    node.addEventListener('drop', prevent, true);
    node.addEventListener('dragstart', prevent, true);
    node.addEventListener('beforeinput', beforeInput, true);
    return () => {
      document.removeEventListener('copy', clipboard, true);
      document.removeEventListener('cut', clipboard, true);
      node.removeEventListener('paste', prevent, true);
      node.removeEventListener('drop', prevent, true);
      node.removeEventListener('dragstart', prevent, true);
      node.removeEventListener('beforeinput', beforeInput, true);
    };
  }, [active]);
  return (
    <div
      ref={root}
      className={s.answerGuard}
      data-answer-guard={active ? 'active' : undefined}
      onKeyDownCapture={(event) => {
        if (!active) return;
        if (
          ((event.ctrlKey || event.metaKey) && ['KeyC', 'KeyV', 'KeyX'].includes(event.code)) ||
          (event.shiftKey && ['Insert', 'Delete'].includes(event.key)) ||
          (event.ctrlKey && event.key === 'Insert')
        ) {
          event.preventDefault();
          setBlocked(true);
        }
      }}
    >
      {children}
      {active && (
        <div role="status" aria-live="polite" className={s.answerGuardHint}>
          {blocked && <Text size="sm">{message}</Text>}
        </div>
      )}
    </div>
  );
};
