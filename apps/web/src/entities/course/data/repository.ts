import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import type { ICourse } from './types';
import { isCourse } from './types';
export const repository = createMockCollection<ICourse>(
  'unisreda.portal.v1.course',
  seed.filter(isCourse),
  isCourse,
  {
    version: '2026-11-content-4',
    previous: {
      law: [
        '2c05b47111ef7ad52446b769cbeadf6fd27aa7671d9c47d59e2b26a4656874d9',
        '37e0e3439647cf373f51c50dc78dc2daf306a3bdd0fbcef6f537330bd557f3e5',
      ],
      math: [
        '86340bae4adb4eb964e1a448e14565280841d1d807f81e83f92a45801755bf56',
        'f9919e0a7d4bc4cd7a3f810b42f972ec2b565245201c03d887aca4876b03f187',
      ],
      english: [
        '138ebf67dc1218094276492e72c4894940610840a6087f7bcf4613420e338cb4',
        '23e02e487bf097734b88695169e428f6d8ad78bb9015bca5b6c1be544bbf9664',
      ],
    },
    originalIds: ['law', 'math', 'english'],
    versions: {
      '2026-11-content-2': ['law', 'math', 'english'],
      '2026-11-content-3': ['law', 'math', 'english'],
    },
    fields: {
      law: {
        program: [
          '1f03e90fb70e66229c92260a070821c98f642eb6d7ecc48e7210ea78a34515cc',
          '2c305f3b98dc0cd09525dc36bc4f495f08380a28aefca1372a7a170010781ed2',
        ],
        modules: ['21e5710342a6d54207b7c3b47df2caed1a2091d46ce7c8f30bd6cc8e30590e11'],
      },
      math: {
        program: [
          '8a055594b90410f584afb1dc30d15fa1a941014383e9c39bf5fd8d9aaace09f7',
          'cc15df607664a670b836009c5858752e18b8a49616bad22e2521e4981d89d5a2',
        ],
        modules: [
          '1def75a8ead0e704b1cbd84991cc757b22114a40e17e07c542eea263a893d750',
          'ee72932a3d24a9a8d032bae82e6e8b273f739a82897aef6b2db544d12289e05e',
        ],
      },
      english: {
        program: [
          '22bea482055cba9ae3427256c907336e548a0e380ded87512afc63a0f5eb688c',
          '470f6be3867baf5aa429129bb865b4d3cac7f8bd2f540a8d6eaa62fbe17e1e1a',
        ],
        modules: [
          '8ff99667ec9807eb1616691e378ea260af133ba258a7d9d6c85d32697dbc887e',
          'a23ec81dfef7a0d7b7c8fad49c8c269dd39610b71eacd4b30fead96ce6a0eecf',
        ],
      },
    },
  },
);
