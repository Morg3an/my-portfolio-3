import { font } from '@/ui/tokens.css';

const STRIPES = [['#0E6A66', 44], ['#7A1F35', 78], ['#FDFEFC', 112], ['#DFA11F', 146], ['#2E7541', 180]] as const;
const DARK = '#0B0F1E';

/** The 17B. Its headlight is at 378, 118. The size comes from the class. */
export function Matatu({ className, wheel }: { className: string; wheel?: string }) {
  return (
    <svg viewBox="0 0 400 190" className={className} overflow="visible" aria-hidden="true">
      <g textAnchor="middle" fontWeight="800" style={{ fontFamily: font.display }}>
        <rect x="58" y="-4" width="196" height="28" rx="3" fill="#0B1029" />
        <text x="156" y="16" fontSize="18" fill="#FFC95C">Seasons to KCA</text>
        <path d="M80 24v6M230 24v6" stroke="#0B1029" strokeWidth="6" />
        <path d="M12 152V52Q12 28 38 28H286Q306 28 318 44L350 88Q382 94 388 116V152Z" fill="#2148B0" />
        <path d="M12 104H372Q386 108 388 122V126H12Z" fill="#FFC62E" />
        {STRIPES.map(([fill, x]) => <path key={x} d={`M${x} 152l30 -26h22l-30 26Z`} fill={fill} />)}
        <path d="M26 46H76V88H26ZM86 46h56v42h-56ZM152 46h56v42h-56Z" fill="#FFE2A0" />
        <path d="M222 46H282Q296 46 304 58L324 88H222Z" fill="#CFE1F5" />
        <path d="M216 42h4v108h-4Z" fill="#16307E" />
        <path d="M228 110h20v5h-20Z" fill="#14242B" />
        <text x="114" y="122" fontSize="20" fill="#7A1F35">Metro Trans</text>
        <rect x="238" y="62" width="58" height="26" fill="#0B1029" />
        <text x="267" y="82" fontSize="20" fill="#FFC95C">17B</text>
        <path d="M6 146h388v10H6Z" fill="#14242B" />
        <path d="M8 112h8v18H8Z" fill="#D8344A" />
      </g>
      {[86, 306].map((x) => (
        <g key={x} className={wheel} style={{ transformOrigin: `${x}px 156px` }}>
          <circle cx={x} cy="156" r="27" fill={DARK} />
          <circle cx={x} cy="156" r="13" fill="#B9C3D6" />
          <path d={`M${x} 144v24M${x - 12} 156h24`} stroke={DARK} strokeWidth="4" />
        </g>
      ))}
      <circle cx="378" cy="118" r="10" fill="#FFF3C4" />
    </svg>
  );
}
