'use client';

import { useEffect, useRef } from 'react';

/** Marks the street once the visitor reaches the contact section. At night its gates then open. See gate.css.ts. */
export function Welcome() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const contact = document.getElementById('contact');
    const street = ref.current?.closest<HTMLElement>('[data-street]');
    if (!contact || !street) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      street.dataset.welcome = '';
      observer.disconnect();
    });
    observer.observe(contact);
    return () => { observer.disconnect(); };
  }, []);
  return <span ref={ref} hidden />;
}
