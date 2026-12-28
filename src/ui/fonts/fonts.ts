import localFont from 'next/font/local';

export const anybody = localFont({
  src: './anybody.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '50% 150%' }],
  variable: '--font-display',
});

export const atkinson = localFont({
  src: [
    { path: './atkinson-400.woff2', weight: '400' },
    { path: './atkinson-700.woff2', weight: '700' },
  ],
  variable: '--font-text',
});
