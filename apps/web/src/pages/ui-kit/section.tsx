import type { ReactNode } from 'react';

import { Badge, Card, Heading, Text } from '@/shared/ui';

import s from './styles.module.css';

export const KitSection = ({
  number,
  title,
  description,
  children,
}: {
  number: number;
  title: string;
  description?: string;
  children: ReactNode;
}) => (
  <Card className={s.section}>
    <header className={s.sectionHeading}>
      <Badge>{String(number).padStart(2, '0')}</Badge>
      <div>
        <Heading level={2} size="sm">
          {title}
        </Heading>
        {description && (
          <Text size="sm" tone="muted">
            {description}
          </Text>
        )}
      </div>
    </header>
    {children}
  </Card>
);
