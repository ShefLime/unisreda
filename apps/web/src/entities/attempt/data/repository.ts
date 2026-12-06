import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isAttempt } from './types';
export const repository = createMockCollection(
  'unisreda.portal.v1.attempt',
  seed.filter(isAttempt),
  isAttempt,
  {
    version: '2026-11-content-3',
    previous: {
      'evidence-student-1-practice-law-0': [
        'fe0c7290ad23548244507d5baabd10917bd16e51f0e4c88879ffc11f748c9149',
      ],
      'evidence-student-1-practice-law-1': [
        'd22a652c87dacc36eff61cd3ced96157709b97a35d35c3435b53b4cdcbf16ce5',
      ],
      'evidence-student-3-practice-law-0': [
        '904923a21877dfb2042d346d74492d2f033870141169ed0c04ffc4370005436e',
      ],
      'evidence-student-3-practice-law-1': [
        '8d7e962c0fa80a4f7771e0725de0409e080282da61c460ebe9bd8ef23a78f58c',
      ],
      'evidence-student-2-practice-math-0': [
        '713d7d2b31c126d527dd4d521c5edb282abaa09bc4c95ab55f0b0b2a9d220a59',
      ],
      'evidence-student-2-practice-math-1': [
        '475b8f2385bbfc0aeff714328b1860e5522fd737e94d19d44e5aaa2dc321c715',
      ],
      'completed-student-demo-practice-law': [
        '299b7a49669df073f1bf7ca216f406bebbac46858aba024fc1565c4e64e57ed0',
      ],
      'completed-student-demo-practice-math-2': [
        'b72a8e47f7f37cbdb0b99601c78913ed3c0f35b27923463c5852680a11129797',
      ],
      'completed-student-demo-practice-english-3': [
        'e4868c3086fbb84f175ecc119e135d2521cb4ba891c2a1f4f8d0380e4281861f',
      ],
      'completed-student-1-practice-law-2': [
        '184fb7c648a2e83490cfcef3c667a1cc95236ffe7862565a944e8c7891b80891',
      ],
      'completed-student-1-practice-math-3': [
        '201aedfe5985b280c6ea2121724dc22e90919f32ec67298cb885c2c6c77609c2',
      ],
      'completed-student-2-practice-law-3': [
        'da32d625b2504dd10f165d8c87f539f4690c6d181f4d3039d4ac09e88161bd42',
      ],
      'completed-student-2-practice-english-2': [
        'edc63821e328297507c024092eaeb610a860019019ec8b289b47b6510fa329d1',
      ],
      'completed-student-3-practice-math-2': [
        '7a849bea2bcbd72e73d942d0d79e19ca6d61a68d5e54be64d5b7f5c6935fcee9',
      ],
      'completed-student-3-practice-english-3': [
        '78ad135cf3f4bae669c9cd9f4ec0fd42e9d2c3e44ef93414b7bcadff1a61f220',
      ],
      'completed-student-4-practice-law-2': [
        '261fbf439c7d7db7a0503baee076f0e554e25979a29afb2710b106652cf97719',
      ],
      'completed-student-4-practice-math-3': [
        '56c16ff9694b4e00665c372af14b19d31519d18cfb6aa5bc8e0a47d48c023b43',
      ],
      'completed-student-4-practice-english': [
        'c8cd986badcc92f6f76a4e5cfa58ba6a9bb21b3812f528a09f48d7dfe9f72440',
      ],
      'completed-student-5-practice-law-3': [
        'bb6d6bfc8f1b2b509610d58346527130bd56f818c10fecc40522c85d8881ee01',
      ],
      'completed-student-5-practice-math': [
        '61ac83258739be2cd2af4c7ad125114171f0b5d9e99bd062dbdeb553c3196ca8',
      ],
      'completed-student-6-practice-law': [
        '546cc0c5fcd0ae61f6e96084b0c5340a2cccc71ba497143fbee84a97e79ba0f5',
      ],
      'completed-student-6-practice-english-3': [
        '723636eaea28fc49980a4615d5e414ee2b0db64ed506205d9bf0dc2c5ba13f7d',
      ],
      'completed-student-7-practice-math-3': [
        '19852e00f6f87686b0f06a437bf01c3a3399ea1ffb52f96cdb43946965fe6efa',
      ],
      'completed-student-7-practice-english': [
        '1cf0329c1326b39ca77abf56ea9e8dd78f23273199b66f1f3c824583a7485d44',
      ],
      'completed-student-8-practice-law-3': [
        '03b8e7514ef1b25d62fa5c966ef022f4fb8205cf8c43a28fc193112d15fada8f',
      ],
      'completed-student-8-practice-math': [
        '9cf3d99e3e9c40a73b3985371b5fb79855d39eb3f376d9da6ad7ce0ef3f7d27c',
      ],
      'completed-student-8-practice-english-2': [
        '2e381a84c801e6dc79d46f3f43894ecdfa293c1a3909357f7c899cfd540ee02f',
      ],
      'completed-student-9-practice-law': [
        'fc1b093c76f4fc63d9e1c5603b64e847944aeddaef862ca4c5d45038896b516a',
      ],
      'completed-student-9-practice-math-2': [
        '439e777e3fbeda0a84110fdc0f496a6d495f44fe35b689ee6c07070912d42001',
      ],
      'completed-student-10-practice-law-2': [
        '413a0fa05863552735f12c2ab12e09a754c29285e6846a03412864ebcaddd4eb',
      ],
      'completed-student-10-practice-english': [
        '907b31219e1a1093bb84dab35be730e107ba8753d4708b97dc684eddbd44665b',
      ],
      'completed-student-11-practice-math': [
        '9849622bc1cd6536954588ab936e85566308e4aff767b615b52a5c63b71517a3',
      ],
      'completed-student-11-practice-english-2': [
        '63f21c44daf417cf7b5f30941209b575769c3b51980377bbd991fa30c412ea7c',
      ],
    },
    originalIds: [
      'evidence-student-1-practice-law-0',
      'evidence-student-1-practice-law-1',
      'evidence-student-3-practice-law-0',
      'evidence-student-3-practice-law-1',
      'evidence-student-2-practice-math-0',
      'evidence-student-2-practice-math-1',
    ],
    versions: {
      '2026-11-content-2': [
        'evidence-student-1-practice-law-0',
        'evidence-student-1-practice-law-1',
        'evidence-student-3-practice-law-0',
        'evidence-student-3-practice-law-1',
        'evidence-student-2-practice-math-0',
        'evidence-student-2-practice-math-1',
        'completed-student-demo-practice-law',
        'completed-student-demo-practice-math-2',
        'completed-student-demo-practice-english-3',
        'completed-student-1-practice-law-2',
        'completed-student-1-practice-math-3',
        'completed-student-2-practice-law-3',
        'completed-student-2-practice-english-2',
        'completed-student-3-practice-math-2',
        'completed-student-3-practice-english-3',
        'completed-student-4-practice-law-2',
        'completed-student-4-practice-math-3',
        'completed-student-4-practice-english',
        'completed-student-5-practice-law-3',
        'completed-student-5-practice-math',
        'completed-student-6-practice-law',
        'completed-student-6-practice-english-3',
        'completed-student-7-practice-math-3',
        'completed-student-7-practice-english',
        'completed-student-8-practice-law-3',
        'completed-student-8-practice-math',
        'completed-student-8-practice-english-2',
        'completed-student-9-practice-law',
        'completed-student-9-practice-math-2',
        'completed-student-10-practice-law-2',
        'completed-student-10-practice-english',
        'completed-student-11-practice-math',
        'completed-student-11-practice-english-2',
      ],
    },
  },
);
