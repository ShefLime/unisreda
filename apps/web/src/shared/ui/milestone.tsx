import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { Heading } from './heading';
import { Icon } from './icon';
import { Text } from './primitives';
import s from './styles.module.css';
const bursts: (CSSProperties & Record<'--burst-x' | '--burst-y' | '--burst-rotation', string>)[] =
  Array.from({ length: 16 }, (_, index) => ({
    '--burst-x': `${Math.cos((index * Math.PI) / 8) * (100 + (index % 3) * 35)}px`,
    '--burst-y': `${Math.sin((index * Math.PI) / 8) * 110 + 35}px`,
    '--burst-rotation': `${index * 71}deg`,
  }));

export const Milestone = ({
  title,
  description,
  children,
  celebrate = false,
}: {
  title: string;
  description: string;
  children?: ReactNode;
  celebrate?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (celebrate) ref.current?.focus();
  }, [celebrate]);
  return (
    <div ref={ref} tabIndex={-1} role="status" className={s.milestone}>
      {celebrate && (
        <div className={s.confetti} aria-hidden="true">
          {bursts.map((style, index) => (
            <span key={index} style={style} />
          ))}
        </div>
      )}
      <div className={s.milestoneTitle}>
        <Icon name="check" size={28} />
        <Heading level={2}>{title}</Heading>
      </div>
      <Text>{description}</Text>
      {children}
    </div>
  );
};
