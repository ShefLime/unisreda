import { useSyncExternalStore } from 'react';
interface INavigationEntry {
  scope: string;
  index: number;
}
const entryFrom = (value: unknown): INavigationEntry | undefined => {
  if (!value || typeof value !== 'object' || !('uiNavigation' in value)) return;
  const entry = value.uiNavigation;
  if (
    entry &&
    typeof entry === 'object' &&
    'scope' in entry &&
    typeof entry.scope === 'string' &&
    'index' in entry &&
    typeof entry.index === 'number'
  )
    return { scope: entry.scope, index: entry.index };
};
const listeners = new Set<() => void>();
const initial = entryFrom(globalThis.history.state);
const scope = initial?.scope ?? globalThis.crypto.randomUUID();
let currentIndex = initial?.index ?? 0;
let currentHash = globalThis.location.hash;
let restoring: number | undefined;
let guard: (() => boolean) | undefined;
const stateAt = (index: number) => {
  const state: unknown = globalThis.history.state;
  return { ...(state && typeof state === 'object' ? state : {}), uiNavigation: { scope, index } };
};
const stamp = (index: number) =>
  globalThis.history.replaceState(stateAt(index), '', globalThis.location.href);
const emit = () => listeners.forEach((listener) => listener());
const onLocationChange = () => {
  let entry = entryFrom(globalThis.history.state);
  const next = globalThis.location.hash;
  if (restoring !== undefined) {
    if (entry?.scope === scope && entry.index === restoring) restoring = undefined;
    return;
  }
  if (entry?.scope !== scope) {
    entry = { scope, index: currentIndex + 1 };
    stamp(entry.index);
  }
  if (entry.index === currentIndex && next === currentHash) return;
  if (next !== currentHash && guard && !guard()) {
    restoring = currentIndex;
    globalThis.history.go(currentIndex - entry.index);
    return;
  }
  currentIndex = entry.index;
  currentHash = next;
  emit();
};
const subscribe = (listener: () => void): (() => void) => {
  if (!listeners.size) {
    stamp(currentIndex);
    globalThis.addEventListener('popstate', onLocationChange);
    globalThis.addEventListener('hashchange', onLocationChange);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      globalThis.removeEventListener('popstate', onLocationChange);
      globalThis.removeEventListener('hashchange', onLocationChange);
    }
  };
};
export const useLocationHash = (): string =>
  useSyncExternalStore(
    subscribe,
    () => currentHash,
    () => '',
  );
export const navigate = (path: string): void => {
  const next = path.startsWith('#') ? path : `#${path}`;
  if (restoring !== undefined || next === currentHash || (guard && !guard())) return;
  currentIndex += 1;
  currentHash = next;
  globalThis.history.pushState(stateAt(currentIndex), '', next);
  emit();
};
export const registerNavigationGuard = (next: () => boolean): (() => void) => {
  guard = next;
  return () => {
    if (guard === next) guard = undefined;
  };
};
export const navigateBack = (fallback: string): void => {
  if (currentIndex > 0) globalThis.history.back();
  else navigate(fallback);
};
