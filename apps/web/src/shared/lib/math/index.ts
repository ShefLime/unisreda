import 'katex/dist/katex.min.css';
import { renderToString } from 'katex';

let fonts: Promise<void> | undefined;
export const loadMathFonts = (): Promise<void> => {
  fonts ??= Promise.all([
    document.fonts.load('16px KaTeX_Main'),
    document.fonts.load('italic 16px KaTeX_Main'),
    document.fonts.load('italic 16px KaTeX_Math'),
    document.fonts.load('16px KaTeX_Size1'),
  ]).then(
    () => undefined,
    () => undefined,
  );
  return fonts;
};

export const renderMath = (value: string, display: boolean): string =>
  renderToString(value, {
    displayMode: display,
    output: 'htmlAndMathml',
    throwOnError: false,
    trust: false,
    strict: 'ignore',
    maxSize: 20,
    maxExpand: 1000,
  });
