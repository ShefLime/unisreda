import { useLocale } from '@/shared/project';
import { Card, Icon, IconButton, Text } from '@/shared/ui';
import s from './styles.module.css';
export const PortalNotice = ({
  message,
  tone,
  onClose,
}: {
  message: string;
  tone: string;
  onClose: () => void;
}) => {
  const { t } = useLocale();
  return (
    <div className={s.toast} data-tone={tone} role={tone === 'danger' ? 'alert' : 'status'}>
      <Card>
        <div className={s.noticeContent}>
          <Icon name={tone === 'positive' ? 'check' : 'alert'} />
          <Text size="sm">{message}</Text>
          <IconButton icon="close" label={t('close')} onClick={onClose} />
        </div>
      </Card>
    </div>
  );
};
