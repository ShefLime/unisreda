import type { ReactNode } from 'react';
import { Heading } from './heading';
import s from './styles.module.css';
export const ResourceCover = ({
  children,
  title,
  context,
  meta,
  titleSize,
}: {
  children: ReactNode;
  title: string;
  context: ReactNode;
  meta: ReactNode;
  titleSize: 'sm' | 'md';
}) => (
  <div className={s.resourceOverlay}>
    <div className={s.resourceArtwork} aria-hidden="true">
      {children}
    </div>
    <div className={s.resourceOverlayContent}>
      {meta && <div className={s.resourceOverlayMeta}>{meta}</div>}
      <div className={s.resourceOverlayTitle}>
        {context}
        <Heading level={2} size={titleSize}>
          {title}
        </Heading>
      </div>
    </div>
  </div>
);
