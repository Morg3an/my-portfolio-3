import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { px } from '@/ui/scale';
import { sign } from '@/ui/shared.css';
import { space } from '@/ui/tokens.css';
import { CREAM, NIGHT, motionRoom, narrow, wordsRow } from './words.css';

// Always the same early morning, so these colours don't follow the theme.
const INK = '#14242B';

// It only comes with JavaScript, so the attribute is always there.
const moving = ':root[data-motion="on"] &';
/** While it plays. Every style outside these two is the still picture that shows when motion is off. */
const play = (animation: string) => ({ selectors: { [moving]: { animation } } });
const leaving = ':root[data-opening="leave"][data-motion="on"] &';
const leave = (styles: { opacity?: number; transform?: string; transition: string }) => ({
  selectors: { [leaving]: styles },
});

const appear = keyframes({ from: { opacity: 0, visibility: 'hidden' } });

export const dialog = style([
  {
    position: 'fixed',
    inset: 0,
    width: '100%',
    height: '100%',
    maxWidth: 'none',
    maxHeight: 'none',
    margin: 0,
    padding: 0,
    border: 0,
    overflow: 'hidden',
    visibility: 'visible',
    containerType: 'size',
    background: NIGHT,
    color: CREAM,
    '::backdrop': { background: 'none' },
  },
  leave({ opacity: 0, transition: 'opacity 240ms linear 240ms' }),
]);
globalStyle(`${dialog} :focus-visible`, { outlineColor: CREAM });

// 1920 by 984 units. It covers the window and stands on its lower edge. A narrow window looks at the matatu.
export const stage = style([
  {
    vars: {
      '--u': 'max(100cqw / 1920, 100cqh / 984)',
      '--left': `clamp(0px, ${px(845)} - 50cqw, ${px(1920)} - 100cqw)`,
    },
    position: 'absolute',
    bottom: 0,
    left: 'calc(-1 * var(--left))',
    width: px(1920),
    height: px(984),
  },
  leave({ transform: 'scale(5.2)', transition: 'transform 420ms cubic-bezier(0.11, 0, 0.5, 0)' }),
]);

const layer = style({ position: 'absolute', inset: 0, backgroundSize: '100% 100%', pointerEvents: 'none' });
export const back = style([layer, { backgroundImage: 'url(/nairobi-night-back.svg)' }]);
export const front = style([layer, { backgroundImage: 'url(/nairobi-night-front.svg)' }]);

const day = style([{ opacity: 0 }, leave({ opacity: 1, transition: 'opacity 250ms linear' })]);
export const dayBack = style([layer, day, { backgroundImage: 'url(/nairobi-day-back.svg)' }]);
export const dayFront = style([layer, day, { backgroundImage: 'url(/nairobi-day-front.svg)' }]);

export const mall = style([
  sign,
  { position: 'absolute', left: px(1430), top: px(784), transform: 'translateX(-50%)', fontSize: px(15), color: '#FFE9B8' },
]);

// Small cars cross the expressway in both directions, each at its own speed.
const cross = keyframes({ from: { translate: px(-90) }, to: { translate: px(2010) } });
const car = style({
  position: 'absolute',
  left: 0,
  width: px(44),
  height: px(16),
  borderRadius: `${px(7)} ${px(9)} ${px(2)} ${px(2)}`,
  background: '#0D1538',
  '::before': { content: '', position: 'absolute', right: px(-3), top: px(7), width: px(9), height: px(6), background: '#FFE9A8' },
  '::after': { content: '', position: 'absolute', left: px(-2), top: px(7), width: px(6), height: px(6), background: '#E2394E' },
});
export const cars = Array.from({ length: 9 }, (_, i) => {
  const back = i % 2 === 1;
  const at = (i * 263) % 2100;
  const seconds = 2100 / (150 + i * 17);
  const done = back ? 1 - at / 2100 : at / 2100;
  return style([
    car,
    { top: px(back ? 684 : 688), translate: px(at - 90), scale: back ? '-1 1' : undefined },
    play(`${cross} ${seconds.toFixed(2)}s linear ${(-done * seconds).toFixed(2)}s infinite ${back ? 'reverse' : 'normal'}`),
  ]);
});

