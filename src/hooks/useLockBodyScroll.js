import { useEffect } from 'react';

/**
 * Locks page scrolling while `locked` is true (e.g. when the mobile menu
 * is open). Restores the previous overflow value on cleanup.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
