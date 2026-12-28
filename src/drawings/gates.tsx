import type { ReactElement } from 'react';
import { GATES } from '@/ui/palette';

type Slug = keyof typeof GATES;

const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const grid = (columns: number, rows: number) => range(columns * rows).map((i) => [i % columns, Math.floor(i / columns)] as const);

const bars = [34, 46, 30, 52, 40, 58, 44, 36, 190, 150, 56, 42, 38];
const { steel: blue } = GATES['isles-of-n'];

/** The ironwork: a drawing of the project, 300 by 384. Lines take their colour from outside. */
const ironwork: Record<Slug, ReactElement> = {
  'soloist-hub': (
    <>
      {[28, 62, 96, 130].map((r) => <circle key={r} cx="150" cy="192" r={r}/>)}
      <path d="M20 20Q52 52 20 84M280 20Q248 52 280 84M20 300Q52 332 20 364M280 300Q248 332 280 364M64 20Q84 40 64 60M236 20Q216 40 236 60M64 324Q84 344 64 364M236 324Q216 344 236 364"/>
    </>
  ),
  'censorship-monitor': (
    <>
      <path strokeWidth="9" d={bars.map((height, i) => `M${30 + i * 20} 330V${330 - height * 1.35}`).join('')}/>
      <path d="M14 330H286"/>
      <path strokeWidth="5" d="M14 58H286"/>
    </>
  ),
  'isles-of-n': (
    <>
      <path d="M150 74L84 134M150 74L216 134M84 134L52 194M84 134L116 194M216 134L184 194M216 134L248 194"/>
      {[[150, 66], [84, 134], [216, 134], [52, 200], [116, 200], [184, 200], [248, 200]].map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="17" fill={blue}/>
      ))}
      <path d={[262, 296, 330].map((y) => `M12 ${y}q23 -24 46 0t46 0t46 0t46 0t46 0t46 0`).join('')}/>
    </>
  ),
  localdoor: (
    <>
      {grid(4, 5).map(([x, y]) => (
        <rect key={`${x} ${y}`} x={38 + x * 60} y={40 + y * 62} width="44" height="44" fill={x === 2 && y === 2 ? '#FFF3D6' : undefined}/>
      ))}
    </>
  ),
  'ticket-exchange': (
    <>
      <g strokeWidth="6">{grid(6, 4).map(([x, y]) => <circle key={`${x} ${y}`} cx={35 + x * 46} cy={38 + y * 48} r="13"/>)}</g>
      <path strokeWidth="8" d="M96 250H204V282A16 16 0 0 0 204 314V346H96V314A16 16 0 0 0 96 282Z"/>
      <path strokeWidth="5" d="M150 262V334"/>
      <path d="M20 298H66M234 298H280"/>
    </>
  ),
};

/** Both leaves, drawn once per page. `Leaves` shows parts of it. */
export function GateDrawing({ slug }: { slug: Slug }) {
  return (
    <svg aria-hidden="true" style={{ display: 'none' }}>
      <g id={`ironwork-${slug}`} fill="none" strokeWidth="7" strokeLinecap="round">{ironwork[slug]}</g>
      <g id={`gate-${slug}`}>
        {/* Only the lettering needs the darker steel of localdoor, so the leaves keep the lighter paint. */}
        <rect width="300" height="384" fill={slug === 'localdoor' ? '#B77A06' : GATES[slug].steel}/>
        <path d="M0 192H300" stroke="#000" strokeOpacity=".09" strokeWidth="384" strokeDasharray="9 11"/>
        <path d="M4 4H146V380H4ZM154 4H296V380H154Z" fill="none" stroke="#000" strokeOpacity=".3" strokeWidth="8"/>
        <use href={`#ironwork-${slug}`} x="4" y="5" stroke="#000" opacity=".28"/>
        <use href={`#ironwork-${slug}`} stroke={GATES[slug].ironwork}/>
        <path d="M134 176h8v42h-8zM158 176h8v42h-8z" fill="#FDFEFC"/>
      </g>
    </svg>
  );
}

const views = { left: '0 0 150 384', right: '150 0 150 384', both: '0 0 300 384' };

/** Fills the box it stands in, and is cut off where that has another shape. */
export function Leaves({ slug, show, className }: { slug: Slug; show: keyof typeof views; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox={views[show]} preserveAspectRatio="xMinYMid slice" className={className}>
      <use href={`#gate-${slug}`}/>
    </svg>
  );
}
