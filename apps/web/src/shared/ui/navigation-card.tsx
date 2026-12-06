import { Heading } from './heading';
import { Text } from './primitives';
import { Link } from './link';
import { Icon } from './icon';
import type { TIconName } from './icon';
import s from './styles.module.css';
export const NavigationCard = ({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon?: TIconName;
}) => (
  <Link href={href} variant="card" selectable ariaLabel={title}>
    {icon && (
      <span className={s.navigationCardIcon} aria-hidden="true">
        <Icon name={icon} size={40} />
      </span>
    )}
    <div className={s.navigationCardContent}>
      <div className={s.navigationCardHeading}>
        <Heading level={2}>{title}</Heading>
        <span className={s.navigationCardAction} aria-hidden="true">
          <Icon name="arrow" size={20} />
        </span>
      </div>
      <Text tone="muted">{description}</Text>
    </div>
  </Link>
);
