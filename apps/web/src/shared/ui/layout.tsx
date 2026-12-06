import { ScrollRegion } from './scroll-region';

import type { ReactNode } from 'react';
import { Card, Text } from './primitives';
import { Heading } from './heading';
import s from './styles.module.css';
export const Stack = ({
  children,
  compact = false,
}: {
  children: ReactNode;
  compact?: boolean;
}) => <div className={[s.stack, compact ? s.stackCompact : ''].join(' ')}>{children}</div>;
export const Row = ({
  children,
  justify = 'start',
  wrap = true,
}: {
  children: ReactNode;
  justify?: 'start' | 'between' | 'end';
  wrap?: boolean;
}) => (
  <div
    className={[
      s.row,
      justify === 'between' ? s.rowBetween : justify === 'end' ? s.rowEnd : '',
      wrap ? '' : s.rowNoWrap,
    ].join(' ')}
  >
    {children}
  </div>
);
export const Grid = ({
  children,
  columns = 2,
  align = 'stretch',
  compact = false,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3;
  align?: 'stretch' | 'start';
  compact?: boolean;
}) => (
  <div
    className={[
      s.grid,
      s[`columns-${columns}`],
      compact ? s.gridCompact : '',
      align === 'start' ? s.gridStart : '',
    ].join(' ')}
  >
    {children}
  </div>
);
export const FormActions = ({ children }: { children: ReactNode }) => (
  <Row justify="end">{children}</Row>
);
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
  metaInHeader = false,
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
  visualPlacement?: 'top' | 'aside';
  metaInHeader?: boolean;
}) => (
  <Card
    onOpen={onOpen}
    className={[
      s.resourceSurface,
      emphasis ? s.resourceEmphasis : '',
      visual ? s.resourceWithVisual : '',
      visual && visualPlacement === 'aside' ? s.resourceAside : '',
      footerPlacement === 'flow' ? s.resourceFlow : '',
    ].join(' ')}
  >
    <div className={s.resource}>
      {visual && (
        <div className={s.resourceVisual}>
          {visual}
          {meta && visualPlacement === 'top' && !metaInHeader && (
            <div className={s.resourceVisualMeta}>{meta}</div>
          )}
        </div>
      )}
      <div className={s.resourceHeader}>
        <div
          className={[s.resourceTitle, titleLines === 2 ? s.resourceTitleTwoLines : ''].join(' ')}
        >
          {kind}
          <Heading level={2} size={titleSize}>
            {title}
          </Heading>
        </div>
        {(!visual || visualPlacement === 'aside' || metaInHeader) && meta && (
          <div className={s.resourceMeta}>{meta}</div>
        )}
      </div>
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
      {(footer || actions) && (
        <div className={s.resourceFooter}>
          <div className={s.resourceFooterContent}>{footer}</div>
          {actions && <div className={s.resourceActions}>{actions}</div>}
        </div>
      )}
    </div>
  </Card>
);
export { ContentSection, Disclosure } from './content-section';
export const Table = ({
  headers,
  rows,
  label,
  actionLabel,
}: {
  actionLabel?: string;
  headers: string[];
  rows: ReactNode[][];
  label: string;
}) => {
  return (
    <ScrollRegion label={label}>
      <table
        className={[s.table, headers.length >= 5 ? s.tableWide : ''].join(' ')}
        aria-label={label}
      >
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" aria-label={header ? undefined : actionLabel}>
                {header || <span className={s.visuallyHidden}>{actionLabel}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollRegion>
  );
};
