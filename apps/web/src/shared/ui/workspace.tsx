import type { ReactNode } from 'react';
import s from './styles.module.css';
export const Workspace = ({ main, aside }: { main: ReactNode; aside: ReactNode }) => (
  <div className={s.workspace}>
    <div className={s.workspaceMain}>{main}</div>
    <div className={s.workspaceAside}>{aside}</div>
  </div>
);
