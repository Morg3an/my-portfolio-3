import { globalStyle, style } from '@vanilla-extract/css';
import { heading, page, row, section, table, title } from '@/ui/shared.css';
import { space, wide } from '@/ui/tokens.css';

export const summary = style([page, { '@media': { print: { padding: 0, gap: '3mm', fontSize: '9.5pt', lineHeight: 1.3 } } }]);

export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space.l,
  '@media': {
    [wide]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: space.xl },
    print: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '4mm 8mm' },
  },
});

export const column = style({ display: 'grid', alignContent: 'start', gap: space.l, '@media': { print: { gap: '4mm' } } });

// Small enough for one A4 page. A browser test counts the pages.
globalStyle('@page', { margin: '12mm' });
globalStyle(`${summary} .${title}`, { '@media': { print: { fontSize: '20pt' } } });
globalStyle(`${summary} .${heading}`, { '@media': { print: { fontSize: '12pt' } } });
globalStyle(`${summary} .${section}`, { '@media': { print: { gap: '1mm' } } });
globalStyle(`${summary} p`, { '@media': { print: { maxWidth: 'none', fontSize: 'inherit' } } });
globalStyle(`${summary} .${table} > li`, { '@media': { print: { padding: '1mm 0', borderBottomWidth: 1 } } });
globalStyle(`${summary} .${row}`, { '@media': { print: { display: 'none' } } });
