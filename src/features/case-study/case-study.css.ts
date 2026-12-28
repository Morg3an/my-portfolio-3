import { style, styleVariants } from '@vanilla-extract/css';
import { GATES } from '@/ui/palette';
import { page } from '@/ui/shared.css';
import { space, wide } from '@/ui/tokens.css';

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  minHeight: '100%',
  '@media': { [wide]: { gridTemplateColumns: '10vw minmax(0, 1fr)' } },
});

// Ribbed sheet steel. Task 008 hangs the real gate here.
const strip = style({
  minHeight: '4.5rem',
  backgroundImage: 'repeating-linear-gradient(90deg, rgb(0 0 0 / 0.12) 0 12px, transparent 12px 24px)',
});

export const strips = styleVariants(GATES, ({ steel }) => [strip, { backgroundColor: steel }]);

export const content = style([
  page,
  {
    '@media': {
      [wide]: {
        gridTemplateColumns: 'minmax(0, 1fr) 16rem',
        columnGap: space.xl,
        paddingLeft: 'clamp(1rem, 5.2vw, 6.25rem)',
      },
    },
  },
]);

export const facts = style({
  display: 'grid',
  gap: space.s,
  alignContent: 'start',
  '@media': { [wide]: { gridColumn: 2, gridRow: '1 / span 2' } },
});

export const parts = style({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space.l });

export const list = style({ display: 'grid', gap: space.xs, paddingLeft: '1.25em' });
