import type { Metadata } from 'next';
import { story } from '@/content/story';

export const metadata: Metadata = { title: 'Story', description: story.fixing.text };

export { Story as default } from '@/features/story/story';
