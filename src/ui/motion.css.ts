import { style } from '@vanilla-extract/css';

// Both labels are in the page and the attribute picks one, so nothing changes after the first paint.
export const turnOn = style({ selectors: { ':root[data-motion="on"] &': { display: 'none' } } });
export const turnOff = style({ selectors: { ':root[data-motion="off"] &': { display: 'none' } } });
