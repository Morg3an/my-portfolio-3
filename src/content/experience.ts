import type { Job } from './types';

export const experience: Job[] = [
  {
    dates: 'October to December 2026',
    place: 'Cygnite.Africa',
    role: 'Junior Software Developer',
    did: 'Full-stack features in TypeScript, React and Node.js for a referral and rewards platform. REST APIs and webhooks. Authentication and role-based access control. Runbooks, client pitches and demos',
  },
  {
    dates: 'May to July 2026',
    place: 'Kenya Revenue Authority',
    role: 'Software Development Attaché',
    did: 'Fixed bugs in development and pre-production, joined QA meetings, worked with the infrastructure team, built small secure tools for the Business Strategy, Technology and Enterprise Modernization department',
  },
  {
    dates: 'September to October 2025',
    place: 'Bluestock Fintech',
    role: 'Software Developer Intern (MERN)',
    did: 'React interfaces, REST APIs, Express features, MongoDB schemas, unit tests',
  },
  {
    dates: 'January to March 2025',
    place: 'HNG Tech',
    role: 'Backend Developer Intern',
    did: 'REST APIs with JWT authentication and MongoDB, documentation, weekly team sprints',
  },
];

export const education = [
  'BSc Software Development, KCA University, November 2026',
  'Power Learn Project, 16-week software development programme, February to May 2025',
  "KCSE, grade A-, St. Anthony's Boys' High School, Kitale, 2021",
  'Top 20 in East Africa, Allan Gray Entrepreneurship Challenge, 2020',
];

export const skills = [
  { group: 'Languages', list: 'TypeScript, JavaScript, Python, Go, C#, SQL' },
  { group: 'Front end', list: 'React, Next.js, Svelte, Angular, HTML, CSS' },
  { group: 'Back end and data', list: 'Node.js, Express, .NET, gRPC, REST, PostgreSQL, Redis, MongoDB, SQLite' },
  { group: 'Security', list: 'Threat modelling, mutual TLS, access control, content security policy, secret handling' },
  { group: 'Tools', list: 'Git, GitHub Actions, Docker, Linux (Fedora), Playwright, Prometheus, Grafana' },
];
