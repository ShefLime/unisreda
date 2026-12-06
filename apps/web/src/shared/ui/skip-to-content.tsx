import { Button } from './button';
import s from './styles.module.css';
export const SkipToContent = ({ label, targetId }: { label: string; targetId: string }) => (
  <div className={s.skipToContent}>
    <Button onClick={() => document.getElementById(targetId)?.focus()}>{label}</Button>
  </div>
);
