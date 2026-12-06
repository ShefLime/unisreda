import { useLocale } from './i18n';
export const useCoverCopy = () => {
  const { t } = useLocale();
  return {
    label: t('coverImage'),
    choose: t('chooseCover'),
    hint: t('coverImageHint'),
    reset: t('resetCover'),
    apply: t('applyCrop'),
    cancel: t('cancel'),
    horizontal: t('cropHorizontal'),
    vertical: t('cropVertical'),
    zoom: t('cropZoom'),
    error: t('coverImageError'),
  };
};
