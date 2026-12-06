import { useSyncExternalStore } from 'react';
export const useMediaQuery = (query: string) => {
  const subscribe = (listener: () => void) => {
    const media = globalThis.matchMedia(query);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  };
  return useSyncExternalStore(
    subscribe,
    () => globalThis.matchMedia(query).matches,
    () => false,
  );
};
