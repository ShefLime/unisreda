import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useMediaQuery } from '@/shared/lib/browser';
import { Tabs } from './tabs';
import { Heading } from './heading';
import s from './styles.module.css';
export const ReadingWorkspace = ({
  sources,
  conversation,
  tools,
  labels,
  active,
  onChange,
}: {
  sources: ReactNode;
  conversation: ReactNode;
  tools: ReactNode;
  labels: { sources: string; conversation: string; tools: string; workspace: string };
  active: string;
  onChange: (value: string) => void;
}) => {
  const mobile = useMediaQuery('(max-width: 960px)');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mobile)
      ref.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus();
  }, [active, mobile]);
  const panels = [
    { value: 'sources', label: labels.sources, content: sources },
    { value: 'conversation', label: labels.conversation, content: conversation },
    { value: 'tools', label: labels.tools, content: tools },
  ];
  return mobile ? (
    <div ref={ref} className={s.readingCompact}>
      <Tabs label={labels.workspace} value={active} onChange={onChange} items={panels} />
    </div>
  ) : (
    <div className={s.readingWorkspace}>
      {panels.map((panel) => (
        <section key={panel.value} className={s.readingPanel} aria-label={panel.label}>
          <Heading level={2} size="sm">
            {panel.label}
          </Heading>
          {panel.content}
        </section>
      ))}
    </div>
  );
};
