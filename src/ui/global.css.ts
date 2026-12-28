import { globalStyle } from '@vanilla-extract/css';
import { colour, font, size } from './tokens.css';

globalStyle('*', { boxSizing: 'border-box' });
globalStyle('html', { WebkitTextSizeAdjust: '100%' });
globalStyle('body', {
  margin: 0,
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: colour.page,
  color: colour.text,
  fontFamily: font.text,
  fontSize: size.body,
  lineHeight: 1.55,
  overflowWrap: 'break-word',
});
globalStyle('h1, h2, h3, p, ul, ol, dl, dd', { margin: 0 });
globalStyle('h1, h2, h3', {
  fontFamily: font.display,
  fontWeight: 800,
  letterSpacing: '-0.01em',
  lineHeight: 1.1,
});
globalStyle('button', { font: 'inherit' });
globalStyle('a', { color: 'inherit', textUnderlineOffset: '0.2em' });
globalStyle('a:hover', { textDecorationThickness: '0.15em' });
globalStyle(':focus-visible', { outline: `3px solid ${colour.text}`, outlineOffset: 3 });
// The theme button starts one of these, and walking through a gate.
globalStyle('::view-transition-old(root), ::view-transition-new(root)', { animationDuration: '600ms' });
globalStyle(':root:active-view-transition-type(walk)::view-transition-group(*), :root:active-view-transition-type(walk)::view-transition-old(*), :root:active-view-transition-type(walk)::view-transition-new(*)', { animationDuration: '300ms' });
