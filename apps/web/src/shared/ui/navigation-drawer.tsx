import { Drawer } from '@mantine/core';
import type { ReactNode } from 'react';
import s from './styles.module.css';
export const NavigationDrawer = ({
  opened,
  onClose,
  title,
  closeLabel,
  children,
}: {
  opened: boolean;
  onClose: () => void;
  title: ReactNode;
  closeLabel: string;
  children: ReactNode;
}) => (
  <Drawer
    opened={opened}
    onClose={onClose}
    title={title}
    position="left"
    size="20rem"
    closeButtonProps={{ 'aria-label': closeLabel }}
    classNames={{
      content: `${s.dialog} ${s.navigationDrawer}`,
      header: s.dialogHeader,
      title: s.dialogTitle,
      body: s.navigationDrawerBody,
      close: s.dialogClose,
    }}
  >
    {children}
  </Drawer>
);
