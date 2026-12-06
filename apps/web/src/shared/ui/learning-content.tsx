import { lazy } from 'react';
import type { ReactNode } from 'react';
import { learningSegments } from '@/shared/lib/text';
import { Link } from './link';
import s from './styles.module.css';
const MathText = lazy(() => import('./math-text'));

export const LearningContent = ({ value, children }: { value: string; children?: ReactNode }) => (
  <article className={s.learningContent}>
    {value.split(/\n\s*\n/u).map((paragraph, index) => (
      <p key={index}>
        {learningSegments(paragraph).map((segment, part) =>
          segment.kind === 'math' ? (
            <MathText key={part} value={segment.value} display={segment.display ?? false} />
          ) : segment.kind === 'link' ? (
            <Link key={part} href={segment.value}>
              {segment.value}
            </Link>
          ) : (
            segment.value
          ),
        )}
      </p>
    ))}
    {children}
  </article>
);
