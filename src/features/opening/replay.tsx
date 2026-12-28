'use client';

import { home } from '@/content/site';
import { Matatu } from '@/drawings/matatu';
import { hidden } from '@/ui/shared.css';
import { matatu, replay } from './replay.css';

export function Replay() {
  return (
    <button
      type="button"
      className={replay}
      onClick={() => { document.documentElement.dataset.opening = 'play'; }}
    >
      <Matatu className={matatu} />
      <span className={hidden}>{home.opening.replay}</span>
    </button>
  );
}
