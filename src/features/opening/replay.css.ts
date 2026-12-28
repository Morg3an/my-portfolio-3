import { style } from '@vanilla-extract/css';
import { px } from '@/ui/scale';
import { WHITE } from '@/ui/palette';

export const replay = style({
  display: 'block',
  padding: 0,
  background: 'none',
  border: 0,
  cursor: 'pointer',
  ':focus-visible': { outlineColor: WHITE },
  // Without JavaScript it could not do anything.
  '@media': { '(scripting: none)': { display: 'none' } },
});

// Never under 44 px high.
export const matatu = style({ display: 'block', width: `max(93px, ${px(150)})` });
