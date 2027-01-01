import { useEffect, useRef, useState, type ReactNode } from 'react';
import { home } from '@/content/site';
import { Matatu } from '@/drawings/matatu';
import { moves } from '@/ui/motion';
import { MotionButton } from '@/ui/motion-button';
import { hidden } from '@/ui/shared.css';
import { hoot } from './hoot';
import * as css from './scene.css';
import { words } from './words.css';

const { opening } = home;

/** Covers the whole page. The browser makes everything behind a modal dialog inert, and closes it on Escape. */
export default function Scene(): ReactNode {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const headlight = useRef<HTMLButtonElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const scene = dialog.current;
    if (!scene) return;
    // It came so late that the page is already showing. Don't take it away again.
    if (getComputedStyle(document.body).visibility === 'visible') {
      delete document.documentElement.dataset.opening;
      return;
    }
    scene.showModal();
    // Only now, so a visit that was too slow for it gets it next time.
    try {
      localStorage.setItem('opening-seen', '1');
    } catch {
      // Storage is full or blocked: it may play again next time.
    }
    headlight.current?.focus();
    scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      // The visitor went to another page while it played.
      queueMicrotask(() => { if (!scene.isConnected) delete document.documentElement.dataset.opening; });
    };
  }, []);

  function leave() {
    const { dataset } = document.documentElement;
    if (dataset.opening === 'leave') return;
    if (sound) hoot();
    if (stage.current && headlight.current) {
      const box = stage.current.getBoundingClientRect();
      const lamp = headlight.current.getBoundingClientRect();
      stage.current.style.transformOrigin =
        `${lamp.left + lamp.width / 2 - box.left}px ${lamp.top + lamp.height / 2 - box.top}px`;
    }
    // The change itself is in scene.css.ts.
    dataset.opening = 'leave';
    dataset.theme = 'day';
    setTimeout(() => dialog.current?.close(), moves() ? 480 : 0);
  }

  function closed() {
    const { dataset } = document.documentElement;
    delete dataset.opening;
    // Always the morning, also when the browser closed it by itself. Not saved: a reload follows Nairobi again.
    dataset.theme = 'day';
    document.querySelector<HTMLElement>('[data-street] h1')?.focus();
  }

  return (
    <dialog
      ref={dialog}
      className={css.dialog}
      aria-labelledby="opening"
      onClose={closed}
      onCancel={(event) => { event.preventDefault(); leave(); }}
    >
      <div ref={stage} className={css.stage}>
        <div className={css.back} />
        <span className={css.mall} aria-hidden="true">Garden City</span>
        {css.cars.map((car) => <i key={car} className={car} />)}
        <div className={css.drive}>
          <Matatu className={css.matatu} wheel={css.wheel} />
          <div className={css.beam} />
          <div className={css.halo} />
        </div>
        <div className={css.front} />
        <div className={css.dayBack} />
        <div className={css.dayFront} />
        <div className={css.drive}>
          <Matatu className={css.dayMatatu} />
          <button ref={headlight} type="button" className={css.headlight} onClick={leave}>
            <span className={hidden}>{opening.headlight}</span>
            <span className={css.hint} aria-hidden="true">
              {matchMedia('(pointer: coarse)').matches ? opening.hintTouch : opening.hint}
            </span>
          </button>
        </div>
      </div>
      <div className={css.top}>
        <p id="opening" className={words}>
          {opening.text[0]}{' '}
          <span className={css.second}>{opening.text[1]}</span>
        </p>
        <div className={css.buttons}>
          {/* The animations start when it is pressed. The button goes, so the focus moves on. */}
          <MotionButton className={css.motionButton} onChosen={() => headlight.current?.focus()} />
          <button
            type="button"
            role="switch"
            aria-checked={sound}
            className={css.button}
            onClick={() => {
              if (!sound) hoot();
              setSound(!sound);
            }}
          >
            {sound ? opening.soundOn : opening.soundOff}
          </button>
          <button type="button" className={css.button} onClick={leave}>{opening.skip}</button>
        </div>
      </div>
    </dialog>
  );
}
