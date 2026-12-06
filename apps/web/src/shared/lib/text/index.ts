export const sentencePreview = (value: string, locale: string, count = 2): string =>
  [...new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(value.trim())]
    .slice(0, count)
    .map((item) => item.segment)
    .join('')
    .trim();

export { learningSegments } from './learning-segments';
