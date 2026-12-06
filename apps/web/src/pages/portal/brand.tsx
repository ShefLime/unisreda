import { useLocale } from '@/shared/project';
import { Icon, Link } from '@/shared/ui';
import s from './styles.module.css';

export const PortalBrand = () => {
  const { t } = useLocale();
  return (
    <Link href="/" variant="brand" ariaLabel={t('brandName')}>
      <span className={s.brandMark}>
        <Icon name="book" />
      </span>
      <span className={s.brandName}>{t('brandName')}</span>
    </Link>
  );
};
