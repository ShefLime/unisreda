import { navigationIds } from './navigation-ids';
import { useMediaQuery } from '@/shared/lib/browser';
import { useLocale } from '@/shared/project';
import { IconButton } from '@/shared/ui';
import s from './styles.module.css';

export const PortalMenuToggle = ({
  opened,
  collapsed,
  onChange,
}: {
  opened: boolean;
  collapsed: boolean;
  onChange: (value: { menu: boolean; collapsed: boolean }) => void;
}) => {
  const mobile = useMediaQuery('(max-width: 760px)');
  const { t } = useLocale();
  return (
    <div className={s.mobileMenu}>
      <IconButton
        id={navigationIds.trigger}
        icon="menu"
        label={t(mobile ? 'menu' : 'showMenu')}
        expanded={mobile ? opened : !collapsed}
        controls={navigationIds.menu}
        onClick={() => {
          onChange({ menu: mobile ? !opened : false, collapsed: mobile ? collapsed : false });
          if (!mobile)
            requestAnimationFrame(() => document.getElementById(navigationIds.collapse)?.focus());
        }}
      />
    </div>
  );
};
