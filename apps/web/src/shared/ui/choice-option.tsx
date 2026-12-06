import { Button } from './button';
import s from './styles.module.css';
export const ChoiceOption = ({
  label,
  selected,
  disabled,
  onSelect,
}: {
  label: string;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) => (
  <div className={s.choiceOption}>
    <Button
      tone={selected ? 'primary' : 'secondary'}
      pressed={selected}
      fullWidth
      align="start"
      disabled={disabled}
      onClick={onSelect}
    >
      <span>{label}</span>
    </Button>
  </div>
);
