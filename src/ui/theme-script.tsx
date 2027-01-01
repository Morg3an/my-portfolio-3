import { playsOpening } from './first-visit';
import { motionFor } from './motion';
import { nairobiTime, themeFor } from './theme';

// A fixed string with nothing from outside in it. Storage can be blocked, so using it may throw:
// then the site follows Nairobi time and the visitor's own motion setting, and the opening doesn't play, because it would play every time.
const script = `{
  const { dataset } = document.documentElement;
  let saved = null;
  let motion = null;
  try {
    saved = localStorage.getItem('theme');
    motion = localStorage.getItem('motion');
    if ((${playsOpening})(location.pathname, location.hash, localStorage.getItem('opening-seen'))) dataset.opening = 'play';
  } catch {}
  dataset.theme = (${themeFor})((${nairobiTime})(new Date()), saved);
  dataset.motion = (${motionFor})(matchMedia('(prefers-reduced-motion: reduce)').matches, motion);
}`;

/** Sets the theme and motion, and starts the opening before the first paint, so the page never flashes. */
export const ThemeScript = () => <script dangerouslySetInnerHTML={{ __html: script }} />;
