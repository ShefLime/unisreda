import { Tabs as MantineTabs } from '@mantine/core';

import type { ITabsProps } from './types';
import s from './styles.module.css';

export const Tabs = ({ value, onChange, label, items, keepMounted = false }: ITabsProps) => (
  <MantineTabs
    value={value}
    onChange={(next) => {
      if (next !== null) onChange(next);
    }}
    keepMounted={keepMounted}
    classNames={{ list: s.tabsList, tab: s.tab, panel: s.tabPanel }}
  >
    <MantineTabs.List aria-label={label}>
      {items.map((item) => (
        <MantineTabs.Tab key={item.value} value={item.value}>
          {item.label}
        </MantineTabs.Tab>
      ))}
    </MantineTabs.List>
    {items.map((item) => (
      <MantineTabs.Panel key={item.value} value={item.value}>
        {item.content}
      </MantineTabs.Panel>
    ))}
  </MantineTabs>
);
