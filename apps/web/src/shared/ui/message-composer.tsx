import { Button } from './button';
import { Textarea } from './controls';
import { Icon } from './icon';
import s from './styles.module.css';
export const MessageComposer = ({
  label,
  placeholder,
  value,
  onChange,
  onSend,
  sendLabel,
  busy = false,
  variant = 'default',
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  sendLabel: string;
  busy?: boolean;
  variant?: 'default' | 'integrated';
}) => (
  <div
    className={[s.messageComposer, variant === 'integrated' ? s.composerIntegrated : ''].join(' ')}
  >
    <Textarea
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      minRows={2}
      maxRows={6}
    />
    <Button
      square
      round
      ariaLabel={sendLabel}
      tooltip={sendLabel}
      disabled={!value.trim()}
      loading={busy}
      onClick={onSend}
    >
      <Icon name="send" />
    </Button>
  </div>
);
