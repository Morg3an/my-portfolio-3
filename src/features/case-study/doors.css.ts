import { createVar, keyframes, style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { colour, space } from '@/ui/tokens.css';

const moving = '(prefers-reduced-motion: no-preference)';
/** Room for the doors side by side. Below this they stand in rows. */
const across = '(min-width: 40rem)';

/** Where the visitor stands at each door, seen from its place above them. */
const first = createVar();
const second = createVar();
const third = createVar();

const gap = space.s;
const chipTall = '2.25rem';
const rowTall = '7.5rem';
const inOut = 'cubic-bezier(0.65, 0, 0.35, 1)';
/** Waits before it starts, so the visitor has found it. */
const START = 0.6;

export const street = style({
  display: 'grid',
  gridTemplateRows: chipTall,
  gridAutoRows: `minmax(${rowTall}, auto)`,
  gap,
  fontSize: 'clamp(1rem, 1.7cqw, 1.5rem)',
  lineHeight: 1.25,
  // Rows: down to the middle of each door.
  vars: {
    [first]: `0 calc(${gap} + (${chipTall} + ${rowTall}) / 2)`,
    [second]: `0 calc(2 * ${gap} + ${chipTall} / 2 + 1.5 * ${rowTall})`,
    [third]: `0 calc(3 * ${gap} + ${chipTall} / 2 + 2.5 * ${rowTall})`,
  },
  '@container': {
    // It waits above the middle door, so the others are one column away.
    [across]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
      gridAutoRows: 'auto',
      textAlign: 'center',
      vars: {
        [first]: `calc((100cqw + ${gap}) / -3) 0`,
        [second]: '0 0',
        [third]: `calc((100cqw + ${gap}) / 3) 0`,
      },
    },
  },
});

// Two knocks at the first door, two at the second, and none at the third.
const round = keyframes({
  '10%, 24%': { translate: first },
  '36%, 50%': { translate: second },
  '64%, 74%': { translate: third },
});
const knock = keyframes({
  '11%, 15%, 19%, 37%, 41%, 45%': { transform: 'none' },
  '13%, 17%, 39%, 43%': { transform: 'translateY(0.6rem)' },
});

export const chip = style({
  zIndex: 1,
  justifySelf: 'start',
  alignSelf: 'center',
  padding: '0.25rem 0.6rem',
  background: GATES.localdoor.steel,
  color: WHITE,
  fontWeight: 700,
  '@container': { [across]: { gridColumn: '1 / -1', justifySelf: 'center' } },
  '@media': { [moving]: { animation: `${round} 5s ${inOut} ${START}s, ${knock} 5s ${START}s` } },
});

export const door = style({
  display: 'grid',
  gridTemplateColumns: '6.5rem minmax(0, 1fr)',
  gap,
  alignItems: 'center',
  '@container': { [across]: { gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', justifyItems: 'center', gap: space.xs } },
});

export const frame = style({
  height: rowTall,
  aspectRatio: '3 / 5',
  justifySelf: 'center',
  background: colour.light,
  border: `4px solid ${colour.text}`,
  perspective: '30rem',
  '@container': { [across]: { height: 'clamp(9rem, 20cqw, 15rem)' } },
});

const leafBase = style({ display: 'block', width: '100%', height: '100%' });
const swing = keyframes({ from: { transform: 'none' } });
export const leaf = styleVariants({
  open: [leafBase, {
    transform: 'rotateY(62deg)',
    transformOrigin: 'left',
    '@media': { [moving]: { animation: `${swing} .6s ${inOut} ${START + 1.2}s backwards` } },
  }],
  shut: [leafBase],
  passed: [leafBase],
});

const appear = keyframes({ from: { opacity: 0 } });
// Each verdict comes when the visitor turns away from the door.
export const verdict = styleVariants({ open: 1.5, shut: 2.5, passed: 3.7 }, (after) => ({
  '@media': { [moving]: { animation: `${appear} .3s ${START + after}s backwards` } },
}));
