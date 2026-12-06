import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isRoom } from './types';
export const repository = createMockCollection(
  'unisreda.portal.v1.room',
  seed.filter(isRoom),
  isRoom,
  {
    version: '2026-11-content-3',
    previous: {
      'room-ru': [
        '2e2d4c586568bb97e66df2b41ed7be268b2cb6a6485c69c47372e2b9b3f26360',
        'df2af86861d4660963496cc311ca7ec22ca79fc75b68605e483a4402cceb2a5a',
      ],
      'room-en': [
        '4ea8aa80e7d392665531141d0f785f9f8f60f0525b091a3a54478e4d41a8a604',
        '62fb2aee1ec4367260a39c208df9c5728e6b840b04311e622a36540c8e9a3602',
        'aae2896a3ba10b6453546a2b3001d453546f59695933e98a3ac163fc13082eaa',
      ],
      'room-fr': [
        '8dcc719cce7ac6afe46e4d26169f308163f8fc031aa8fbf8a1d72f542956b1ed',
        'd11923046dc6f447c654cfbe26983fd47ffb715b14e106c98a91970844e742f5',
        'ff1933e5e601d40720381b51b1bfa7de6c65a9eb91e6c13c98a6afe904791327',
      ],
      'room-math-ru': ['7f98ff7e32572172fcc3cb56d66e3e9673b9e79312d66821a9df9f64230a7e49'],
      'room-math-en': [
        '02903f909a70ad31b56f039d5e947d965deb65c1910e1b0a16fd207c50c7b908',
        '96e3961ab09b9ba960521a564e44581e996f5171d011543d1158b79bdd2db7bc',
      ],
      'room-english-en': [
        '262b29bcd4592364d8144547036c1bc252cfef786a2cc4c43c5661a77a1a9ddb',
        'c1fc4d2665b6f5df8f6c43075fefce2ecce54c34273c514fb6c8358a510d03fe',
      ],
      'room-english-fr': [
        '317e99be570c6a078a077147d0ed735680c35207c56ce2c85c0c1866ec1521d9',
        'ca67e10ed4081157c3b79a0e02300c13567f184d59ce108b58954b70c4ab8a64',
      ],
    },
    originalIds: ['room-ru', 'room-en', 'room-fr'],
    versions: {
      '2026-11-content-2': [
        'room-ru',
        'room-en',
        'room-fr',
        'room-math-ru',
        'room-math-en',
        'room-english-en',
        'room-english-fr',
      ],
    },
  },
);
