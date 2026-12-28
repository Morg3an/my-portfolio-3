import type { ReactNode } from 'react';
import { projects } from '@/content/projects';
import { home } from '@/content/site';
import { hidden } from '@/ui/shared.css';
import { Gate } from './gate';
import { Welcome } from './welcome';
import { end, headline, horizon, intro, lookingFor, row, sky, skyline, street, vine, wall } from './street.css';

/** `last` stands at the end of the row of gates. */
export function Street({ last }: { last: ReactNode }) {
  return (
    <div data-street className={street}>
      <div className={sky}>
        <div className={horizon}><div className={skyline} /></div>
        <div className={vine} />
        <h1 tabIndex={-1} className={headline}>{home.headline}</h1>
        <p className={intro}>{home.intro}</p>
        <p className={lookingFor}>{home.lookingFor}</p>
      </div>
      <Welcome />
      <section className={wall} aria-labelledby="projects">
        <h2 id="projects" className={hidden}>Projects</h2>
        <ul className={row}>
          {projects.map((project) => <li key={project.slug}><Gate project={project} /></li>)}
          <li className={end}>{last}</li>
        </ul>
      </section>
    </div>
  );
}
