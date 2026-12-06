import { createUiStore } from '@/shared/lib/store';
import { designTokens } from './design-tokens';
type TAppearance = 'light' | 'dark';
const read = (): TAppearance => {
  try {
    return localStorage.getItem('unisreda.appearance') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};
const store = createUiStore({ theme: read() });
export const useAppearance = () => {
  const { theme } = store.useValue();
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    store.set({ theme: next });
    try {
      localStorage.setItem('unisreda.appearance', next);
    } catch {
      /* The current appearance still applies. */
    }
  };
  return { theme, toggle };
};
export const appearanceConfig = (theme: TAppearance) =>
  theme === 'light'
    ? designTokens
    : {
        ...designTokens,
        onAccent: '#112a3c',
        brand: [
          '#1b3d55',
          '#244d68',
          '#31617e',
          '#477f9f',
          '#60a2c7',
          '#78bce6',
          '#8ccffc',
          '#b6dfff',
          '#cce9ff',
          '#e4f4ff',
        ] as const,
        colors: {
          background: '#0d1925',
          surface: '#14293a',
          text: '#e8f4fc',
          muted: '#aac0d2',
          border: '#345064',
          controlBorder: '#809bb1',
          assistance: '#c4a8ff',
          assistanceSoft: '#2b2445',
          navigationBackground: '#09131d',
          navigationMuted: '#aac0d2',
          positive: '#78d8b2',
          positiveSoft: '#17362f',
          warning: '#f6cf81',
          warningSoft: '#3b3020',
          danger: '#ffabb5',
          dangerSoft: '#3f2430',
        },
      };
