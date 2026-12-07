import { Text } from './primitives';
import { TextAction } from './text-action';
import s from './styles.module.css';
import { Tooltip } from './tooltip';
export const Avatar = ({
  name,
  presence,
}: {
  name: string;
  presence?: 'online' | 'offline' | 'unknown' | undefined;
}) => {
  const initial = name
    .trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toLocaleUpperCase();
  const identity = name.trim().split(/\s+/u)[0]?.toLocaleLowerCase() ?? name;
  const hash = [...identity].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  const tone = ['accent', 'positive', 'warning', 'neutral'][hash % 4];
  return (
    <span className={s.avatar} data-tone={tone} aria-hidden="true">
      {initial}
      {presence === 'online' && <span className={s.avatarOnline} />}
    </span>
  );
};
export const PersonIdentity = ({
  name,
  detail,
  surface = false,
  presence,
  presenceLabel,
  prominent = false,
  onOpen,
}: {
  name: string;
  detail?: string;
  surface?: boolean;
  presence?: 'online' | 'offline' | 'unknown';
  presenceLabel?: string;
  prominent?: boolean;
  onOpen?: () => void;
}) => {
  const content = (
    <span className={[s.personIdentity, surface ? s.personSurface : ''].join(' ')}>
      <Avatar name={name} presence={presence} />
      <span className={s.personIdentityCopy}>
        <Text as="span" strong size={prominent ? 'lg' : 'md'}>
          {name}
        </Text>
        {detail && (
          <Text as="span" size={prominent ? 'md' : 'sm'}>
            {detail}
          </Text>
        )}
        {presence && presenceLabel && (
          <span className={s.presence} data-status={presence}>
            <span aria-hidden="true" className={s.presenceDot} />
            {presenceLabel}
          </span>
        )}
      </span>
    </span>
  );
  return onOpen ? <TextAction onClick={onOpen}>{content}</TextAction> : content;
};
export const AvatarGroup = ({
  people,
}: {
  people: readonly {
    name: string;
    detail?: string;
    presence?: 'online' | 'offline' | 'unknown';
    presenceLabel?: string;
  }[];
}) => (
  <div className={s.avatarGroup}>
    {people.slice(0, 4).map((person) => (
      <Tooltip
        key={person.name}
        label={[person.name, person.detail, person.presenceLabel].filter(Boolean).join(' · ')}
      >
        <span
          role="img"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Focus exposes the same participant details as hover without inventing a button action.
          tabIndex={0}
          aria-label={[person.name, person.detail, person.presenceLabel]
            .filter(Boolean)
            .join(' · ')}
        >
          <Avatar name={person.name} presence={person.presence} />
        </span>
      </Tooltip>
    ))}
  </div>
);
