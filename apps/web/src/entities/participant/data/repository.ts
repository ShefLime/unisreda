import type { IParticipant } from './types';
import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isParticipant } from './types';
export const repository = createMockCollection<IParticipant>(
  'unisreda.portal.v1.participant',
  seed.filter(isParticipant),
  isParticipant,
  {
    version: '2026-11-content-3',
    previous: {
      'student-demo': ['7eb7bf054504792a95219a01fdf12dec8bd21a3c9697b0c620f9eee0993c22e1'],
      'student-1': ['fd27dcb93e25e67e25425aa36e3096f6d61ac88f4774c498ef60450d0d4a78b6'],
      'student-2': ['763498b3f8d8508fd14c4dfe8eb9ad4d62c3dc964ee5258fb165bffba864d1b2'],
      'student-3': ['34c23ec00d6d88c91ffb825dd2c10dd53439ef0b3f39b2dbd032b041cec63750'],
      'student-4': ['a22b1acb5fbcdb5889987d1e9408ae647a52b69e0905c493c69266e9b3fc0201'],
      'student-5': ['4ab4207a7812075043b6a4b7590cda20593ead585216d7e0bf83fb1e8680b958'],
      'student-6': ['1c7053835d951bacaba682e31d158253edd9e68b024208c8d4abb0449eb4b4f8'],
      'student-7': ['56419abaa572dbfdf7a541ccfdf7497d67ef4bddd6af5d5eb9fef600f069b9ed'],
      'student-8': ['1aff29ff13006c6837854c53eb92bf03549e4095cbb68f6f072b6c676890d083'],
      'student-9': ['563bf7d4c9b3f53755c72ec99b2cbfb3771a1566b5aee22f63a0895be6a7269a'],
      'student-10': ['aa1644e822a6729a7b926f64d159e6013cc0ec0fcbeeee2dae30f6cdf321a358'],
      'student-11': ['753e92baa3659165c0d8617ee497c5500e1255a3e46e6e5c55b4d19f7ae0f914'],
    },
    originalIds: ['student-demo', 'student-1', 'student-2', 'student-3', 'student-4', 'student-5'],
    versions: {
      '2026-11-content-2': [
        'student-demo',
        'student-1',
        'student-2',
        'student-3',
        'student-4',
        'student-5',
        'student-6',
        'student-7',
        'student-8',
        'student-9',
        'student-10',
        'student-11',
      ],
    },
  },
);
