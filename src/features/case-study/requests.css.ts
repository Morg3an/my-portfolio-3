import { createVar, keyframes, style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { colour, space } from '@/ui/tokens.css';

const moving = '(prefers-reduced-motion: no-preference)';
/** Room for five columns: the senders, a lane, the gate, a lane, the player. Below this they stand in rows. */
const across = '(min-width: 46rem)';

/** Where a request starts, seen from where it ends. */
const from = createVar();

export const lanes = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: space.s,
  textAlign: 'center',
  '@container': {
    [across]: { gridTemplateColumns: '9rem 1fr 7.5rem 1fr 9rem', gridTemplateRows: '5.5rem 5.5rem', alignItems: 'center' },
  },
});

export const box = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '3.5rem',
  padding: space.xs,
  background: colour.page,
  border: `4px solid ${colour.text}`,
  fontSize: '1rem',
  fontWeight: 700,
  lineHeight: 1.25,
  '@container': { [across]: { gridColumn: 1 } },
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
  '@container': { [across]: { gridColumn: 3, gridRow: '1 / -1', height: '9.6rem' } },
});

const open = keyframes({ '25%, 75%': { transform: 'scaleX(.15)' } });
const leafBase = style({ width: '100%', height: '100%', '@media': { [moving]: { animation: `${open} 2.4s .6s` } } });
export const leaf = styleVariants({ left: 'left', right: 'right' }, (transformOrigin) => [leafBase, { transformOrigin }]);

const lane = style({ zIndex: 1, display: 'grid', justifyItems: 'center', alignContent: 'start', gap: '0.25rem' });

export const withKey = style([lane, {
  gridRow: 4,
  gridColumn: 1,
  // Over the gate, two gaps and its own height.
  vars: { [from]: '0 -9rem' },
  '@container': {
    // Over a lane, the gate and two gaps: half the figure, less the fixed columns.
    [across]: { gridColumn: 4, gridRow: 1, justifyItems: 'start', vars: { [from]: 'calc(5.25rem - 50cqw) 0' } },
  },
}]);

export const noKey = style([lane, {
  gridRow: 2,
  gridColumn: 2,
  vars: { [from]: '0 -1rem' },
  '@container': { [across]: { gridColumn: 2, gridRow: 2, justifyItems: 'end', vars: { [from]: '-4rem 0' } } },
}]);

const arrive = keyframes({ '0%': { translate: from, opacity: 0 }, '15%': { opacity: 1 } });
const appear = keyframes({ from: { opacity: 0 } });

const chipBase = style({ padding: '0.25rem 0.6rem', color: WHITE, fontSize: '1rem', fontWeight: 700, whiteSpace: 'nowrap' });
export const chip = styleVariants({
  withKey: [chipBase, { background: GATES['soloist-hub'].steel, '@media': { [moving]: { animation: `${arrive} 2.4s .6s backwards` } } }],
  noKey: [chipBase, { background: GATES['censorship-monitor'].steel, '@media': { [moving]: { animation: `${arrive} 1s 3.2s backwards` } } }],
});

export const turnedAway = style({
  color: `light-dark(${GATES['censorship-monitor'].steel}, ${GATES['censorship-monitor'].ironwork})`,
  fontSize: '1rem',
  '@media': { [moving]: { animation: `${appear} .3s 4.2s backwards` } },
});
