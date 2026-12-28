import { style } from '@vanilla-extract/css';
import { lead, page } from '@/ui/shared.css';
import { colour, size, space, wide } from '@/ui/tokens.css';

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  '@media': { [wide]: { gridTemplateColumns: '10vw minmax(0, 1fr)' } },
});

/** One leaf of the opened gate, down the left side. On a phone it is a band across the top. */
export const strip = style({
  display: 'block',
  width: '100%',
  height: '4.5rem',
  '@media': { [wide]: { position: 'sticky', top: 0, height: '100vh' } },
});

export const content = style([
  page,
  {
    '@media': {
      [wide]: {
        selectors: {
          // Doubled, so it wins over `page` in whichever order the two files load. The dev server turns them round.
          '&&': {
            gridTemplateColumns: 'minmax(0, 1fr) 16rem',
            columnGap: space.xl,
            paddingLeft: 'clamp(1rem, 5.2vw, 6.25rem)',
          },
        },
      },
    },
  },
]);

export const intro = style([lead, { selectors: { '&&': { fontSize: `clamp(${size.lead}, 1.8vw, 2.2rem)` } } }]);

export const facts = style({
  display: 'grid',
  gap: space.s,
  alignContent: 'start',
  '@media': { [wide]: { gridColumn: 2, gridRow: '1 / span 2' } },
  selectors: { '&:has(+ figure)': { gridRow: 1 } },
});

export const figure = style({
  gridColumn: '1 / -1',
  margin: 0,
  padding: space.m,
  background: colour.panel,
  containerType: 'inline-size',
});

export const parts = style({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space.l });

export const list = style({ display: 'grid', gap: space.xs, paddingLeft: '1.25em' });
