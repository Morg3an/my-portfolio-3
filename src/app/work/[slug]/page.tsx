import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/content/projects';
import { CaseStudy } from '@/features/case-study/case-study';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((one) => one.slug === slug);
  return { title: project?.name, description: project?.lead };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const at = projects.findIndex((project) => project.slug === slug);
  const project = projects[at];
  // After the last project comes the first again.
  const next = projects[(at + 1) % projects.length];
  if (!project || !next) notFound();
  return <CaseStudy project={project} next={next} />;
}
