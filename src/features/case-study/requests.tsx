import { requests } from '@/content/figures';
import { Leaves } from '@/drawings/gates';
import { hidden } from '@/ui/shared.css';
import { figure } from './case-study.css';
import { box, chip, gate, lanes, leaf, noKey, player, turnedAway, withKey } from './requests.css';

/** Plays once. Standing still, it shows how it ended. The page has already drawn the gate it borrows. */
export function Requests() {
  return (
    <figure className={figure}>
      <figcaption className={hidden}>{requests.caption}</figcaption>
      <div aria-hidden="true" className={lanes}>
        <div className={box}>{requests.paired}</div>
        <div className={box}>{requests.stranger}</div>
        <div className={gate}>
          <Leaves slug="soloist-hub" show="left" className={leaf.left} />
          <Leaves slug="soloist-hub" show="right" className={leaf.right} />
        </div>
        <div className={withKey}><span className={chip.withKey}>{requests.withKey}</span></div>
        <div className={noKey}>
          <span className={chip.noKey}>{requests.noKey}</span>
          <strong className={turnedAway}>{requests.turnedAway}</strong>
        </div>
        <div className={player}>{requests.player}</div>
      </div>
    </figure>
  );
}
