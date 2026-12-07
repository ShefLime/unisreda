import type { ReactNode } from 'react';
import { Card, Text } from './primitives';
import { Heading } from './heading';
import { ResourceCover } from './resource-cover';
import { Link } from './link';
import { TextAction } from './text-action';
import s from './styles.module.css';
export const ResourceCard = ({
  title,
  description,
  meta,
  actions,
  children,
  visual,
  kind,
  footer,
  footerPlacement = 'bottom',
  emphasis = false,
  onOpen,
  titleLines = 1,
  titleSize = 'sm',
  descriptionSize = 'sm',
  visualPlacement = 'top',
  overlayTitle = true,
  centerBody = false,
  footerActionsFirst = false,
  stackFooter = false,
  titleHref,
  titleAction,
  alignActionsToLastLine = false,
  actionsPlacement = 'footer',
}: {
  title: string;
  description?: string | undefined;
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  visual?: ReactNode;
  kind?: ReactNode;
  footer?: ReactNode;
  footerPlacement?: 'bottom' | 'flow';
  emphasis?: boolean;
  onOpen?: (() => void) | undefined;
  titleLines?: 1 | 2;
  titleSize?: 'sm' | 'md';
  descriptionSize?: 'sm' | 'md';
  visualPlacement?: 'top' | 'aside' | 'background';
  overlayTitle?: boolean;
  centerBody?: boolean;
  footerActionsFirst?: boolean;
  stackFooter?: boolean;
  titleHref?: string;
  titleAction?: () => void;
  alignActionsToLastLine?: boolean;
  actionsPlacement?: 'footer' | 'title' | 'spread-footer';
}) => {
  const overlay = Boolean(visual && visualPlacement === 'top' && overlayTitle);
  const titleActions = actionsPlacement === 'title' && !overlay;
  const actionContent = actions && (
    <div
      className={[
        s.resourceActions,
        actionsPlacement === 'spread-footer' ? s.resourceActionsSpread : '',
      ].join(' ')}
    >
      {actions}
    </div>
  );
  return (
    <Card
      onOpen={onOpen}
      className={[
        s.resourceSurface,
        emphasis ? s.resourceEmphasis : '',
        visual ? s.resourceWithVisual : '',
        visual && visualPlacement === 'aside' ? s.resourceAside : '',
        visual && visualPlacement === 'background' ? s.resourceBackground : '',
        footerPlacement === 'flow' ? s.resourceFlow : '',
        centerBody ? s.resourceCenterBody : '',
      ].join(' ')}
    >
      <div className={s.resource}>
        {visual &&
          (visualPlacement === 'background' ? (
            <div className={s.resourceBackdrop} aria-hidden="true">
              {visual}
            </div>
          ) : overlay ? (
            <ResourceCover title={title} context={kind} meta={meta} titleSize={titleSize}>
              {visual}
            </ResourceCover>
          ) : (
            <div className={s.resourceVisual}>
              {visual}
              {meta && visualPlacement === 'top' && (
                <div className={s.resourceVisualMeta}>{meta}</div>
              )}
            </div>
          ))}
        {!overlay && (
          <div
            className={[s.resourceHeader, titleActions ? s.resourceHeaderTitleActions : ''].join(
              ' ',
            )}
          >
            <div
              className={[s.resourceTitle, titleLines === 2 ? s.resourceTitleTwoLines : ''].join(
                ' ',
              )}
            >
              {kind}
              <Heading level={2} size={titleSize}>
                {titleHref ? (
                  <Link href={titleHref} selectable onNavigate={onOpen}>
                    {title}
                  </Link>
                ) : titleAction ? (
                  <TextAction onClick={titleAction}>{title}</TextAction>
                ) : (
                  title
                )}
              </Heading>
            </div>
            {(!visual || visualPlacement !== 'top') && meta && (
              <div className={s.resourceMeta}>{meta}</div>
            )}
            {titleActions && actionContent}
          </div>
        )}
        {(description || children) && (
          <div className={s.resourceBody}>
            {description && (
              <Text tone="muted" size={descriptionSize}>
                {description}
              </Text>
            )}
            {children}
          </div>
        )}
        {(footer || (!titleActions && actions)) && (
          <div
            className={[
              s.resourceFooter,
              footerActionsFirst || stackFooter ? s.resourceFooterStacked : '',
              alignActionsToLastLine ? s.resourceFooterLastLine : '',
            ].join(' ')}
          >
            {footerActionsFirst && actionContent}
            <div className={s.resourceFooterContent}>{footer}</div>
            {!footerActionsFirst && actionContent}
          </div>
        )}
      </div>
    </Card>
  );
};
