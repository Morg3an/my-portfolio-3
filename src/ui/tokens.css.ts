import { assignVars, createThemeContract, globalStyle } from '@vanilla-extract/css';
import { PALETTES } from './palette';

const { day, night } = PALETTES;

export const colour = createThemeContract(day);

globalStyle(':root', { colorScheme: 'light', vars: assignVars(colour, day) });
globalStyle(':root[data-theme="night"]', {
  '@media': { screen: { colorScheme: 'dark', vars: assignVars(colour, night) } },
});

export const font = {
  text: 'var(--font-text), system-ui, sans-serif',
  display: 'var(--font-display), system-ui, sans-serif',
};

// In rem, so text follows the size a visitor sets in their browser.
export const size = {
  small: '1rem',
  body: '1.125rem',
  lead: '1.375rem',
  heading: '1.625rem',
  title: 'clamp(2.25rem, 4.5vw, 4.5rem)',
  headline: 'clamp(2.25rem, 5vw, 5.25rem)',
};

export const space = { xs: '0.5rem', s: '1rem', m: '1.5rem', l: '2.5rem', xl: '4rem' };

export const wide = 'screen and (min-width: 64rem)';
