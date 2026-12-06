import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';
export const createUiStore = <T>(initial: T) => {
  const store = createStore<T>()(() => initial);
  return {
    useValue: (): T => useStore(store),
    get: (): T => store.getState(),
    set: (value: T): void => store.setState(value, true),
  };
};
