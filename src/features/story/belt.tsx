'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { moves, onMotion } from '@/ui/motion';
import { wide } from '@/ui/tokens.css';
import { belt, pause } from './story.css';

/** Pixels a second. */
const SPEED = 40;
/** How long the row rests after the visitor lets go. */
const REST = 3000;

/** The mouse pulls the row along by its pictures. The words stay free to be selected, and fingers already scroll. */
function grab({ target, currentTarget: row, pointerType, button, pointerId, clientX }: PointerEvent<HTMLDivElement>) {
  const picture = (target as Element).closest<HTMLElement | SVGElement>('svg, img');
  if (!picture || pointerType !== 'mouse' || button !== 0) return;
  const start = row.scrollLeft + clientX;
  // Keeps following the mouse when it leaves the picture.
  picture.setPointerCapture(pointerId);
  picture.onpointermove = (move) => { row.scrollLeft = start - move.clientX; };
  picture.onlostpointercapture = () => { picture.onpointermove = null; };
}

/** On wide screens, a row that drifts from end to end and back. The browser's own scrolling moves it by hand. */
export function Belt({ words, children }: { words: { pause: string; play: string }; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const row = ref.current;
    if (!row || !playing) return;
    const isWide = matchMedia(wide);
    let inView = false;
    let frame = 0;
    let at = 0;
    let direction = 1;
    let last = 0;
    let restUntil = 0;

    const step = (now: number) => {
      // Somewhere else than we left it: the visitor used the slider, a swipe or the arrow keys.
      const moved = Math.abs(row.scrollLeft - at) > 1;
      if (moved || row.matches(':hover, :focus-visible')) {
        at = row.scrollLeft;
        restUntil = now + REST;
      } else if (now > restUntil) {
        const end = row.scrollWidth - row.clientWidth;
        // A tab in the background gets no frames, so the first one back may not count for all that time.
        at = Math.max(0, Math.min(end, at + (direction * SPEED * Math.min(now - last, 50)) / 1000));
        if (at === 0) direction = 1;
        else if (at === end) direction = -1;
        row.scrollLeft = at;
      }
      last = now;
      frame = requestAnimationFrame(step);
    };
    // No frames at all while there is nothing to move or nobody to see it.
    const update = () => {
      cancelAnimationFrame(frame);
      if (!inView || !isWide.matches || !moves()) return;
      at = row.scrollLeft;
      last = performance.now();
      restUntil = last + REST;
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver((entries) => {
      inView = entries.at(-1)?.isIntersecting ?? false;
      update();
    });
    observer.observe(row);
    isWide.addEventListener('change', update);
    const forget = onMotion(update);
    return () => {
      observer.disconnect();
      isWide.removeEventListener('change', update);
      forget();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <>
      <div ref={ref} className={belt} role="region" aria-label="My story, in order" tabIndex={0} onPointerDown={grab}>{children}</div>
      <button type="button" className={pause} onClick={() => { setPlaying(!playing); }}>{playing ? words.pause : words.play}</button>
    </>
  );
}
