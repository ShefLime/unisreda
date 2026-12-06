import { Menu } from '@mantine/core';
import { Button } from './button';
import { Icon } from './icon';
import type { TIconName } from './icon';
import s from './styles.module.css';
export const LanguagePicker = ({
  label,
  value,
  options,
  onChange,
  iconOnly = false,
  icon = 'globe',
  triggerLabel,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  iconOnly?: boolean;
  icon?: TIconName;
  triggerLabel?: string;
}) => (
  <Menu position="bottom-start" withinPortal transitionProps={{ exitDuration: 0 }}>
    <Menu.Target>
      <Button
        tone={iconOnly ? 'quiet' : 'secondary'}
        square={iconOnly}
        {...(iconOnly ? {} : { leadingIcon: icon })}
        tooltip={iconOnly ? label : undefined}
        ariaLabel={
          iconOnly || !value
            ? label
            : `${label}: ${options.find((item) => item.value === value)?.label ?? value}`
        }
      >
        {iconOnly ? (
          <Icon name={icon} />
        ) : (
          (triggerLabel ?? options.find((item) => item.value === value)?.label ?? value)
        )}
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
