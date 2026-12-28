import { keyframes, style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { button, sign } from '@/ui/shared.css';
import { colour, space } from '@/ui/tokens.css';

const { steel, ironwork } = GATES['censorship-monitor'];
const roomy = '(min-width: 40rem)';
const noScript = '(scripting: none)';

// Always two rows high, so the button stays under the pointer when the second bar comes.
export const chart = style({
  display: 'grid',
  gridTemplateRows: 'repeat(2, 4.25rem)',
  gap: space.xs,
  margin: `${space.s} 0`,
  '@container': { [roomy]: { gridTemplateRows: 'repeat(2, 2.75rem)' } },
});

export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  '@container': { [roomy]: { gridTemplateColumns: '7rem minmax(0, 1fr)', alignItems: 'center', columnGap: space.s, textAlign: 'right' } },
  selectors: { '&[hidden]': { display: 'none', '@media': { [noScript]: { display: 'grid' } } } },
});

export const track = style({ display: 'flex', alignItems: 'center', gap: space.xs });

const grow = keyframes({ from: { transform: 'scaleX(0)' } });
const barBase = style({
  height: '2.25rem',
  transformOrigin: 'left',
  // Colours are left out of a page in forced colours, and an outline is not.
  outline: '1px solid transparent',
  '@media': { '(prefers-reduced-motion: no-preference)': { animation: `${grow} .5s ease-out` } },
});
export const bar = styleVariants({
  kenya: [barBase, { background: `light-dark(${steel}, ${ironwork})` }],
  world: [barBase, { background: colour.text }],
});

export const value = style([sign, { fontSize: '1.5rem', whiteSpace: 'nowrap' }]);

export const compare = style([button, {
  background: steel,
  borderColor: steel,
  color: WHITE,
  '@media': { [noScript]: { display: 'none' } },
}]);
