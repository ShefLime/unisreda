import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import type { IGoal } from './types';
import { isGoal } from './types';
export const repository = createMockCollection<IGoal>(
  'unisreda.portal.v1.goal',
  seed.filter(isGoal),
  isGoal,
  {
    version: '2026-11-content-3',
    previous: {
      'goal-initial': ['83aa893e49402f35735df6816b6b99c418bad7530325fd5e3b60896d1e3ad363'],
      'goal-math-week': ['8070c5503702b3c65b619be3b37df2244afba08b6681fdf1951ec88d4a9c7276'],
      'goal-english-week': ['1cef5c3f7fed52e8150e50ebdef72299239094cf99be24f433c3e50b5c96e386'],
      'goal-law-week': ['ff00cfd3182144cfa12e256eaf9fb0728a5b224cbd96e0c6d4f933324dc0d201'],
    },
    originalIds: ['goal-initial'],
    versions: {
      '2026-11-content-2': ['goal-initial', 'goal-math-week', 'goal-english-week', 'goal-law-week'],
    },
  },
);
