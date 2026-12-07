import { ScrollRegion } from './scroll-region';

import type { ReactNode } from 'react';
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
export { ResourceCard } from './resource-card';
export { ContentSection, Disclosure } from './content-section';
export const Table = ({
  headers,
  rows,
  label,
  actionLabel,
  columnWidths,
}: {
  actionLabel?: string;
  columnWidths?: readonly string[];
  headers: string[];
  rows: ReactNode[][];
  label: string;
}) => {
  return (
    <ScrollRegion label={label}>
      <table
        className={[
          s.table,
          headers.length >= 5 ? s.tableWide : '',
          columnWidths ? s.tableFixed : '',
        ].join(' ')}
        aria-label={label}
      >
        {columnWidths && (
          <colgroup>
            {columnWidths.map((width, index) => (
              <col key={index} style={{ width }} />
            ))}
          </colgroup>
        )}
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
