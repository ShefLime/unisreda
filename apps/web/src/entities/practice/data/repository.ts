import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import type { IPractice } from './types';
import { isPractice } from './types';
export const repository = createMockCollection<IPractice>(
  'unisreda.portal.v1.practice',
  seed.filter(isPractice),
  isPractice,
  {
    version: '2026-11-content-4',
    previous: {
      'practice-law': [
        '20e9f027af49ab2c81d71a1d563aa9742e0cc6757d9d7e6aaca720a1674e126d',
        'a15d4ebbcb8e77e2d145dba81725f67b902e29c45241907cbfaa894bb9bde09c',
        'ef07adb7781eb7d92cc6ba01a61eec1d7daba67cd42e93db59a945da8b989dc7',
      ],
      'practice-math': [
        '8f34aacaff33e19381475b9284b59ae6bb51cc9f10c14e875a786ff1fd6efced',
        'a098cdc4d069c29a6c922d4b55817e80d0881579f26065029d9eecb8a08b5598',
        'f773ac214312b5409d7d2be9f27b9da2dfb3a9c576de286794c84333979b09d9',
      ],
      'practice-english': [
        '0936475ca6c153153c53cefea4b03e04194689660cf1557d945142c63505faa3',
        'd2702505c4e4d8e389e8c37ebb10e4e042fe4a587b7c69dc35bcca8f394aa8d0',
        'eda0c730bbeacc921c7f6a000ea51d38fe57a1125a318f9ec4496511854be690',
      ],
      'practice-cards': [
        '54ef74b8b0751db1980c07fa6669a9034fb5dd307da5e42a74cce469f4bed229',
        'a19fbac67702f3c7c1fbcb815bd59b21f374a1f94f6c1718ecd81577ca4f3006',
        'cdf4795ae11578c2eec8eb4fb98d332cde3569f4580976926e2ac9eaf2bad451',
      ],
      'practice-task': ['19f8750fb1b8ce528798638df5b382591a9dbde304d5c04e4d5c0e01c8a42074'],
      'practice-mistakes': [
        '4e8329f79fea5a3c2dbde85d4461f05bc4f888ad65f5fcaece0e560d59e772ac',
        'f90d8c9d627534af37e38812ac1b270d09505447a352a9c189304dd3563aa947',
      ],
      'practice-oral': [
        '8ab95af4704708c9cd61bc6e4ec96e13db1879ccde9b367b55e4b05c1d847396',
        'bc06481780857dd051e136190708cb612267dc52c49506ffb80dc57fde2aae58',
      ],
      'practice-exam': [
        '04b5bb96a4b03f364282d64f16b3c7a96a27c51dab5e34dada3c78a305e4bc6c',
        '0b7e536a1d46fa4938585a402ff2582de6b42c8da8982b47bfbe637485e9284f',
      ],
      'practice-law-2': [
        '99d823fe1f983fdf4961b6c89c25de35c07a1ad8bfd8ecad989779d9c7aa9742',
        'a9ac10823648c7df7d5faf022a69056f5fcf7241df91104b14d04b4937e6bf6b',
      ],
      'practice-law-3': [
        '345de9d1b1a5c6343c0191173773ed8d1854a3a251079fae869ea3c6b6ededd8',
        'e10fefa3c1d116481aaf3244268295f5f8aa111e0918f627730b7bacb206eb2b',
      ],
      'practice-law-draft': ['7c1a9dd2e96df19c01e6f847737e506b11f7a4b48f21066bf462f8a7aa9b1e90'],
      'practice-math-2': [
        '56dbbec21cafafa25540a512e300e42efa05c2486a26c271913fac29e54dd1c9',
        '8f4f18aa0820b9e6288fb880df4ea94cfea9ed6ebc3788b3ea6894c0583cf2e8',
      ],
      'practice-math-3': [
        '0ba34f0d322cfde0e9a745358a3816a6e13920edaab62e7c57758230480d9bc1',
        '9b5ceba5d6fad170c1ba5aeb20ed4a93737c75bf711d8f5b364ef4aad2fcc53e',
      ],
      'practice-math-draft': ['d726292d649b3351b99bbcb5fb35907d44ea5ca765809c69fb274c5be346bf66'],
      'practice-english-2': [
        '0d41876f32c74c2ba0bf7192a828b696a5a46f997b8b1b42bf00ea5f68324874',
        '547d9df08e13bba0fc75ca7ebf74e7aaeb47afd4aee6419569f62bab6dab0f76',
      ],
      'practice-english-3': [
        '62e638df46f4a45e1f0158e01352d99d2a0ca4402712d0ad08f8204a21c25763',
        '7bc5b215fc39d616d7d33559d3323dbc9755907a7f0aa3de96954f2b82f8a7b6',
      ],
      'practice-english-draft': [
        '52aaaa0eaac22e56ef86cd116d7a70f2bbc60e9921ff7768399c56da9c8e412b',
      ],
      'practice-math-cards': [
        '69a55bd6d47bae88dbbd5b5a0772abb44828eb271981fd0bb293f9fe53d7005e',
        'd39e48b645710f5a3b90e49f0b2a9035b435ac733323b1d33614d5ccbcbb6474',
      ],
      'practice-english-cards': [
        '32be73db45dea587b8b02e4b6182b4edae7abc7435271ea7823e6d86586ca8d5',
        '98ce2429a27696e6f670446b4f10d1fe3f2b61458be0618738ad2ea25f621645',
      ],
      'practice-english-oral': ['84c131deb22694b62bd3c3949782b2b877e05fc2c9d25d03f5ff473c469e75db'],
      'practice-math-case': ['8ee6bff41ceb4c000fa797abf13f6995208611ead2a7fb0c7b226fe8ba266162'],
    },
    originalIds: [
      'practice-law',
      'practice-math',
      'practice-english',
      'practice-cards',
      'practice-task',
      'practice-mistakes',
      'practice-oral',
      'practice-exam',
    ],
    versions: {
      '2026-11-content-2': [
        'practice-law',
        'practice-math',
        'practice-english',
        'practice-cards',
        'practice-task',
        'practice-mistakes',
        'practice-oral',
        'practice-exam',
        'practice-law-2',
        'practice-law-3',
        'practice-law-draft',
        'practice-math-2',
        'practice-math-3',
        'practice-math-draft',
        'practice-english-2',
        'practice-english-3',
        'practice-english-draft',
        'practice-math-cards',
        'practice-english-cards',
        'practice-english-oral',
        'practice-math-case',
      ],
      '2026-11-content-3': [
        'practice-law',
        'practice-math',
        'practice-english',
        'practice-cards',
        'practice-task',
        'practice-mistakes',
        'practice-oral',
        'practice-exam',
        'practice-law-2',
        'practice-law-3',
        'practice-law-draft',
        'practice-math-2',
        'practice-math-3',
        'practice-math-draft',
        'practice-english-2',
        'practice-english-3',
        'practice-english-draft',
        'practice-math-cards',
        'practice-english-cards',
        'practice-english-oral',
        'practice-math-case',
      ],
    },
  },
);
