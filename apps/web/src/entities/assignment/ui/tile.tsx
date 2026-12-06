import { assignmentTitle } from '../model/title';
import { courseIcon, useLocale } from '@/shared/project';
import { IconButton, ResourceCard, ResourceContext } from '@/shared/ui';
import type { ReactNode } from 'react';
import type { IAssignment } from '../data/types';
export const AssignmentTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  footer,
  context,
  openAction,
}: {
  item: IAssignment;
  onOpen: () => void;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  openLabel?: string;
  footer?: ReactNode;
  context?: ReactNode;
  openAction?: ReactNode;
}) => {
  const { t, locale } = useLocale();
  return (
    <ResourceCard
      centerBody
      footerActionsFirst
      onOpen={actions ? undefined : onOpen}
      title={assignmentTitle(item, locale)}
      meta={meta}
      kind={
        context && <ResourceContext icon={courseIcon(item.courseId)}>{context}</ResourceContext>
      }
      emphasis
      footer={footer}
      actions={
        <>
          {actions}
          {openAction ?? (
            <IconButton
              icon="chevron"
              label={openLabel ?? `${t('openAssignment')}: ${assignmentTitle(item, locale)}`}
              onClick={onOpen}
            />
          )}
        </>
      }
    >
      {children}
    </ResourceCard>
  );
};
