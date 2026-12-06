export type TLessonArtwork =
  | 'chain'
  | 'product'
  | 'function'
  | 'treaty'
  | 'position'
  | 'note'
  | 'argument'
  | 'compromise'
  | 'follow-up'
  | 'default';
export const lessonArtwork = (title: string): TLessonArtwork => {
  const kinds: (keyof typeof hints)[] = [
    'chain',
    'product',
    'function',
    'treaty',
    'position',
    'note',
    'argument',
    'compromise',
    'follow-up',
  ];
  return kinds.find((kind) => new RegExp(hints[kind], 'iu').test(title)) ?? 'default';
};
import hints from '../data/artwork-hints.json';
