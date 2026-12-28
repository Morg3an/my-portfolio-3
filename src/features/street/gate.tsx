import type { Project } from '@/content/types';
import { GateDrawing, Leaves } from '@/drawings/gates';
import { drawing, frame, leftLeaf, rightLeaf, signs, status } from './gate.css';
import { GateLink } from './gate-link';

export function Gate({ project: { slug, sign, statusShort } }: { project: Project }) {
  return (
    <GateLink href={`/work/${slug}`}>
      <span className={signs[slug]}>{sign}</span>{' '}
      <span className={frame}>
        <GateDrawing slug={slug} />
        <span className={leftLeaf}><Leaves slug={slug} show="left" className={drawing} /></span>
        <span className={rightLeaf}><Leaves slug={slug} show="right" className={drawing} /></span>
      </span>
      <span className={status}>{statusShort}</span>
    </GateLink>
  );
}
