import type { ILesson } from './types';
import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isLesson } from './types';
export const repository = createMockCollection<ILesson>(
  'unisreda.portal.v1.lesson',
  seed.filter(isLesson),
  isLesson,
  {
    version: '2026-11-content-3',
    previous: {
      'lesson-law': [
        'b9cd70ea33dde60489c6dabe7f1b3f9ce4e16d95de8cc4b29aa3803cf1273d16',
        'cde1a8be0dbc93430c89f410d082bbd3b8e1cc90af870d5b6085e840e972c4b2',
      ],
      'lesson-math': [
        '0d51ef60164ea81cd5e8a2c6ce251e404285eee449dd6200c03f8b1acb2b0454',
        '6934ad85be1eba6a2d983f1aade6ae89e12a94b82b90c9b9bf6c65c273029211',
      ],
      'lesson-english': [
        '9496f5a4ae3296aaeb5a656ae0c8eaa91e007da6216fd30b268622962387d558',
        'dfd9b15e6920925794a2d43944da46ac84280f7edd33cbecc3157ad0d61750e6',
      ],
      'lesson-law-2': ['7e15b96f5c61ccdf0ade32015d13c7492b5622ae92942205f5beed3bca6695c3'],
      'lesson-law-3': ['9fcb615cfb67db8f13bf2628f5844d676373f49d232e596f3f790f38b6cd5e34'],
      'lesson-law-draft': ['99f13e1963edc5c423cf324ddb3b9e3afb3559017ab3da58c78631ddd253bffc'],
      'lesson-math-2': ['4b83993c074f3101be7dfa26b02741b596ee3392a5d66f94fbf294498afa8392'],
      'lesson-math-3': ['47ebd84b50f527ecd84b1b97890cb96b3ae2816fc5f490443d269c2b30310079'],
      'lesson-math-draft': ['18e56b26abd3d167f68dfd7f3cac43a9de42356560ec4d89ced88cf09d09ab03'],
      'lesson-english-2': ['50f727e499b52ad6135b902e274721ecff7625b57f3930770aa2943c467be65a'],
      'lesson-english-3': ['f9da9ba9b54788fabb17ae8b415230f73a6e45f82ec9a65a0edc3def5516d51e'],
      'lesson-english-draft': ['011e9607d933676dddffc82f1f3c7163b87ee0461af9d3f772eb2b828540a86a'],
    },
    originalIds: ['lesson-law', 'lesson-math', 'lesson-english'],
    versions: {
      '2026-11-content-2': [
        'lesson-law',
        'lesson-law-2',
        'lesson-law-3',
        'lesson-law-draft',
        'lesson-math',
        'lesson-math-2',
        'lesson-math-3',
        'lesson-math-draft',
        'lesson-english',
        'lesson-english-2',
        'lesson-english-3',
        'lesson-english-draft',
      ],
    },
  },
);
