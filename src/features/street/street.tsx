import Link from 'next/link';
import { projects } from '@/content/projects';
import { home } from '@/content/site';
import { hidden, lead, prose, section } from '@/ui/shared.css';
import { cards, gates, headline, name } from './street.css';

export function Street() {
  return (
    <>
      <div className={section}>
        <h1 className={headline}>{home.headline}</h1>
        <p className={lead}>{home.intro}</p>
        <p className={prose}><strong>{home.lookingFor}</strong></p>
      </div>
      <section aria-labelledby="projects">
        <h2 id="projects" className={hidden}>Projects</h2>
        <ul className={gates}>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`} className={cards[project.slug]}>
                <span className={name}>{project.sign}</span>{' '}
                <span>{project.statusShort}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
