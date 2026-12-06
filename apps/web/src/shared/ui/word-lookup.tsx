import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Popover, UnstyledButton } from '@mantine/core';
import { Heading } from './heading';
import { IconButton } from './primitives';
import s from './styles.module.css';
interface IWordEntry {
  word: string;
  content: ReactNode;
}
const LookupWord = ({
  word,
  content,
  label,
  closeLabel,
}: {
  word: string;
  content: ReactNode;
  label: string;
  closeLabel: string;
}) => {
  const [opened, setOpened] = useState(false);
  const popupRole = 'dialog';
  useEffect(() => {
    if (!opened) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpened(false);
    };
    window.addEventListener('keydown', closeOnEscape, true);
    return () => window.removeEventListener('keydown', closeOnEscape, true);
  }, [opened]);
  return (
    <Popover
      opened={opened}
      onChange={setOpened}
      position="bottom-start"
      withinPortal
      trapFocus
      returnFocus
      transitionProps={{ duration: 0, exitDuration: 0 }}
    >
      <Popover.Target>
        <UnstyledButton
          type="button"
          className={s.lookupWord}
          aria-label={`${label}: ${word}`}
          aria-haspopup={popupRole}
          onClick={() => setOpened(!opened)}
        >
          {word}
        </UnstyledButton>
      </Popover.Target>
      <Popover.Dropdown
        className={s.wordDefinition}
        role={popupRole}
        aria-label={`${label}: ${word}`}
      >
        <div className={s.translationHeading}>
          <Heading level={3}>{word}</Heading>
          <IconButton icon="close" label={closeLabel} onClick={() => setOpened(false)} />
        </div>
        {content}
      </Popover.Dropdown>
    </Popover>
  );
};
export const WordLookup = ({
  text,
  entries,
  label,
  closeLabel,
}: {
  text: string;
  entries: IWordEntry[];
  label: string;
  closeLabel: string;
}) => {
  const tokens = text.split(/(\p{L}+(?:[’'-]\p{L}+)*)/u);
  return (
    <div className={s.wordLookupText}>
      {tokens.map((token, index) => {
        const entry = entries.find(
          (item) => item.word.toLocaleLowerCase() === token.toLocaleLowerCase(),
        );
        return entry ? (
          <LookupWord
            key={index}
            word={token}
            content={entry.content}
            label={label}
            closeLabel={closeLabel}
          />
        ) : (
          token
        );
      })}
    </div>
  );
};
