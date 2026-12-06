import type { ReactNode } from 'react';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, ResourceCard, SourcePreview } from '@/shared/ui';
import { materialContent } from '../model/translations';
import { sentencePreview } from '@/shared/lib/text';
import type { IMaterial } from '../data/types';
export const MaterialTile = ({
  item,
  onOpen,
  meta,
  children,
  actions,
  openLabel,
  footer,
  context,
}: {
  item: IMaterial;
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
      footerPlacement="flow"
      footer={
        footer ?? (
          <SourcePreview
            text={sentencePreview(materialContent(item, locale.toUpperCase()), locale)}
            fileName={item.fileName}
            image={item.fileData}
            tone={
              item.kind === 'lecture' ? 'neutral' : item.kind === 'guide' ? 'positive' : 'warning'
            }
          />
        )
      }
      meta={meta}
      kind={context}
      actions={
        <>
          {actions}
          <IconButton
            icon="chevron"
            label={openLabel ?? `${t('openMaterial')}: ${readText(item.title, locale)}`}
            tooltip={t('open')}
            onClick={onOpen}
          />
        </>
      }
    >
      {children}
    </ResourceCard>
  );
};
