import type { IAssignment } from './types';
import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isAssignment } from './types';
export const repository = createMockCollection<IAssignment>(
  'unisreda.portal.v1.assignment',
  seed.filter(isAssignment),
  isAssignment,
  {
    version: '2026-11-content-4',
    previous: {
      'assignment-law': [
        '1f755422d95370d3ac2aaf8a99f4f430768f0100525af0e98c675e1d427b151b',
        '89f15ef6a34f9e85976bea628317d3d5063a28c1e87599432393397d04c70020',
        'a6f523edbf2a379e7a97c8d4f3b41be9cf131ac0dc8a83fae0fc3c2571626c8d',
      ],
      'assignment-math': [
        '1029d182e16c72cb23e43c2a8008874d9581170b000bcbd1335476d45b1e24ea',
        '6f60940bac7fe875daa5fe768ec1638d9b8eff44523b4b80b664513c94f98cdb',
        'd8ecb8cae39b65497c21e1afabf31025a2d7196fd1594518b72c80b476cd24af',
      ],
      'assignment-english': [
        '0256f04846b94f5fe5a728fcf8e2e32298be249ce310b63a52449890f6169afd',
        '2c7f47d7d089c17d6dafd924f5d997b8ee173756c281f0126f93936ccce8ab59',
        'e5a1c2d951cd9e0f3e0a1b5e5c7a29660f55587a3c06cb6ca015b492c0f68783',
      ],
      'assignment-law-2': [
        '553a2800c96aa9b7243a95b136256ef2b56a980495917d8b0eeb9ee6d3805571',
        'b4e2fcb162f2ecadb89462cf9dda6e8e98e0accd255627f1c1f2c73519e23b9d',
      ],
      'assignment-law-3': ['525c21618f7daa3d99cf10626a5c8c25a3511b89d290193b0773188dfbede0e1'],
      'assignment-law-draft': ['845d016b3c3db9e956f0447dff8bd20980a05e17af84187f827403b4394d135f'],
      'assignment-math-2': [
        '0521594e9bccaf4aacc825b64c1552df1a19874a23475e1fa689fe315b2a7a7e',
        '5e7fb4743139c11f0d4f98f0d97f122c0064ea532d16e4b7de57db47f186c1b1',
      ],
      'assignment-math-3': [
        '23a6692ac33c3dd2545bc6e6ff5117c869c2a8cec4477633c385e9babb42af1d',
        'f54eec7f01110a5bd8f4d443b8775af10195a7e97d01df42fa49fce6d556c4e1',
      ],
      'assignment-math-draft': [
        '73ba65869f8d73e9c8d4facebd55d61a4e1d34e8aaf2023dcbf85a821edb1137',
        '7a3ac6a92e6c3661e48e019399010870710ff86947bd047ff84eebadf8eb34fd',
      ],
      'assignment-english-2': [
        '0f3afce44f21a4f8da1e2da3f62fc2bf27b263287bcbb3b51a64cd7077310fda',
        'da70d205d0d0015c4f1f7dc234bd321da331295b83934b6a66353d62664f3795',
      ],
      'assignment-english-3': [
        '4da7dfc4dfb214ff77da7192bab0e8ff733157e707fe04cd0a7555c2210fe079',
        '73a41e704ead401c937226c3f7149f1f01d24209a504783df05fc76359275eb9',
      ],
      'assignment-english-draft': [
        '179e253cee8b99e3bfdbc00fdedf9a221fa39091fef5bddf724263840615bc43',
        'e81bd9f84470a63b4f975957900180f0dcee41873c965dda9df780f38b076fc7',
      ],
    },
    originalIds: ['assignment-law', 'assignment-math', 'assignment-english'],
    versions: {
      '2026-11-content-2': [
        'assignment-law',
        'assignment-law-2',
        'assignment-law-3',
        'assignment-law-draft',
        'assignment-math',
        'assignment-math-2',
        'assignment-math-3',
        'assignment-math-draft',
        'assignment-english',
        'assignment-english-2',
        'assignment-english-3',
        'assignment-english-draft',
      ],
      '2026-11-content-3': [
        'assignment-law',
        'assignment-law-2',
        'assignment-law-3',
        'assignment-law-draft',
        'assignment-math',
        'assignment-math-2',
        'assignment-math-3',
        'assignment-math-draft',
        'assignment-english',
        'assignment-english-2',
        'assignment-english-3',
        'assignment-english-draft',
      ],
    },
  },
);
