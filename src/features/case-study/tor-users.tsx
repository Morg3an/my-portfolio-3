'use client';

import { useState } from 'react';
import { torUsers } from '@/content/figures';
import { figure } from './case-study.css';
import { bar, chart, compare, row, track, value } from './tor-users.css';

const { kenya, world } = torUsers;

export function TorUsers() {
  const [compared, setCompared] = useState(false);
  return (
    <figure className={figure}>
      <figcaption><strong>{torUsers.title}</strong></figcaption>
      <dl className={chart} aria-live="polite">
        {[kenya, world].map((place) => (
          <div key={place.name} className={row} hidden={place === world && !compared}>
            <dt><strong>{place.name}</strong></dt>
            <dd className={track}>
              {/* Every bar starts at zero, and the longest one fills the room that the words leave. */}
              <span className={place === world ? bar.world : bar.kenya} style={{ width: `calc((100% - 8.5rem) * ${place.times / world.times})` }} />
              <span className={value}>{place.text}</span>
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" className={compare} aria-pressed={compared} onClick={() => { setCompared(!compared); }}>
        {torUsers.compare}
      </button>
    </figure>
  );
}
