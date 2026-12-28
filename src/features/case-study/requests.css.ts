import { createVar, keyframes, style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { colour, space } from '@/ui/tokens.css';

const moving = '(prefers-reduced-motion: no-preference)';
/** Room for five columns: the senders, a lane, the gate, a lane, the player. Below this they stand in rows. */
const across = '(min-width: 46rem)';

/** Where a request starts and where it meets the gate, seen from where it ends. */
const from = createVar();
const atGate = createVar();

/** The width of a sender, the height of a lane, the room between them, and the gate, as wide as its drawing. */
const side = 'clamp(9rem, 17cqw, 15rem)';
const tall = 'clamp(5rem, 11cqw, 10rem)';
const gap = space.s;
const middle = `calc((2 * ${tall} + ${gap}) * 300 / 384)`;
const inOut = 'cubic-bezier(0.65, 0, 0.35, 1)';

export const lanes = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap,
  fontSize: 'clamp(1rem, 1.7cqw, 1.5rem)',
  textAlign: 'center',
  '@container': {
    [across]: { gridTemplateColumns: `${side} 1fr ${middle} 1fr ${side}`, gridTemplateRows: `repeat(2, ${tall})`, alignItems: 'center' },
  },
});

export const box = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '3.5rem',
  padding: space.xs,
  background: colour.page,
  border: `4px solid ${colour.text}`,
  fontWeight: 700,
  lineHeight: 1.25,
  '@container': { [across]: { gridColumn: 1, minHeight: '65%' } },
});

export const player = style([box, {
  gridColumn: '1 / -1',
  gridRow: 5,
  '@container': { [across]: { gridColumn: 5, gridRow: '1 / -1' } },
}]);

export const gate = style({
  gridColumn: '1 / -1',
  gridRow: 3,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  height: '5rem',
  background: colour.light,
  perspective: '60rem',
  '@container': { [across]: { gridColumn: 3, gridRow: '1 / -1', height: '100%' } },
});

// The gate opens when the first request reaches it, and is shut before the second one does.
export const leaf = styleVariants({ left: 100, right: -100 }, (angle, transformOrigin) => {
  const open = keyframes({ '26%, 74%': { transform: `rotateY(${angle}deg)` } });
  return { width: '100%', height: '100%', transformOrigin, '@media': { [moving]: { animation: `${open} 2.3s ${inOut} 1.8s` } } };
});

/** How far the gate sends the second request back. */
const bounce = 'min(4.5rem, 5cqw)';

const lane = style({ zIndex: 1, display: 'grid', justifyItems: 'center', alignContent: 'start', gap: '0.25rem' });

export const withKey = style([lane, {
  gridRow: 4,
  gridColumn: 1,
  // Over the gate, two gaps and its own height.
  vars: { [from]: '0 -9rem', [atGate]: '0 -8rem' },
  '@container': {
    // From the first sender to the player, less its own width. It waits with its front at the closed gate.
    [across]: {
      gridColumn: 4,
      gridRow: 1,
      justifyItems: 'end',
      vars: {
        [from]: `calc(100% - 100cqw + 2 * (${side} + ${gap})) 0`,
        [atGate]: `calc(${side} + ${gap} - 50cqw - ${middle} / 2) 0`,
      },
    },
  },
}]);

export const noKey = style([lane, {
  gridRow: 2,
  gridColumn: 2,
  vars: { [from]: '0 -1rem', [atGate]: '0 0.75rem' },
  '@container': {
    [across]: {
      gridColumn: 2,
      gridRow: 2,
      justifyItems: 'end',
      paddingRight: bounce,
      vars: { [from]: `calc(-1 * ${bounce}) 0`, [atGate]: `${bounce} 0` },
    },
  },
}]);

const through = keyframes({
  '0%': { translate: from, opacity: 0 },
  '8%': { translate: from, opacity: 1 },
  '45%, 60%': { translate: atGate },
});
const refused = keyframes({
  '0%': { translate: from, opacity: 0 },
  '15%': { translate: from, opacity: 1 },
  '55%': { translate: atGate },
});
const appear = keyframes({ from: { opacity: 0 } });

const chipBase = style({ padding: '0.25rem 0.6rem', color: WHITE, fontWeight: 700, whiteSpace: 'nowrap' });
export const chip = styleVariants({
  withKey: [chipBase, { background: GATES['soloist-hub'].steel, '@media': { [moving]: { animation: `${through} 3s ${inOut} .6s backwards` } } }],
  noKey: [chipBase, { background: GATES['censorship-monitor'].steel, '@media': { [moving]: { animation: `${refused} 1.7s ${inOut} 3.7s backwards` } } }],
});

export const turnedAway = style({
  color: `light-dark(${GATES['censorship-monitor'].steel}, ${GATES['censorship-monitor'].ironwork})`,
  '@media': { [moving]: { animation: `${appear} .3s 4.7s backwards` } },
});
