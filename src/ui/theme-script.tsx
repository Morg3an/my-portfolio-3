import { nairobiTime, themeFor } from './theme';

// A fixed string with nothing from outside in it. Storage can be blocked, so reading it may throw.
const script = `{
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch {}
  document.documentElement.dataset.theme = (${themeFor})((${nairobiTime})(new Date()), saved);
}`;

/** Sets the theme before the first paint, so the page never flashes. */
export const ThemeScript = () => <script dangerouslySetInnerHTML={{ __html: script }} />;
