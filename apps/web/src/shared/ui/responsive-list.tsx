import type { ReactNode } from 'react';
import { useMediaQuery } from '@/shared/lib/browser';

export const ResponsiveList = ({ compact, full }: { compact: ReactNode; full: ReactNode }) =>
  useMediaQuery('(max-width: 1000px)') ? compact : full;
