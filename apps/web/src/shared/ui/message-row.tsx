import type { ReactNode } from 'react';
import { Avatar } from './person';
import { Text } from './primitives';
import s from './styles.module.css';
export const MessageRow = ({
  children,
  action,
  author,
  own = false,
}: {
  children: ReactNode;
  action?: ReactNode;
  author: string;
  own?: boolean;
}) => (
  <div className={[s.messageRow, own ? s.messageOwn : ''].join(' ')}>
    <Avatar name={author} />
    <div className={s.messageContent}>
      <span className={s.messageAuthor}>{author}</span>
      <Text>{children}</Text>
      {action && <div className={s.messageAction}>{action}</div>}
    </div>
  </div>
);
