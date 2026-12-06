import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isGroup } from './types';
export const repository = createMockCollection(
  'unisreda.portal.v1.group',
  seed.filter(isGroup),
  isGroup,
  {
    version: '2026-11-content-3',
    previous: {
      'group-a': ['4192082023b604edb93109b678b581383567371d1224cce5f9189734b7817b60'],
      'group-b': ['f34280f689a396d436edb109889690e829adda08277b41ec1cb4aaa9d74fa7f8'],
    },
    originalIds: ['group-a'],
    versions: { '2026-11-content-2': ['group-a', 'group-b'] },
  },
);
