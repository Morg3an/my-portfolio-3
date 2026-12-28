import { globalStyle, style } from '@vanilla-extract/css';
import { colour, font, size, space } from './tokens.css';

/** For screen readers only. */
export const hidden = style({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
});

export const gutter = 'clamp(1rem, 5.7vw, 6.875rem)';

export const page = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  alignContent: 'start',
  gap: space.l,
  padding: `${space.l} ${gutter} ${space.xl}`,
});

export const section = style({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', gap: space.s });

export const title = style({ fontSize: size.title });
export const heading = style({ fontSize: size.heading });

// Keeps lines under 70 characters.
export const prose = style({ maxWidth: '44ch' });
export const lead = style([prose, { fontSize: size.lead, lineHeight: 1.45 }]);

export const row = style({ display: 'flex', flexWrap: 'wrap', gap: space.s, padding: 0, listStyle: 'none' });

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 48,
  padding: `0 ${space.m}`,
  background: colour.button,
  color: colour.buttonText,
  border: `2px solid ${colour.button}`,
  borderRadius: 4,
  fontWeight: 700,
  textDecoration: 'none',
  ':hover': { textDecoration: 'underline' },
});

export const quietButton = style([button, { background: 'transparent', color: 'inherit', borderColor: 'currentColor' }]);

/** Rows of a name and a line of text, with a rule under each. */
export const table = style({ margin: 0, padding: 0, listStyle: 'none' });
globalStyle(`${table} > *`, { padding: `${space.xs} 0`, borderBottom: `2px solid ${colour.line}` });

/** Lettering cut from steel plate: gate signs and names. */
export const sign = style({
  fontFamily: font.display,
  fontWeight: 800,
  letterSpacing: '-0.01em',
  lineHeight: 1.2,
});
