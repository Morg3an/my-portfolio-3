'use client';

import { lazy, Suspense, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { home } from '@/content/site';
import { waiting, words } from './words.css';

// If it can't be loaded, the visitor gets the street.
const Scene = lazy(() => import('./scene').catch(() => ({ default: Stop })));

function Stop(): ReactNode {
  useEffect(() => { delete document.documentElement.dataset.opening; }, []);
  return null;
}

// `data-opening` on <html> says whether it plays. The script in the layout and the replay button set it.
function onChange(changed: () => void) {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: ['data-opening'] });
  return () => { observer.disconnect(); };
}

export function Opening() {
  const playing = useSyncExternalStore(onChange, () => document.documentElement.dataset.opening !== undefined, () => false);
  return (
    <>
      <div className={waiting} aria-hidden="true"><p className={words}>{home.opening.text[0]}</p></div>
      {playing && <Suspense><Scene /></Suspense>}
    </>
  );
}
