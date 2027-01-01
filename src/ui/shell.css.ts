import { style } from '@vanilla-extract/css';
import { gutter, sign } from './shared.css';
import { colour, size, space } from './tokens.css';

const notOnPaper = { '@media': { print: { display: 'none' } } };

export const skip = style({
  position: 'absolute',
  left: space.s,
  top: space.s,
  zIndex: 2,
  padding: space.s,
  background: colour.button,
  color: colour.buttonText,
  selectors: { '&:not(:focus)': { transform: 'translateY(-200%)' } },
  ...notOnPaper,
});

const bar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: space.m,
  padding: `${space.xs} ${gutter}`,
  ...notOnPaper,
});

// On the home page the street lies behind it.
export const header = style([bar, { position: 'relative', zIndex: 1, justifyContent: 'space-between', color: colour.skyText }]);
export const footer = style([bar, { background: colour.page, borderTop: `2px solid ${colour.line}` }]);

export const main = style({ flex: 1, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', ':focus': { outline: 'none' } });

export const link = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  textDecoration: 'none',
  ':hover': { textDecoration: 'underline' },
  selectors: { '&[aria-current]': { textDecoration: 'underline', textDecorationThickness: '0.2em' } },
});

export const motionButton = style([link, {
  padding: 0,
  background: 'none',
  color: 'inherit',
  border: 0,
  cursor: 'pointer',
  // Without JavaScript nothing sets it, and the button could not do anything.
  selectors: { ':root:not([data-motion]) &': { display: 'none' } },
}]);

export const name = style([link, sign, { fontSize: size.body }]);

export const menu = style({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: space.m });

export const themeButton = style({
  // Room for the time, which JavaScript adds later. Without it the menu wraps and the page jumps.
  minWidth: '9.5rem',
  minHeight: 44,
  padding: `0 ${space.s}`,
  background: 'transparent',
  color: 'inherit',
  border: '3px solid currentColor',
  borderRadius: 4,
  cursor: 'pointer',
  selectors: {
    // Without JavaScript nothing sets the theme, and the button could not do anything.
    ':root:not([data-theme]) &': { display: 'none' },
  },
});
