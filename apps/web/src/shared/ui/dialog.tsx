import { Modal } from '@mantine/core';
import type { ReactNode } from 'react';

import s from './styles.module.css';

export const Dialog = ({
  opened,
  onClose,
  title,
  closeLabel,
  children,
  size = 'default',
  onAfterClose,
}: {
  size?: 'default' | 'wide';
  opened: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
  onAfterClose?: () => void;
}) => (
  <Modal
    opened={opened}
    onClose={onClose}
    {...(onAfterClose ? { onExitTransitionEnd: onAfterClose } : {})}
    title={title}
    centered
    size={size === 'wide' ? 'min(76rem, calc(100vw - 2rem))' : 'lg'}
    closeButtonProps={{ 'aria-label': closeLabel }}
    classNames={{
      content: s.dialog,
      header: s.dialogHeader,
      title: s.dialogTitle,
      body: s.dialogBody,
      close: s.dialogClose,
    }}
  >
    {children}
  </Modal>
);
