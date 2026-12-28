'use client';

import { useSyncExternalStore } from 'react';
import { still } from './motion';
import { hidden } from './shared.css';
import { themeButton } from './shell.css';
import { nairobiTime } from './theme';

function everySecond(tick: () => void) {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
}

function switchTheme() {
  // The browser fades from one picture of the page to the other. See global.css.ts.
  if ('startViewTransition' in document && !matchMedia(still).matches) document.startViewTransition(change);
  else change();
}

function change() {
  const { dataset } = document.documentElement;
  const theme = dataset.theme === 'night' ? 'day' : 'night';
  dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
}

export function ThemeButton() {
  // The page is built ahead of time, so the server cannot know the time.
  const time = useSyncExternalStore(everySecond, () => nairobiTime(new Date()), () => '');
  return (
    <button type="button" className={themeButton} onClick={switchTheme}>
      Nairobi {time}{' '}
      <span className={hidden}>switch between day and night</span>
    </button>
  );
}
