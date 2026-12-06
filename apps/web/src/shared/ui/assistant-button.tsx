import { Button } from './button';
import { Icon } from './icon';
import s from './styles.module.css';
export const AssistantButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <Button tone="quiet" square tooltip={label} ariaLabel={label} onClick={onClick}>
    <span className={s.assistantSymbol}>
      <Icon name="sparkles" size={26} />
    </span>
  </Button>
);
