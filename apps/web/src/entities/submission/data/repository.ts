import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import type { ISubmission } from './types';
import { isSubmission } from './types';
export const repository = createMockCollection<ISubmission>(
  'unisreda.portal.v1.submission',
  seed.filter(isSubmission),
  isSubmission,
  {
    version: '2026-11-content-3',
    previous: {
      'submission-initial': [
        '058ebc97170c08c64439f497f79044119a9028a38d7c21ba1671b2f6148b1d1c',
        '990eba2149b048ade533095f15f78fcd0204f9f7215a452dad5fb3d4dc0b8ff3',
      ],
      'submission-law-revision': [
        '12c84b47454cf78578caefbfc68643b0a13b35cf63c5cdb6adff524de4f8b51c',
      ],
      'submission-math-draft': ['bf7bf11a6ccea4457bb43bcb582f12ea50d4ecdc5f407b6e3b19c52715b66477'],
      'submission-math-accepted': [
        'a7c037f8c14ddc56e4472f02cd98766b381d1b309d3c944ff0868f9dd583278e',
      ],
      'submission-english-accepted': [
        '242c7bdacc7d37f460bf5f5ab51cf87059c1274f4bae90d2d6b0c27d0474b053',
      ],
      'submission-queue-1': ['81e55b89dc02ae4385c75603a4c4ccc53641d421df9ba186ad3c7b04cb2f6bed'],
      'submission-queue-2': ['99cf83c6aca43c51598bd9fc7d22c4912b4a41ee0e1582b3c260c41099141d6a'],
      'submission-queue-3': ['07c346df3b8640658ff8443eea86c93fe681520f51ee0427eb3035cfd7a123b0'],
      'submission-queue-4': ['17252eec27965ad74a181704bba12eae605154da5c54125bdec34b09763ade22'],
      'submission-queue-5': ['124055e9338cdb4dddf9d02ad082f7c30295cb59623bbc49aae2acd490e7801a'],
    },
    originalIds: ['submission-initial'],
    versions: {
      '2026-11-content-2': [
        'submission-initial',
        'submission-law-revision',
        'submission-math-draft',
        'submission-math-accepted',
        'submission-english-accepted',
        'submission-queue-1',
        'submission-queue-2',
        'submission-queue-3',
        'submission-queue-4',
        'submission-queue-5',
      ],
    },
  },
);
