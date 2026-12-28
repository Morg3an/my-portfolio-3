'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { still } from '@/ui/motion';
import { gate } from './gate.css';

/** The page is asked for here, and dissolves in while the view is still moving. */
const ASK = 700;
const ARRIVE = 850;
const LEAVE = 700;

/** The gate last walked into. It is forgotten on a reload, so only a real way back zooms out. */
let inside = '';

/** Moves the view between the whole street, 0, and the light in the doorway, 1. */
function camera(link: HTMLElement, street: Element) {
  const box = link.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const { left, top } = street.getBoundingClientRect();
  // The posts stay in view, so a slow page never leaves the screen blank.
  const zoom = Math.max(2, (0.9 * innerWidth) / box.width);
  return {
    // Twice: a single value would be the end only, and the view would start from the middle of the street.
    transformOrigin: Array<string>(2).fill(`${x - left}px ${y - top}px`),
    // Each step multiplies the size, so the speed looks even all the way in.
    at: (k: number) => `translate(${(innerWidth / 2 - x) * k}px, ${(innerHeight / 2 - y) * k}px) scale(${zoom ** k})`,
  };
}

const steps = Array.from({ length: 21 }, (_, i) => i / 20);

/** Swings the leaves open and moves the view in. The drift after that keeps going until the page is there. */
function walkIn(link: HTMLElement, street: Element) {
  const { transformOrigin, at } = camera(link, street);
  link.dataset.open = '';
  const walk = street.animate(
    { transformOrigin, transform: steps.map(at) },
    { duration: ARRIVE, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' },
  );
  const drift = street.animate(
    { transformOrigin, transform: [at(1), at(1.05)] },
    { delay: ARRIVE, duration: 10_000, fill: 'forwards' },
  );
  // A browser may keep this page and show it again on the way back. It must not still be zoomed in.
  // Not addEventListener: each walk would add one more, and each keeps a whole street in memory.
  window.onpagehide = () => {
    walk.cancel();
    drift.cancel();
    delete link.dataset.open;
  };
}

/** The same way back: the view moves out while the leaves close. */
function walkOut(link: HTMLElement, street: Element) {
  const { transformOrigin, at } = camera(link, street);
  const leaves = () => link.getAnimations({ subtree: true });
  // Wide open before the first picture, then closing for as long as the view moves.
  link.dataset.open = '';
  leaves().forEach((swing) => { swing.finish(); });
  delete link.dataset.open;
  leaves().forEach((swing) => { swing.effect?.updateTiming({ duration: LEAVE }); });
  street.animate({ transformOrigin, transform: steps.map(at).reverse() }, { duration: LEAVE, easing: 'ease-out' });
}

export function GateLink({ href, children }: { href: string; children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Set below. Only the way back has it, so other visits start at the top.
    if ((history.state as { gate?: string } | null)?.gate !== href) return;
    const link = ref.current;
    const street = link?.closest('[data-street]');
    link?.focus();
    if (link && street && inside === href && !matchMedia(still).matches) walkOut(link, street);
    inside = '';
    // Kept for Forward and Back again. After a reload or a click, the visitor's own place counts.
    const forget = () => { history.replaceState({ ...history.state, gate: undefined }, ''); };
    addEventListener('beforeunload', forget);
    addEventListener('click', forget, true);
    return () => {
      removeEventListener('beforeunload', forget);
      removeEventListener('click', forget, true);
    };
  }, [href]);

  return (
    <Link
      ref={ref}
      href={href}
      className={gate}
      // Next.js calls this for plain clicks only: Ctrl, Cmd, Shift and middle clicks open a tab as usual.
      onNavigate={(event) => {
        const link = ref.current;
        const street = link?.closest('[data-street]');
        // Already walking through a gate. A second click changes nothing.
        if (street?.querySelector('[data-open]')) {
          event.preventDefault();
          return;
        }
        history.replaceState({ ...history.state, gate: href }, '');
        if (!link || !street || matchMedia(still).matches) return;
        event.preventDefault();
        walkIn(link, street);
        setTimeout(() => {
          // The visitor has gone somewhere else in the meantime.
          if (!street.isConnected) return;
          inside = href;
          // The page dissolves in for this type only. See its page.tsx and global.css.ts.
          router.push(href, { transitionTypes: ['walk'] });
        }, ASK);
      }}
    >
      {children}
    </Link>
  );
}
