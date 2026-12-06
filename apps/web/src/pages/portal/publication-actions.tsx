import { useLocale } from '@/shared/project';
import { IconButton } from '@/shared/ui';
export const PublicationActions = ({
  published,
  onChange,
}: {
  published: boolean;
  onChange: (published: boolean) => void;
}) => {
  const { t } = useLocale();
  return (
    <IconButton
      icon={published ? 'unpublish' : 'publish'}
      label={t(published ? 'unpublish' : 'publish')}
      onClick={() => onChange(!published)}
    />
  );
};
