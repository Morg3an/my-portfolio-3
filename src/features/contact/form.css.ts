import { globalStyle, style } from '@vanilla-extract/css';
import { colour, space } from '@/ui/tokens.css';

export const form = style({
  display: 'grid',
  gap: space.s,
  maxWidth: '36rem',
  '@media': { '(scripting: none)': { display: 'none' } },
});

export const field = style({ display: 'grid', gap: '0.25rem', fontWeight: 700 });
globalStyle(`${field} > *`, {
  width: '100%',
  minHeight: 48,
  padding: '0.5rem 0.75rem',
  font: 'inherit',
  fontWeight: 400,
  color: 'inherit',
  background: colour.page,
  border: `2px solid ${colour.text}`,
  borderRadius: 4,
});
globalStyle(`${field} > textarea`, { resize: 'vertical' });
