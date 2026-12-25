import { useEffect, useRef } from 'react';

/**
 * For the shorter of two side-by-side columns: it stays in view while the longer one scrolls.
 * A column taller than the window sticks once its bottom edge has been reached.
 */
export function useStick(topGap) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const place = () => {
      el.style.top = `${Math.min(topGap, window.innerHeight - el.offsetHeight - 24)}px`;
    };
    const ro = new ResizeObserver(place);
    ro.observe(el);
    window.addEventListener('resize', place);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [topGap]);
  return ref;
}
