import {
  Checkbox as MantineCheckbox,
  Select as MantineSelect,
  Textarea as MantineTextarea,
  TextInput as MantineTextInput,
} from '@mantine/core';
import type { ReactNode } from 'react';

import { Icon } from './icon';
import type { ITextareaProps, ISelectProps, ITextInputProps } from './types';
import s from './styles.module.css';

const classNames = {
  input: s.input,
  label: s.label,
  description: s.description,
  error: s.fieldError,
};

export const TextInput = ({ label, value, onChange, icon, ...props }: ITextInputProps) => (
  <MantineTextInput
    {...props}
    label={label}
    value={value}
    onChange={(event) => onChange(event.currentTarget.value)}
    classNames={classNames}
    leftSection={icon ? <Icon name={icon} size={18} /> : undefined}
  />
);

export const Textarea = ({ label, value, onChange, minRows = 3, ...props }: ITextareaProps) => (
  <MantineTextarea
    {...props}
    label={label}
    value={value}
    minRows={minRows}
    autosize
    onChange={(event) => onChange(event.currentTarget.value)}
    classNames={classNames}
  />
);

export const Select = ({
  label,
  value,
  options,
  onChange,
  disabled = false,
  required = false,
  error,
}: ISelectProps) => (
  <MantineSelect
    required={required}
    error={error}
    label={label}
    value={value}
    data={options.map(({ value, label }) => ({ value, label }))}
    leftSection={options.find((option) => option.value === value)?.leading}
    renderOption={({ option }) => (
      <span className={s.selectOptionContent}>
        {options.find((item) => item.value === option.value)?.leading}
        {option.label}
      </span>
    )}
    allowDeselect={false}
    onChange={(next) => {
      if (next !== null) onChange(next);
    }}
    disabled={disabled}
    classNames={{ ...classNames, option: s.option, dropdown: s.dropdown }}
    checkIconPosition="right"
  />
);

export const Checkbox = ({
  label,
  prefix,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  prefix?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) => (
  <MantineCheckbox
    label={
      prefix ? (
        <span className={s.checkboxContent}>
          {prefix}
          <span>{label}</span>
        </span>
      ) : (
        label
      )
    }
    checked={checked}
    disabled={disabled}
    onChange={(event) => onChange(event.currentTarget.checked)}
    classNames={{ body: s.checkbox, label: s.checkboxLabel, input: s.checkboxInput }}
  />
);
