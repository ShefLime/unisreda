import { useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import s from './styles.module.css';
export const ScrollRegion = ({
  label,
  children,
  vertical = false,
  viewport = false,
  scrollToEndKey,
}: {
  label: string;
  children: ReactNode;
  vertical?: boolean;
  viewport?: boolean;
  scrollToEndKey?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [available, setAvailable] = useState<number>();
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      if (viewport) {
        const main = element.closest('main');
        const inset = main ? Number.parseFloat(getComputedStyle(main).paddingBlockEnd) : 16;
        const height = window.visualViewport?.height ?? window.innerHeight;
        setAvailable(
          Math.max(160, height - Math.max(0, element.getBoundingClientRect().top) - inset),
        );
      }
      setOverflow(
        element.scrollWidth > element.clientWidth + 1 ||
          element.scrollHeight > element.clientHeight + 1,
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    if (viewport && element.parentElement) observer.observe(element.parentElement);
    window.addEventListener('resize', measure);
    window.visualViewport?.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.visualViewport?.removeEventListener('resize', measure);
    };
  }, [viewport]);
  useLayoutEffect(() => {
    if (scrollToEndKey !== undefined && ref.current)
      ref.current.scrollTop = ref.current.scrollHeight;
  }, [scrollToEndKey]);
  return (
    <div
      ref={ref}
      role={overflow ? 'region' : undefined}
      aria-label={overflow ? label : undefined}
      tabIndex={overflow ? 0 : undefined}
      style={viewport && available !== undefined ? { maxBlockSize: available } : undefined}
      className={[
        s.scrollRegion,
        vertical ? s.scrollVertical : '',
        viewport ? s.scrollViewport : '',
      ].join(' ')}
    >
      {children}
    </div>
  );
};
