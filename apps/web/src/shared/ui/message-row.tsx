import type { ReactNode } from 'react';
import { Avatar } from './person';
import { Text } from './primitives';
import s from './styles.module.css';
export const MessageRow = ({
  children,
  action,
  author,
  own = false,
  variant = 'bubble',
  translation,
}: {
  children: ReactNode;
  action?: ReactNode;
  author: string;
  own?: boolean;
  variant?: 'bubble' | 'stream';
  translation?: ReactNode;
}) => (
  <div
    className={[
      s.messageRow,
      own ? s.messageOwn : '',
      variant === 'stream' ? s.messageStream : '',
    ].join(' ')}
  >
    <Avatar name={author} />
    <div className={s.messageContent}>
      <div className={s.messageBody}>
        <span className={s.messageAuthor}>{author}</span>
        <Text>{children}</Text>
      </div>
      {translation}
      {action && <div className={s.messageAction}>{action}</div>}
    </div>
  </div>
);
