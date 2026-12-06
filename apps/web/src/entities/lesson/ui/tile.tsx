import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { SubjectArtwork, useLocale } from '@/shared/project';
import { IconButton, ResourceCard } from '@/shared/ui';
import type { ILesson } from '../data/types';
export const LessonTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  footer,
  context,
}: {
  item: ILesson;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  footer?: ReactNode;
  context?: ReactNode;
}) => {
  const { t, locale } = useLocale();
  return (
    <ResourceCard
      onOpen={actions ? undefined : onOpen}
      title={readText(item.title, locale)}
      visual={
        <SubjectArtwork
          courseId={item.courseId}
          title={readText(item.title, locale)}
          image={item.coverImage}
        />
      }
      meta={meta}
      kind={context}
      footer={footer ?? children}
      actions={
        <>
          {actions}
          <IconButton
            icon="chevron"
            label={openLabel ?? `${t('openLesson')}: ${readText(item.title, locale)}`}
            onClick={onOpen}
          />
        </>
      }
    />
  );
};
