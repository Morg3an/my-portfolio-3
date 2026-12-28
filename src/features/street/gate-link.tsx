'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { still } from '@/ui/motion';
import { gate } from './gate.css';

const SWING = 450;

/** Swings the leaves open and moves the view in. The drift after that keeps going until the page is there. */
function walkIn(link: HTMLElement, street: Element) {
  const box = link.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const { left, top } = street.getBoundingClientRect();
  // The posts stay in view, so a slow page never leaves the screen blank.
  const zoom = Math.min((1.3 * innerHeight) / box.height, (1.1 * innerWidth) / box.width);
  const move = (scale: number) => `translate(${innerWidth / 2 - x}px, ${innerHeight / 2 - y}px) scale(${scale})`;

  link.dataset.open = '';
  const walk = street.animate(
    {
      transformOrigin: `${x - left}px ${y - top}px`,
      transform: ['none', move(zoom), move(zoom * 1.2)],
      offset: [0, SWING / 10_000, 1],
      easing: ['ease-in', 'linear'],
    },
    { duration: 10_000, fill: 'forwards' },
  );
  // A browser may keep this page and show it again on the way back. It must not still be zoomed in.
  addEventListener('pagehide', () => {
    walk.cancel();
    delete link.dataset.open;
  }, { once: true });
}

export function GateLink({ href, children }: { href: string; children: ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Set below. Only the way back has it, so other visits start at the top.
    if ((history.state as { gate?: string } | null)?.gate === href) ref.current?.focus();
  }, [href]);

  return (
    <Link
      ref={ref}
      href={href}
      className={gate}
      // Next.js calls this for plain clicks only: Ctrl, Cmd, Shift and middle clicks open a tab as usual.
      onNavigate={(event) => {
        history.replaceState({ ...history.state, gate: href }, '');
        const link = ref.current;
        const street = link?.closest('[data-street]');
        if (!link || !street || matchMedia(still).matches) return;
        event.preventDefault();
        if (link.dataset.open === '') return;
        walkIn(link, street);
        // Unless the visitor has gone somewhere else in the meantime.
        setTimeout(() => { if (street.isConnected) router.push(href); }, SWING);
      }}
    >
      {children}
    </Link>
  );
}
