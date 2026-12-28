import { contact, cv, site } from '@/content/site';
import { button, heading, lead, quietButton, row, section } from '@/ui/shared.css';

export function Contact() {
  return (
    <section className={section} aria-labelledby="contact">
      <h2 id="contact" className={heading}>{contact.heading}</h2>
      <p className={lead}>{contact.text}</p>
      <ul className={row}>
        <li><a href={`mailto:${site.email}`} className={button}>Email Morgan</a></li>
        <li><a href={site.github} className={quietButton}>GitHub</a></li>
        <li><a href={site.linkedin} className={quietButton}>LinkedIn</a></li>
        <li><a href={cv.href} download={cv.fileName} className={quietButton}>Download CV</a></li>
      </ul>
    </section>
  );
}
