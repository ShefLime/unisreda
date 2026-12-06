import { useId, useRef } from 'react';
import { Button } from './button';
import { Text } from './primitives';
import s from './styles.module.css';

export const FileInput = ({
  label,
  browseLabel,
  emptyLabel,
  fileName = '',
  disabled = false,
  accept,
  onChange,
}: {
  label: string;
  browseLabel: string;
  emptyLabel: string;
  fileName?: string;
  disabled?: boolean;
  accept?: string;
  onChange: (file: File | undefined) => void;
}) => {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={s.fileInput}>
      <label htmlFor={id}>{label}</label>
      <div className={s.fileInputControls}>
        <Button
          disabled={disabled}
          tone="secondary"
          leadingIcon="file"
          onClick={() => input.current?.click()}
        >
          {browseLabel}
        </Button>
        <Text size="sm" tone="muted">
          {fileName || emptyLabel}
        </Text>
      </div>
      <input
        id={id}
        ref={input}
        type="file"
        accept={accept}
        disabled={disabled}
        hidden
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = '';
          if (file) onChange(file);
        }}
      />
    </div>
  );
};
