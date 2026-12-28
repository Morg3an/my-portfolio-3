import { address } from './address';
import { site } from './site';

/** Facts for search engines, all from docs/content.md. */
export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Full-stack developer',
  url: address,
  address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'KCA University' },
  sameAs: [site.github, site.linkedin, 'https://medium.com/@mulweyemorgan12'],
};

/** JSON that is safe inside a script element: without `<`, nothing in it can end the element. */
export const jsonForScript = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');
