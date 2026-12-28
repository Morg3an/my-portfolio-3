import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { gutter, lead, prose } from '@/ui/shared.css';
import { colour, size, space } from '@/ui/tokens.css';
import { px, soil } from '@/ui/scale';

/** From here on, all five gates fit side by side and the street scales with the window. */
const whole = 'screen and (min-width: 80rem)';
/** Room for more than one gate. The row starts under the headline instead of in the middle. */
const several = 'screen and (min-width: 40rem)';
const start = `calc(${gutter} + ${px(16)})`;

export const street = style({
  containerType: 'inline-size',
  // While the view moves through a gate, the street covers the menu.
  selectors: { '&:has([data-open])': { position: 'relative', zIndex: 2 } },
});
globalStyle(`main:has(${street})`, { overflowX: 'clip' });

// Hidden from the first paint until the opening lies over it. If the opening never comes, the page shows itself.
const show = keyframes({ to: { visibility: 'visible' } });
globalStyle(':root[data-opening="play"]', { background: '#2A3978' });
// Only while the opening is really there, or a page whose scripts never come could not be scrolled.
globalStyle(':root[data-opening="play"]:has(dialog[open])', { overflow: 'hidden' });
globalStyle(`:root[data-opening="play"] body:has(${street})`, { visibility: 'hidden', animation: `${show} 0s 4s forwards` });

// Leaving the opening: it fades out while the street settles from 90%.
const settle = keyframes({ from: { transform: 'scale(0.9)' } });
globalStyle(`:root[data-opening="leave"] ${street}`, {
  '@media': { '(prefers-reduced-motion: no-preference)': { animation: `${settle} 240ms ease-out 240ms backwards` } },
});

// The sky reaches up behind the menu.
globalStyle(`body:has(${street})`, { background: colour.sky });
globalStyle(`${street} ~ *`, { background: colour.page });

const scene = style({
  vars: { '--u': 'min(77cqw / 300, 1px)', '--soil': `max(4.5rem, ${px(92)})` },
  '@media': { [whole]: { vars: { '--u': 'calc(100cqw / 1920)' } } },
});

export const sky = style([
  scene,
  {
    position: 'relative',
    display: 'grid',
    alignContent: 'start',
    gap: space.s,
    padding: `${space.m} ${gutter} ${space.l}`,
    color: colour.skyText,
    '@media': { [whole]: { minHeight: `calc(${px(400)} - 3.75rem)`, padding: `${px(44)} ${px(110)} ${space.s}` } },
  },
]);

// Its towers may stand up behind the menu, but never make the page wider.
export const horizon = style({ position: 'absolute', inset: '-10rem 0 0', overflow: 'hidden', zIndex: -1 });

const skylineWidth = 'max(85.5rem, 178cqw)';
export const skyline = style({
  position: 'absolute',
  bottom: 0,
  left: 0,
  width: skylineWidth,
  // KICC stands 41% into the drawing. This puts it at `left`.
  transform: 'translateX(-41%)',
  aspectRatio: '3600 / 662',
  background: 'url(/skyline-day.svg) bottom / 100% no-repeat',
  selectors: { ':root[data-theme="night"] &': { backgroundImage: 'url(/skyline-night.svg)' } },
  '@media': { // As tall as the sky and the menu together, so KICC always rises above the headline.
    [whole]: { left: '44cqw', width: 'auto', height: 'calc(100% - 10rem + 3.75rem)' },
  },
});

export const vine = style({
  display: 'none',
  '@media': {
    [whole]: {
      display: 'block',
      position: 'absolute',
      right: 0,
      bottom: px(30),
      width: px(490),
      aspectRatio: '490 / 330',
      background: 'url(/vine.svg) 0 0 / 100% no-repeat',
    },
  },
  selectors: { ':root[data-theme="night"] &': { filter: 'brightness(0.5)' } },
});

export const headline = style({
  fontSize: size.headline,
  maxWidth: '15.6em',
  lineHeight: 1.04,
  // It only takes focus after the opening, to tell a screen reader where it is.
  ':focus': { outline: 'none' },
});
export const intro = style([lead, { selectors: { '&&': { maxWidth: '50ch' } } }]);
export const lookingFor = style([prose, { fontWeight: 700 }]);

/** The compound wall with its coping, standing on red soil. */
export const wall = style([
  scene,
  {
    position: 'relative',
    background: [
      `linear-gradient(${colour.coping} 0 ${px(22)}, ${colour.copingShade} 0 ${px(27)}, transparent 0)`,
      `linear-gradient(to top, ${colour.ground} calc(${soil} - 8px), ${colour.groundEdge} 0 ${soil}, transparent 0)`,
      colour.wall,
    ].join(', '),
  },
]);

export const row = style({
  display: 'flex',
  gap: px(50),
  margin: 0,
  padding: `${px(54)} calc(50cqw - ${px(150)}) 0`,
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  listStyle: 'none',
  '@media': {
    [several]: { padding: `${px(54)} ${start} 0`, scrollPadding: `0 ${start}` },
    [whole]: { padding: `${px(54)} ${px(110)} 0`, overflowX: 'visible' },
  },
});
globalStyle(`${row} > *`, {
  flex: 'none',
  scrollSnapAlign: 'center',
  '@media': { [several]: { scrollSnapAlign: 'start' } },
});
/** The small 17B stands on the soil, after the last gate or in the corner. */
export const end = style({
  alignSelf: 'end',
  marginBottom: px(8),
  '@media': { [whole]: { position: 'absolute', right: px(12), bottom: px(11), margin: 0 } },
});
