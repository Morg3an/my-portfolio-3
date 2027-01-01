import { keyframes, style } from '@vanilla-extract/css';
import { font, space } from '@/ui/tokens.css';

// Apart from scene.css.ts, because the page needs these before the scene has loaded.
export const NIGHT = '#2A3978';
export const CREAM = '#FFF3D6';

export const narrow = 'screen and (max-width: 40rem)';
/** For the motion button, between the other buttons and the words. */
export const motionRoom = `calc(48px + ${space.xs})`;

export const wordsRow = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: space.s,
  padding: 'clamp(1rem, 2.7vw, 3.25rem) clamp(1rem, 5.7vw, 6.875rem)',
  '@media': {
    [narrow]: { flexDirection: 'column-reverse' },
    // On a narrow screen the towers reach up behind the words.
    '(max-aspect-ratio: 1/1)': { background: `linear-gradient(${NIGHT} 80%, transparent)` },
  },
});
export const words = style({
  maxWidth: '25em',
  fontFamily: font.display,
  fontWeight: 800,
  fontSize: 'clamp(1.5rem, 2.8vw, 3.4rem)',
  letterSpacing: '-0.01em',
  lineHeight: 1.12,
});

const gone = keyframes({ to: { visibility: 'hidden' } });
/** The first sentence, already in the page, in the place where the scene puts it. It gives up when the street shows itself. */
export const waiting = style([
  wordsRow,
  {
    display: 'none',
    color: CREAM,
    selectors: {
      ':root[data-opening="play"] &': {
        display: 'flex',
        position: 'fixed',
        inset: '0 0 auto',
        visibility: 'visible',
        animation: `${gone} 0s 4s forwards`,
      },
    },
    // The height of the buttons.
    '@media': { [narrow]: { '::after': { content: '', height: 48 }, selectors: { ':root[data-motion="off"] &::after': { marginBottom: motionRoom } } } },
  },
]);
