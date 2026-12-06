interface ILearningSegment {
  kind: 'text' | 'math' | 'link';
  value: string;
  display?: boolean;
}
const superscripts: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};
const functions = new Set(['sin', 'cos', 'tan', 'ln', 'log']);
const plainFormula = (value: string) => {
  const identifiers = value.match(/[A-Za-z]+/gu) ?? [];
  return (
    identifiers.length > 0 &&
    identifiers.every((word) => word.length === 1 || functions.has(word)) &&
    (/[=+*·^′²³⁴⁵⁶⁷⁸⁹⁰−]/u.test(value) ||
      /(?:sin|cos|tan|ln|log|[a-z])\(/u.test(value) ||
      /^\d+[a-z]$/u.test(value))
  );
};
const plainToTex = (value: string) =>
  value
    .replace(
      /[⁰¹²³⁴⁵⁶⁷⁸⁹]+/gu,
      (power) => `^{${[...power].map((digit) => superscripts[digit]).join('')}}`,
    )
    .replaceAll('′', "'")
    .replaceAll('·', '\\cdot ')
    .replace(/\b(sin|cos|tan|ln|log)\b/gu, '\\$1');

export const learningSegments = (value: string): ILearningSegment[] => {
  const pattern =
    /https?:\/\/[^\s]+|\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|[A-Za-z0-9][A-Za-z0-9()[\]′'²³⁴⁵⁶⁷⁸⁹⁰=+*·^−-]*/gu;
  const result: ILearningSegment[] = [];
  const append = (segment: ILearningSegment) => {
    const previous = result.at(-1);
    if (segment.kind === 'text' && previous?.kind === 'text') previous.value += segment.value;
    else result.push(segment);
  };
  let end = 0;
  for (const match of value.matchAll(pattern)) {
    if (match.index > end) append({ kind: 'text', value: value.slice(end, match.index) });
    const token = match[0];
    if (token.startsWith('http')) append({ kind: 'link', value: token });
    else if (token.startsWith('$$') || token.startsWith('\\['))
      append({ kind: 'math', value: token.slice(2, -2), display: true });
    else if (token.startsWith('$')) append({ kind: 'math', value: token.slice(1, -1) });
    else if (token.startsWith('\\(')) append({ kind: 'math', value: token.slice(2, -2) });
    else
      append(
        plainFormula(token)
          ? { kind: 'math', value: plainToTex(token) }
          : { kind: 'text', value: token },
      );
    end = match.index + token.length;
  }
  if (end < value.length) append({ kind: 'text', value: value.slice(end) });
  return result;
};
