import { Title } from '@mantine/core';

import type { IHeadingProps } from './types';
import s from './styles.module.css';

export const Heading = ({ children, level = 1, size, className }: IHeadingProps) => {
  const visualLevel = size === 'sm' ? 3 : size === 'md' ? 2 : size === 'lg' ? 1 : level;
  return (
    <Title
      order={level}
      className={[s.heading, s[`heading-${visualLevel}`], className ?? ''].join(' ')}
    >
      {children}
    </Title>
  );
};
