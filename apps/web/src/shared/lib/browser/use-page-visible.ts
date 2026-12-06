import { useSyncExternalStore } from 'react';

const subscribe = (notify: () => void) => {
  document.addEventListener('visibilitychange', notify);
  return () => document.removeEventListener('visibilitychange', notify);
};
const snapshot = () => document.visibilityState === 'visible';
export const usePageVisible = () => useSyncExternalStore(subscribe, snapshot, () => false);
