import type { TIconName } from '@/shared/ui';

export const courseIcon = (courseId: string): TIconName =>
  courseId === 'law'
    ? 'scale'
    : courseId === 'math'
      ? 'chart'
      : courseId === 'english'
        ? 'globe'
        : 'book';
