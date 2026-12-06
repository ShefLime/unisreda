import { Menu } from '@mantine/core';
import { Button } from './button';
import { Icon } from './icon';
import s from './styles.module.css';
export const LanguagePicker = ({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) => (
  <Menu position="bottom-start" withinPortal>
    <Menu.Target>
      <Button
        tone="secondary"
        leadingIcon="globe"
        ariaLabel={`${label}: ${options.find((item) => item.value === value)?.label ?? value}`}
      >
        {options.find((item) => item.value === value)?.label ?? value}
      </Button>
    </Menu.Target>
    <Menu.Dropdown className={s.dropdown}>
      {options.map((item) => (
        <Menu.Item
          key={item.value}
          className={s.languageOption}
          onClick={() => onChange(item.value)}
          rightSection={item.value === value ? <Icon name="check" size={16} /> : undefined}
        >
          {item.label}
        </Menu.Item>
      ))}
    </Menu.Dropdown>
  </Menu>
);
