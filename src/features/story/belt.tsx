'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { belt } from './story.css';

/** A row that scrolls sideways on wide screens. The browser handles touch and arrow keys; this adds the wheel. */
export function Belt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    function onWheel(event: WheelEvent) {
      if (!row || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const before = row.scrollLeft;
      // Firefox counts in lines, not pixels.
      row.scrollLeft += event.deltaY * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1);
      // At either end the row doesn't move, so the page scrolls as usual.
      if (row.scrollLeft !== before) event.preventDefault();
    }
    // React's own onWheel is passive, and could not hold the page still.
    row.addEventListener('wheel', onWheel, { passive: false });
    return () => row.removeEventListener('wheel', onWheel);
  }, []);

  return <div ref={ref} className={belt} role="region" aria-label="My story, in order" tabIndex={0}>{children}</div>;
}
