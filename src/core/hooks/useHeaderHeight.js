// src/core/hooks/useHeaderHeight.js
import { useEffect } from 'react';

export function useHeaderHeight(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (ref.current) {
        document.documentElement.style.setProperty('--header-h', `${ref.current.offsetHeight}px`);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [ref]);
}
