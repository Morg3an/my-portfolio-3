import Link from 'next/link';
import type { ReactNode } from 'react';
import { certificates } from '@/content/certificates';
import { education, experience, skills } from '@/content/experience';
import { projects } from '@/content/projects';
import { cv, site, summary as copy } from '@/content/site';
import { button, heading, lead, quietButton, row, section, table, title } from '@/ui/shared.css';
import { column, columns, summary } from './summary.css';

function Part({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section className={section}>
      <h2 className={heading}>{name}</h2>
      <ul className={table}>{children}</ul>
    </section>
  );
}

export function Summary() {
  return (
    <div className={summary}>
      <div className={section}>
        <h1 className={title}>{copy.heading}</h1>
        <p className={lead}>{copy.intro}</p>
        <ul className={row}>
          <li><a href={cv.href} download={cv.fileName} className={button}>Download CV</a></li>
          <li><a href={`mailto:${site.email}`} className={quietButton}>Email Morgan</a></li>
        </ul>
        {/* Paper has no buttons, so the address itself is there too. */}
        <p>{site.email}</p>
      </div>
      <div className={columns}>
        <div className={column}>
          <Part name="Work to look at">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`}><strong>{project.sign}</strong></Link>
                <br />
                {project.summary}
              </li>
            ))}
          </Part>
          <Part name="Skills">
            {skills.map(({ group, list }) => <li key={group}><strong>{group}:</strong> {list}</li>)}
          </Part>
        </div>
        <div className={column}>
          <Part name="Experience">
            {experience.map((job) => (
              <li key={job.place}>
                <strong>{job.place}</strong>
                <br />
                {job.role}, {job.dates}
                <br />
                {job.did}.
              </li>
            ))}
          </Part>
          <Part name="Education">{education.map((line) => <li key={line}>{line}</li>)}</Part>
          <Part name="Certificates">
            {certificates.map(({ name, from, date, href }) => (
              <li key={href}><a href={href}>{name}</a>, {from}, {date}</li>
            ))}
          </Part>
        </div>
      </div>
    </div>
  );
}
