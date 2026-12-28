// Both functions are also copied as text into the script in theme-script.tsx,
// so each must stand alone: no imports, and nothing from outside its own body.

/** The time in Nairobi as "14:20", whatever time zone the computer is in. */
export function nairobiTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

/** Day from 06:30 to 18:30 in Nairobi, unless the visitor chose. */
export function themeFor(time: string, saved: string | null): 'day' | 'night' {
  if (saved === 'day' || saved === 'night') return saved;
  return time >= '06:30' && time < '18:30' ? 'day' : 'night';
}
