import type { Metadata } from 'next';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { earlierWork, olderPortfolios, work } from '@/content/site';
import { heading, lead, page, prose, section, table, title } from '@/ui/shared.css';

export const metadata: Metadata = { title: work.heading, description: work.intro };

export default function Work() {
  const { first, between, second, rest } = olderPortfolios;
  return (
    <div className={page}>
      <div className={section}>
        <h1 className={title}>{work.heading}</h1>
        <p className={lead}>{work.intro}</p>
      </div>
      <ul className={table}>
        {projects.map((project) => (
          <li key={project.slug} className={section}>
            <h2 className={heading}><Link href={`/work/${project.slug}`}>{project.name}</Link></h2>
            <p className={prose}>{project.lead}</p>
            <p>{project.statusText}</p>
          </li>
        ))}
      </ul>
      <section className={section}>
        <h2 className={heading}>Earlier work</h2>
        {earlierWork.map(({ name, when, text, code }) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{when}</p>
            <p className={prose}>{text} <a href={code.href} aria-label={`Code for ${name}`}>{code.text}</a></p>
          </div>
        ))}
        <div>
          <h3>{olderPortfolios.heading}</h3>
          <p className={prose}>
            <a href={first.href}>{first.text}</a> {between} <a href={second.href}>{second.text}</a>{rest}
          </p>
        </div>
      </section>
    </div>
  );
}
