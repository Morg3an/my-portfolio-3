import { createVar, style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { sign as lettering } from '@/ui/shared.css';
import { still } from '@/ui/motion';
import { colour } from '@/ui/tokens.css';
import { px, soil } from '@/ui/scale';

const angle = createVar();
const shade = createVar();
const seam = createVar();
const time = createVar();

const cracked = {
  vars: { [angle]: '24deg', [shade]: '0.13' },
  // Nothing swings. The light shows between the closed leaves instead.
  '@media': { [still]: { vars: { [angle]: '0deg', [shade]: '0', [seam]: '1' } } },
};

export const gate = style({
  vars: { [angle]: '0deg', [shade]: '0', [seam]: '0', [time]: '200ms' },
  position: 'relative',
  display: 'grid',
  gridTemplateRows: `1fr ${px(384)} ${soil}`,
  width: px(300),
  height: '100%',
  color: WHITE,
  textAlign: 'center',
  textDecoration: 'none',
  ':hover': cracked,
  ':focus-visible': cracked,
  // At night: a lamp above the sign, and its light over the sign and leaves.
  '::before': {
    content: '',
    position: 'absolute',
    zIndex: 1,
    top: px(-95),
    left: px(-90),
    width: px(480),
    height: px(330),
    background: [
      `radial-gradient(circle at 50% ${px(77)}, #FFE7AE ${px(12)}, transparent ${px(13)})`,
      'radial-gradient(closest-side, rgb(255 205 110 / 0.55), transparent)',
    ].join(', '),
    pointerEvents: 'none',
  },
  selectors: {
    '&[data-open]': { vars: { [angle]: '110deg', [shade]: '0.3', [time]: '450ms' } },
    ':root:not([data-theme="night"]) &::before': { display: 'none' },
  },
});

const sign = style([
  lettering,
  {
    position: 'relative',
    zIndex: 2,
    display: 'grid',
    placeContent: 'center',
    minHeight: px(54),
    margin: `0 ${px(-16)}`,
    fontSize: `max(1rem, ${px(23)})`,
  },
]);
export const signs = styleVariants(GATES, ({ steel }) => [sign, { background: steel }]);

/** The white posts, and the light behind the leaves. */
export const frame = style({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  background: colour.light,
  boxShadow: `${px(-16)} 0 ${colour.post}, ${px(16)} 0 ${colour.post}`,
  perspective: px(1100),
  '::after': {
    content: '',
    position: 'absolute',
    inset: `0 calc(50% - ${px(7)})`,
    background: colour.light,
    opacity: seam,
  },
});

const leaf = style({
  position: 'relative',
  height: px(384),
  transition: `transform ${time} ease-out`,
  '::after': {
    content: '',
    position: 'absolute',
    inset: 0,
    background: '#000',
    opacity: shade,
    transition: `opacity ${time} ease-out`,
  },
  selectors: { ':root[data-theme="night"] &': { filter: 'brightness(0.55)' } },
});
export const leftLeaf = style([leaf, { transformOrigin: 'left', transform: `rotateY(${angle})` }]);
export const rightLeaf = style([leaf, { transformOrigin: 'right', transform: `rotateY(calc(${angle} * -1))` }]);

export const drawing = style({ display: 'block', width: '100%', height: '100%' });

export const status = style({ paddingTop: px(16), fontSize: `max(1rem, ${px(23)})`, lineHeight: 1.3 });
