import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, ResourceCard } from '@/shared/ui';
import type { IPractice } from '../data/types';
import { PracticeArtwork } from './artwork';
export const PracticeTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  footer,
  context,
  editing = false,
}: {
  item: IPractice;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  footer?: ReactNode;
  context?: ReactNode;
  editing?: boolean;
}) => {
  const { t, locale } = useLocale();
  return (
    <ResourceCard
      onOpen={actions ? undefined : onOpen}
      title={readText(item.title, locale)}
      visual={<PracticeArtwork kind={item.kind} />}
      meta={meta}
      kind={context}
      footer={footer}
      actions={
        <>
          {actions}
          <IconButton
            icon={editing ? 'edit' : 'chevron'}
            label={
              openLabel ??
              `${t(editing ? 'editPractice' : 'openPractice')}: ${readText(item.title, locale)}`
            }
            onClick={onOpen}
          />
        </>
      }
    >
      {children}
    </ResourceCard>
  );
};
