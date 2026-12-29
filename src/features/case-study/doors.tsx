import { doors } from '@/content/figures';
import { Leaves } from '@/drawings/gates';
import { hidden } from '@/ui/shared.css';
import { figure } from './case-study.css';
import { chip, door, frame, leaf, street, verdict } from './doors.css';

/** Plays once. Standing still, it shows how it ended. The page has already drawn the gate it borrows. */
export function Doors() {
  return (
    <figure className={figure}>
      <figcaption className={hidden}>{doors.caption}</figcaption>
      <div aria-hidden="true" className={street}>
        <span className={chip}>{doors.tool}</span>
        {(['open', 'shut', 'passed'] as const).map((kind) => (
          <div key={kind} className={door}>
            <div className={frame}><Leaves slug="localdoor" show="left" className={leaf[kind]} /></div>
            <div>
              <div>{doors[kind].name}</div>
              <strong className={verdict[kind]}>{doors[kind].verdict}</strong>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
