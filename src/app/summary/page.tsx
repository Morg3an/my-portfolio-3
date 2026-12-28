import type { Metadata } from 'next';
import { summary } from '@/content/site';

export const metadata: Metadata = { title: 'In a hurry?', description: summary.intro };

export { Summary as default } from '@/features/summary/summary';
