import { globalStyle, style } from '@vanilla-extract/css';
import { gutter, sign } from '@/ui/shared.css';
import { colour, size, space, wide } from '@/ui/tokens.css';

export const belt = style({
  display: 'grid',
  gap: space.l,
  '@media': {
    [wide]: {
      display: 'flex',
      gap: 0,
      overflowX: 'auto',
      // Reaches both edges of the window, so the line of soil runs off the page.
      margin: `0 calc(-1 * ${gutter})`,
      padding: `0 ${gutter} ${space.m}`,
    },
  },
});

export const gate = style({
  width: '100%',
  maxWidth: '20rem',
  '@media': { [wide]: { flex: 'none', marginRight: space.xl } },
});

export const gateSign = style([
  sign,
  { padding: space.xs, background: colour.button, color: colour.buttonText, textAlign: 'center' },
]);

export const portrait = style({
  display: 'block',
  width: 'calc(100% - 1.5rem)',
  height: 'auto',
  margin: '0 auto',
  aspectRatio: '3 / 4',
  objectFit: 'cover',
  objectPosition: '45% 0',
  border: `1rem solid ${colour.wall}`,
  borderBottom: 0,
});

export const soil = style({ height: 8, background: colour.ground });

export const chapters = style({
  display: 'grid',
  gap: space.l,
  padding: 0,
  listStyle: 'none',
  '@media': { [wide]: { display: 'flex', gap: 0 } },
});

export const chapter = style({
  '@media': { [wide]: { flex: 'none', width: '22rem' } },
});

globalStyle(`${chapter} svg`, { display: 'block', width: '11rem', height: '11rem' });
globalStyle(`${chapter} h2`, { fontSize: size.lead, margin: `${space.s} 0 ${space.xs}` });
globalStyle(`${chapter} p`, { maxWidth: '44ch', paddingRight: space.l });
