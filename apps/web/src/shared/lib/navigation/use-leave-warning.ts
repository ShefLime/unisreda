import { useEffect } from 'react';
import { navigate, registerNavigationGuard } from './core';

export const useLeaveWarning = (active: boolean, message: string): void => {
  useEffect(() => {
    if (!active) return;
    const unregister = registerNavigationGuard(() => globalThis.confirm(message));
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self'))
        return;
      const destination = new URL(link.href, globalThis.location.href);
      const current = globalThis.location;
      if (
        destination.origin !== current.origin ||
        destination.pathname !== current.pathname ||
        destination.search !== current.search ||
        !destination.hash.startsWith('#/')
      )
        return;
      event.preventDefault();
      navigate(destination.hash);
    };
    globalThis.addEventListener('beforeunload', beforeUnload);
    globalThis.document.addEventListener('click', onClick, true);
    return () => {
      unregister();
      globalThis.removeEventListener('beforeunload', beforeUnload);
      globalThis.document.removeEventListener('click', onClick, true);
    };
  }, [active, message]);
};
