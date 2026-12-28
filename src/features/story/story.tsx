import Image from 'next/image';
import { certificates } from '@/content/certificates';
import { chapters, story } from '@/content/story';
import { storyDrawings } from '@/drawings/story';
import { heading, page, prose, section, table, title } from '@/ui/shared.css';
import { Belt } from './belt';
import * as css from './story.css';

export function Story() {
  const { portrait, fixing, music, smallApps } = story;
  return (
    <div className={page}>
      <h1 className={title}>{story.heading}</h1>
      <Belt words={story.row}>
        <div className={css.gate}>
          <p className={css.gateSign}>{portrait.sign}</p>
          <Image src="/portrait.jpg" alt={portrait.alt} width={800} height={950} sizes="20rem" preload draggable={false} className={css.portrait} />
          <div className={css.soil} />
        </div>
        <ol className={css.chapters}>
          {chapters.map((chapter) => (
            <li key={chapter.title} className={css.chapter}>
              {storyDrawings[chapter.drawing]}
              <div className={css.soil} />
              <h2>{chapter.title}</h2>
              <p>{chapter.text}</p>
            </li>
          ))}
        </ol>
      </Belt>
      <section className={section}>
        <h2 className={heading}>{fixing.heading}</h2>
        <p className={prose}>{fixing.text}</p>
      </section>
      <section className={section}>
        <h2 className={heading}>{music.heading}</h2>
        <p className={prose}>{music.text} <a href={music.link.href}>{music.link.text}</a>.</p>
      </section>
      <section className={section}>
        <h2 className={heading}>Certificates</h2>
        <ul className={table}>
          {certificates.map(({ name, from, date, href }) => (
            <li key={href}><a href={href}>{name}</a>, {from}, {date}</li>
          ))}
        </ul>
        <p className={prose}>{smallApps.before} <a href={smallApps.link.href}>{smallApps.link.text}</a> {smallApps.after}</p>
      </section>
    </div>
  );
}
