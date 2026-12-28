import { style, styleVariants } from '@vanilla-extract/css';
import { GATES, WHITE } from '@/ui/palette';
import { sign } from '@/ui/shared.css';
import { size, space } from '@/ui/tokens.css';

export const headline = style({ fontSize: size.headline, maxWidth: '16em' });

export const gates = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 13rem), 1fr))',
  gap: space.s,
  padding: 0,
  listStyle: 'none',
});

const card = style({
  display: 'grid',
  alignContent: 'space-between',
  gap: space.m,
  height: '100%',
  minHeight: '9rem',
  padding: space.s,
  borderRadius: 4,
  color: WHITE,
  textDecoration: 'none',
  ':hover': { textDecoration: 'underline' },
});

export const cards = styleVariants(GATES, ({ steel }) => [card, { background: steel }]);

export const name = style([sign, { fontSize: size.lead }]);
