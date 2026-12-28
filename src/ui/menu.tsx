'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { link, menu } from './shell.css';
import { ThemeButton } from './theme-button';

const PAGES = [
  ['/work', 'Work'],
  ['/story', 'Story'],
  ['/summary', 'In a hurry?'],
] as const;

export function Menu() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className={menu}>
      {PAGES.map(([href, text]) => (
        <Link
          key={href}
          href={href}
          className={link}
          // 'true' marks the section: a case study belongs to Work.
          aria-current={path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined}
        >
          {text}
        </Link>
      ))}
      <ThemeButton />
    </nav>
  );
}
