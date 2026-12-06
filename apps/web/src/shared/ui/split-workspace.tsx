import { useState } from 'react';
import type { ReactNode } from 'react';
import { useMediaQuery } from '@/shared/lib/browser';
import { Tabs } from './tabs';
import s from './styles.module.css';

export const SplitWorkspace = ({
  main,
  aside,
  mainLabel,
  asideLabel,
  label,
}: {
  main: ReactNode;
  aside: ReactNode;
  mainLabel: string;
  asideLabel: string;
  label: string;
}) => {
  const narrow = useMediaQuery('(max-width: 1000px)');
  const [active, setActive] = useState('main');
  const items = [
    { value: 'main', label: mainLabel, content: main },
    { value: 'aside', label: asideLabel, content: aside },
  ];
  return narrow ? (
    <div className={s.splitTabs}>
      <Tabs value={active} onChange={setActive} label={label} keepMounted items={items} />
    </div>
  ) : (
    <div className={s.splitWorkspace}>
      <div>{main}</div>
      <div className={s.splitAside}>{aside}</div>
    </div>
  );
};
