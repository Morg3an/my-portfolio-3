import { createVar, keyframes, style, styleVariants } from '@vanilla-extract/css';
import { torUsers } from '@/content/figures';
import { GATES, WHITE } from '@/ui/palette';
import { button, sign } from '@/ui/shared.css';
import { colour, space } from '@/ui/tokens.css';

const { steel, ironwork } = GATES['censorship-monitor'];
const roomy = '(min-width: 40rem)';
const noScript = '(scripting: none)';

// Always two rows high, so the button stays under the pointer when the second bar comes.
export const chart = style({
  display: 'grid',
  gridTemplateRows: 'repeat(2, 4.75rem)',
  gap: space.xs,
  margin: `${space.s} 0`,
  '@container': { [roomy]: { gridTemplateRows: 'repeat(2, clamp(2.75rem, 5.8cqw, 5.25rem))' } },
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  fontSize: 'clamp(1.125rem, 1.7cqw, 1.5rem)',
  '@container': { [roomy]: { gridTemplateColumns: '6.5em minmax(0, 1fr)', alignItems: 'center', columnGap: space.s, textAlign: 'right' } },
  selectors: { '&[hidden]': { display: 'none', '@media': { [noScript]: { display: 'grid' } } } },
});

/** The bar's length. The longest one fills the room that the words leave. */
const length = createVar();
const times = createVar();
/** Counts up to `times` while the bar grows. */
const counted = createVar({ syntax: '<integer>', inherits: false, initialValue: '0' });

const trackBase = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.35em',
  fontSize: 'clamp(1.5rem, 3cqw, 2.75rem)',
  containerType: 'inline-size',
});
// Every bar starts at zero.
const trackOf = (place: { times: number }) => [trackBase, {
  vars: { [length]: `calc((100cqw - 5.7em) * ${place.times / torUsers.world.times})`, [times]: String(place.times) },
}];
export const track = styleVariants({ kenya: trackOf(torUsers.kenya), world: trackOf(torUsers.world) });

const TOGETHER = '1.2s cubic-bezier(0.65, 0, 0.35, 1)';
const moving = '(prefers-reduced-motion: no-preference)';

const grow = keyframes({ from: { transform: 'scaleX(0)' } });
const barBase = style({
  width: length,
  height: '1.8em',
  transformOrigin: 'left',
  // Colours are left out of a page in forced colours, and an outline is not.
  outline: '1px solid transparent',
  '@media': { [moving]: { animation: `${grow} ${TOGETHER}` } },
});
export const bar = styleVariants({
  kenya: [barBase, { background: `light-dark(${steel}, ${ironwork})` }],
  world: [barBase, { background: colour.text }],
});

const follow = keyframes({ from: { transform: `translateX(calc(-1 * ${length}))` } });
export const value = style([sign, { whiteSpace: 'nowrap', '@media': { [moving]: { animation: `${follow} ${TOGETHER}` } } }]);

// The real number stays in the page for screen readers. While it counts, a picture of the count lies over it.
const cover = keyframes({ 'from, to': { color: 'transparent' } });
const countUp = keyframes({ from: { vars: { [counted]: '0' }, opacity: 1 }, to: { vars: { [counted]: times }, opacity: 1 } });
export const count = style({
  position: 'relative',
  '::after': {
    // The empty text keeps the count away from screen readers. Older browsers take the first line.
    content: ['counter(times)', 'counter(times) / ""'],
    counterReset: `times ${counted}`,
    position: 'absolute',
    right: 0,
    color: colour.text,
    opacity: 0,
  },
  '@media': { [moving]: { animation: `${cover} ${TOGETHER}`, '::after': { animation: `${countUp} ${TOGETHER}` } } },
});

export const compare = style([button, {
  selectors: { '&&': { background: steel, borderColor: steel, color: WHITE } },
  '@media': { [noScript]: { display: 'none' } },
}]);
