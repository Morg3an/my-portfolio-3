import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project } from '@/content/types';
import { heading, lead, prose, section, title } from '@/ui/shared.css';
import { content, facts, layout, list, parts, strips } from './case-study.css';

function Part({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className={section}>
      <h2 className={heading}>{name}</h2>
      <div className={prose}>{children}</div>
    </section>
  );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  return (
    <div className={layout}>
      <div className={strips[project.slug]} />
      <article className={content}>
        <div className={section}>
          <h1 className={title}>{project.name}</h1>
          <p className={lead}>{project.lead}</p>
        </div>
        <dl className={facts}>
          <div><dt><strong>Built with</strong></dt><dd>{project.builtWith.join(', ')}</dd></div>
          <div><dt><strong>Status</strong></dt><dd>{project.statusText}</dd></div>
          <div><dt><strong>Code</strong></dt><dd><a href={project.code}>{project.code.replace('https://', '')}</a></dd></div>
        </dl>
        <div className={parts}>
          {/* Task 015: the figures for soloist-hub and the censorship monitor go here. */}
          <Part name="The problem"><p>{project.problem}</p></Part>
          <Part name="What I decided">
            <ul className={list}>{project.decisions.map((text) => <li key={text}>{text}</li>)}</ul>
          </Part>
          {project.found && <Part name="What I found"><p>{project.found}</p></Part>}
          <Part name="What you can check">
            <ul className={list}>
              {project.checks.map(({ text, href, rest }) => (
                <li key={text}>{href ? <a href={href}>{text}</a> : text}{rest}</li>
              ))}
            </ul>
          </Part>
          <Part name={project.unfinished.heading}><p>{project.unfinished.text}</p></Part>
          {project.note && <p><em>{project.note}</em></p>}
          <p>Next project: <Link href={`/work/${next.slug}`}>{next.name}</Link></p>
        </div>
      </article>
    </div>
  );
}
