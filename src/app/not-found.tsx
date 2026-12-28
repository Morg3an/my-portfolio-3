import type { Metadata } from 'next';
import Link from 'next/link';
import { button, page, title } from '@/ui/shared.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className={page}>
      <h1 className={title}>{"This door isn't here."}</h1>
      <p><Link href="/" className={button}>Back to the home page</Link></p>
    </div>
  );
}
