'use client';

import { useEffect } from 'react';
import { motionButton } from '@/content/site';
import { motionFor } from './motion';
import { turnOff, turnOn } from './motion.css';

/** Kept here too, for when storage is blocked. Then the choice lasts until a reload. */
let chosen: string | null = null;

function choose() {
  const { dataset } = document.documentElement;
  chosen = dataset.motion === 'on' ? 'off' : 'on';
  dataset.motion = chosen;
  try {
    localStorage.setItem('motion', chosen);
  } catch {
    // Storage is blocked. See above.
  }
}

function follow({ matches }: MediaQueryListEvent) {
  let saved = chosen;
  try {
    saved ??= localStorage.getItem('motion');
  } catch {
    // Storage is blocked. See above.
  }
  document.documentElement.dataset.motion = motionFor(matches, saved);
}

export function MotionButton({ className, onChosen }: { className: string; onChosen?: () => void }) {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    reduced.addEventListener('change', follow);
    return () => { reduced.removeEventListener('change', follow); };
  }, []);
  return (
    <button type="button" className={className} onClick={() => { choose(); onChosen?.(); }}>
      <span className={turnOn}>{motionButton.on}</span>
      <span className={turnOff}>{motionButton.off}</span>
    </button>
  );
}
