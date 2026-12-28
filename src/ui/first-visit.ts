// Copied as text into the script in theme-script.tsx, so it must stand alone.

/** The opening plays on the first visit to the home page, never for a link to a part of it. */
export function playsOpening(path: string, hash: string, seen: string | null): boolean {
  return path === '/' && hash === '' && seen === null;
}