const ARRIVE = '3.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0.5s backwards';
const driveIn = keyframes({ from: { transform: `translateX(calc(var(--left) - ${px(620)}))` } });
// Two of these, one behind the grass and one with the button in front of it.
export const drive = style([
  { position: 'absolute', left: 0, top: px(752), transform: `translateX(${px(622)})`, pointerEvents: 'none' },
  play(`${driveIn} ${ARRIVE}`),
]);
const shake = keyframes({ from: { transform: `translateY(${px(-1.3)})` }, to: { transform: `translateY(${px(1.3)})` } });
export const matatu = style([
  { display: 'block', width: px(400) },
  play(`${shake} 150ms ease-in-out 500ms 23 alternate`), // Until it stops.
]);
export const dayMatatu = style([matatu, day]);
export const wheel = style(play(`${keyframes({ from: { transform: 'rotate(-2600deg)' } })} ${ARRIVE}`));

// Two soft pulses, then a rest: never more than two in a second.
const blink = keyframes({
  '0%, 17%, 27%, 44%, 100%': { opacity: 0.35 },
  '2%, 15%, 29%, 42%': { opacity: 1 },
});
const glow = style([
  { position: 'absolute' },
  { selectors: { [moving]: { opacity: 0.35, animation: `${blink} 1.3s linear 5.6s infinite` } } },
]);
export const halo = style([glow, {
  left: px(228),
  top: px(-32),
  width: px(300),
  height: px(300),
  background: 'radial-gradient(closest-side, #FFF7DA 0 12%, rgb(255 214 110 / 0.75) 20%, rgb(255 205 90 / 0) 100%)',
}]);
export const beam = style([glow, {
  left: px(382),
  top: px(44),
  width: px(560),
  height: px(150),
  background: 'linear-gradient(90deg, rgb(255 226 150 / 0.6), rgb(255 226 150 / 0))',
  clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 58%)',
}]);

const LAMP = `max(48px, ${px(60)})`;
export const headlight = style({
  position: 'absolute',
  left: `calc(${px(378)} - ${LAMP} / 2)`,
  top: `calc(${px(118)} - ${LAMP} / 2)`,
  width: LAMP,
  height: LAMP,
  padding: 0,
  background: 'none',
  border: 0,
  borderRadius: '50%',
  cursor: 'pointer',
  pointerEvents: 'auto',
});
export const hint = style([
  {
    position: 'absolute',
    top: '100%',
    right: 0,
    padding: '0.3em 0.65em',
    background: CREAM,
    color: INK,
    fontSize: `max(1.125rem, ${px(28)})`,
    fontWeight: 700,
    lineHeight: 1.4,
    whiteSpace: 'nowrap',
    '@media': { '(min-aspect-ratio: 1/1)': { top: 'auto', bottom: '75%', right: 'auto', left: '105%' } },
  },
  play(`${appear} 300ms 5.6s backwards`),
]);

export const top = style([wordsRow, leave({ opacity: 0, transition: 'opacity 170ms linear' })]);
export const second = style(play(`${appear} 500ms 2.5s backwards`));
export const buttons = style({
  position: 'relative',
  display: 'flex',
  gap: space.xs,
  marginLeft: 'auto',
  '@media': { [narrow]: { selectors: { ':root[data-motion="off"] &': { marginBottom: motionRoom } } } },
});
export const button = style({
  minHeight: 48,
  padding: `0 ${space.s}`,
  background: 'transparent',
  color: CREAM,
  border: `3px solid ${CREAM}`,
  borderRadius: 4,
  cursor: 'pointer',
  selectors: { '&[aria-checked="true"]': { background: CREAM, color: INK } },
});
/** Gone once motion is on. It hangs below the others, so they and the words stay where they are. */
export const motionButton = style([button, {
  position: 'absolute',
  top: `calc(100% + ${space.xs})`,
  right: 0,
  whiteSpace: 'nowrap',
  selectors: { [moving]: { display: 'none' } },
}]);
