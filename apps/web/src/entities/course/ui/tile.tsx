import { CourseCover } from './cover';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, ResourceCard, Stack } from '@/shared/ui';
import type { ReactNode } from 'react';
import type { ICourse } from '../data/types';
export const CourseTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  footer,
  footerDetails,
  context,
}: {
  item: ICourse;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  footer?: ReactNode;
  footerDetails?: ReactNode;
  context?: ReactNode;
}) => {
  const { t, locale } = useLocale();
  return (
    <ResourceCard
      onOpen={actions ? undefined : onOpen}
      title={readText(item.title, locale)}
      description={readText(item.description, locale)}
      titleSize="md"
      descriptionSize="md"
      visualPlacement="background"
      meta={meta}
      kind={context}
      footer={
        footerDetails ? (
          <Stack>
            {footerDetails}
            {footer}
          </Stack>
        ) : (
          footer
        )
      }
      visual={
        <CourseCover
          id={item.id}
          title={readText(item.title, locale)}
          image={item.coverImage}
          variant={item.coverStyle}
        />
      }
      actions={
        <>
          {actions}
          <IconButton
            icon="chevron"
            label={openLabel ?? `${t('openCourse')}: ${readText(item.title, locale)}`}
            onClick={onOpen}
          />
        </>
      }
    >
      {children}
    </ResourceCard>
  );
};
