import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import type { IMaterial } from './types';
import { isMaterial } from './types';
export const repository = createMockCollection<IMaterial>(
  'unisreda.portal.v1.material',
  seed.filter(isMaterial),
  isMaterial,
  {
    version: '2026-11-content-3',
    previous: {
      'material-law': [
        '03f57fe3cf676ac2390e07ef12662e3b1612f073bf0cc5fcafbf97cdc6b7edb6',
        'dae6b76221e11ed541758ea0bed5714920be12a8bd0c175b304f30dddc53b310',
      ],
      'material-math': [
        '2d61db39764599cca565265234c661ae793d213435f61fbec1ad77fd2494b625',
        'fb3cd6eb710fc63afe19712b6d9cf72d7310d017825715a3df2f36700cb5c612',
      ],
      'material-english': [
        '0f45d5e1d1d5b0bc348626fc2f917bc95f57cfc48e443f8701601a58a1221a44',
        'df9666ce100a8ec4030fd88a25bae32544447c42cb7498b5bf8015284535770b',
      ],
      'material-law-2': ['93d275f55119436da9d7f1bc69791e5b5efdda323ba31b512399166e1f6e76e3'],
      'material-law-3': ['9bec408ea881452b73d8156e04d1a5da8708a4829cb899caf0055caf05b17ae9'],
      'material-law-checklist': [
        'd55aae29aae1e745859af18b05a8435b7db0e346c239b6bba21afdbe9012388f',
      ],
      'material-law-draft': ['920546a1afe87ce43e8fe74116a099e8e409cdba9e4018a9ad1b4ad2d71710e1'],
      'material-law-teacher': ['1b7b197b8ef66b2e693b359aaae91d44c47a67b12448580f7c9bcd7f03f9ecbc'],
      'material-math-2': ['a30a93ceb4418211708d7e95de9e225289d186e8d1d145adca95c6940095e22e'],
      'material-math-3': ['491b3521c001a92da798af9d6d9e268117f9a3f4ac8e6d74d5ecff391e18f985'],
      'material-math-checklist': [
        '27664ef3fd43d05459a9ada3021f2bda2ae05a1c56e2a2919fdcbf57fad8dedc',
      ],
      'material-math-draft': ['a931776b7a8fb9299984bc89f8928e73172c09174cd034a7a348c27e2bb08c05'],
      'material-math-teacher': ['6c54d8bfc8b12181e9ac8e3692090ffd3a8ec7513b548da8adf74ae19767ad82'],
      'material-english-2': ['c799083802d2b45e41d8b2104e5b9d0e86e0959cdd8c5acfad57474cd9776d3b'],
      'material-english-3': ['d295ca3fbbef09acded057066622bcbbe1d2f4d4917b33a3109fff4af586d670'],
      'material-english-checklist': [
        'e891bc5d648bd6f11389e6e93673267705df751ea45d994b9eb154556c85ed09',
      ],
      'material-english-draft': [
        'b818ea1aa4c8271d70b7672f9bd05d6f200e0859c133085059428915c645e408',
      ],
      'material-english-teacher': [
        'f8287ba4d1d6ae479a32b26a576be5d252410d3620485756914bfb5e14645b1a',
      ],
    },
    originalIds: ['material-law', 'material-math', 'material-english'],
    versions: {
      '2026-11-content-2': [
        'material-law',
        'material-law-2',
        'material-law-3',
        'material-law-checklist',
        'material-law-draft',
        'material-law-teacher',
        'material-math',
        'material-math-2',
        'material-math-3',
        'material-math-checklist',
        'material-math-draft',
        'material-math-teacher',
        'material-english',
        'material-english-2',
        'material-english-3',
        'material-english-checklist',
        'material-english-draft',
        'material-english-teacher',
      ],
    },
  },
);
