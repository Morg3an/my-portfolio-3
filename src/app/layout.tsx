import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import '@/ui/global.css';
import { address } from '@/content/address';
import { site } from '@/content/site';
import { anybody, atkinson } from '@/ui/fonts/fonts';
import { Menu } from '@/ui/menu';
import { MotionButton } from '@/ui/motion-button';
import { footer, header, link, main, motionButton, name, skip } from '@/ui/shell.css';
import { ThemeScript } from '@/ui/theme-script';

export const metadata: Metadata = {
  metadataBase: new URL(address),
  title: { default: site.title, template: `%s, ${site.name}` },
  description: site.description,
  // Each page's own address.
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_GB', url: './' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script sets attributes here before React starts, so the two may differ here.
    <html lang="en-GB" className={`${anybody.variable} ${atkinson.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a href="#main" className={skip}>Skip to the main content</a>
        <header className={header}>
          <Link href="/" className={name}>{site.name}</Link>
          <Menu />
        </header>
        <main id="main" tabIndex={-1} className={main}>{children}</main>
        <footer className={footer}>
          <Link href="/writing" className={link}>Writing</Link>
          <a href={site.github} className={link}>GitHub</a>
          <a href={site.linkedin} className={link}>LinkedIn</a>
          <a href={`mailto:${site.email}`} className={link}>Email Morgan</a>
          <MotionButton className={motionButton} />
        </footer>
      </body>
    </html>
  );
}
