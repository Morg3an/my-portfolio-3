import { playsOpening } from './first-visit';
import { nairobiTime, themeFor } from './theme';

// A fixed string with nothing from outside in it. Storage can be blocked, so using it may throw:
// then the site follows Nairobi time and the opening doesn't play, because it would play every time.
const script = `{
  const { dataset } = document.documentElement;
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
    if ((${playsOpening})(location.pathname, location.hash, localStorage.getItem('opening-seen'))) {
      localStorage.setItem('opening-seen', '1');
      dataset.opening = 'play';
    }
  } catch {}
  dataset.theme = (${themeFor})((${nairobiTime})(new Date()), saved);
}`;

/** Sets the theme and starts the opening before the first paint, so the page never flashes. */
export const ThemeScript = () => <script dangerouslySetInnerHTML={{ __html: script }} />;
