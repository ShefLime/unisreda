import { use } from 'react';
import { loadMathFonts, renderMath } from '@/shared/lib/math';
import s from './styles.module.css';

export default function MathText({ value, display = false }: { value: string; display?: boolean }) {
  use(loadMathFonts());
  return (
    <span
      className={display ? s.mathDisplay : s.mathInline}
      dangerouslySetInnerHTML={{ __html: renderMath(value, display) }}
    />
  );
}
