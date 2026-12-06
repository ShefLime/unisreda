import { IconButton } from '@/shared/ui';
import { useAppearance } from './config/appearance';
import { useLocale } from './i18n';
export const AppearanceToggle = () => {
  const { theme, toggle } = useAppearance();
  const { t } = useLocale();
  return (
    <IconButton
      icon={theme === 'dark' ? 'sun' : 'moon'}
      label={t(theme === 'dark' ? 'lightTheme' : 'darkTheme')}
      onClick={toggle}
    />
  );
};
