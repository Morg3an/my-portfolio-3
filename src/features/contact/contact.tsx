import { contact, cv, site } from '@/content/site';
import { button, heading, lead, quietButton, row, section } from '@/ui/shared.css';
import { ContactForm } from './form';

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export function Contact() {
  return (
    <section className={section} aria-labelledby="contact">
      <h2 id="contact" className={heading}>{contact.heading}</h2>
      <p className={lead}>{contact.text}</p>
      {accessKey && <ContactForm accessKey={accessKey} />}
      <ul className={row}>
        <li><a href={`mailto:${site.email}`} className={button}>Email Morgan</a></li>
        <li><a href={site.github} className={quietButton}>GitHub</a></li>
        <li><a href={site.linkedin} className={quietButton}>LinkedIn</a></li>
        <li><a href={cv.href} download={cv.fileName} className={quietButton}>Download CV</a></li>
      </ul>
    </section>
  );
}
