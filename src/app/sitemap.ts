import type { MetadataRoute } from 'next';
import { address } from '@/content/address';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/work', ...projects.map(({ slug }) => `/work/${slug}`), '/story', '/summary', '/writing'];
  return paths.map((path) => ({ url: `${address}${path}` }));
}
