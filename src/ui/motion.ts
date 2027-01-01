import type { StyleRule } from '@vanilla-extract/css';

/** Follows the visitor's own setting, unless they chose here. Copied as text into theme-script.tsx, so it must stand alone. */
export function motionFor(reduced: boolean, saved: string | null): 'on' | 'off' {
  if (saved === 'on' || saved === 'off') return saved;
  return reduced ? 'off' : 'on';
}

/** For scripts. Styles use `motion`. */
export const moves = () => document.documentElement.dataset.motion === 'on';

/** Calls back when motion is turned on or off. */
export function onMotion(changed: () => void) {
  const observer = new MutationObserver(changed);
  observer.observe(document.documentElement, { attributeFilter: ['data-motion'] });
  return () => { observer.disconnect(); };
}

type Rule = Pick<StyleRule, 'animation' | 'transition' | 'vars'>;

const wishes = { on: '(prefers-reduced-motion: no-preference)', off: '(prefers-reduced-motion: reduce)' };

/** Styles for while motion is on, or off. Without JavaScript there is no attribute, and the visitor's own setting counts. */
export const motion = (is: 'on' | 'off', rule: Rule, target = '&'): StyleRule => ({
  selectors: { [`:root[data-motion="${is}"] ${target}`]: rule },
  '@media': { [wishes[is]]: { selectors: { [`:root:not([data-motion]) ${target}`]: rule } } },
});
