import type { Project } from './types';

/** In gate order. */
export const projects: Project[] = [
  {
    slug: 'soloist-hub',
    name: 'soloist-hub',
    sign: 'soloist-hub',
    statusShort: 'Released',
    statusText: 'Released, v1.1.0',
    builtWith: ['Go', 'Svelte', 'SQLite'],
    code: 'https://github.com/Morg3an/soloist-hub',
    summary: "A secure gateway for Spotify's Soloist player. Released.",
    lead: "Spotify's Soloist player shipped with a local API and no login. I built the one program meant to talk to it. Everyone else has to ask.",
    problem:
      'Soloist plays Spotify on a computer with no screen. Other programs control it through a local connection that has no login, no encryption and no check on who is asking.',
    decisions: [
      'One program talks to Soloist, and everything else talks to that program.',
      'Devices get a key that can do only what it was given for, such as play and pause but not change settings.',
      'Managing it from another device needs a client certificate as well as a key.',
      'Every command, failed login and admin action goes into an audit log.',
      'Listening history stays on your own machine.',
    ],
    checks: [
      { text: 'The threat model', href: 'https://github.com/Morg3an/soloist-hub/blob/main/docs/security.md' },
      {
        text: 'Two signed releases',
        href: 'https://github.com/Morg3an/soloist-hub/releases',
        rest: ', with an installer and a container image',
      },
      { text: '99 Go tests' },
    ],
    unfinished: {
      heading: 'Not solved',
      text: "A web page open on the same computer can still reach Soloist directly. I can't fix that from outside, so the threat model says so.",
    },
    note: 'Not affiliated with or endorsed by Spotify.',
  },
  {
    slug: 'censorship-monitor',
    name: 'Kenya censorship monitor',
    sign: 'Censorship monitor',
    statusShort: 'First findings published',
    statusText: 'First findings published',
    builtWith: ['TypeScript', 'Python', 'gRPC', 'PostgreSQL'],
    code: 'https://github.com/Morg3an/grpc-telemetry-monorepo',
    summary: '1,256,971 measurements across 51 Kenyan networks, with a published article.',
    lead: "On 29 October 2026, Tor use in Kenya jumped to about 19 times its usual level. It was my biggest alarm, and it wasn't censorship.",
    problem:
      "Volunteers measure which websites are blocked, network by network. The data is open, but a raw failure doesn't tell you whether someone is blocking a site or something just broke.",
    decisions: [
      'Compare each network with its own recent past, not with a fixed limit.',
      'Keep "unusual" and "confirmed" apart in every table and sentence.',
      'Treat each alarm as a lead to follow, not a result.',
      'Encrypt traffic between the services, and make both sides prove who they are.',
    ],
    found:
      'The whole world jumped on the same day, by about 21 times. Outdated Tor clients were stuck retrying, and each retry was counted as a person. Now I check the world before I call anything a block.',
    checks: [
      {
        text: 'The article',
        href: 'https://medium.com/@mulweyemorgan12/i-built-a-censorship-monitor-for-kenya-its-biggest-alarm-wasnt-censorship-5b41586fe465',
        rest: ', with the method and its limits',
      },
      { text: '1,256,971 measurements from 51 networks, 12 August to 9 December 2026' },
      { text: '118 tests' },
    ],
    unfinished: {
      heading: 'Not finished',
      text: "The dashboard doesn't show worldwide Tor users yet, so that comparison is still done by hand. It also isn't hosted: you run it yourself.",
    },
  },
  {
    slug: 'isles-of-n',
    name: 'Isles of N',
    sign: 'Isles of N',
    statusShort: 'Being built',
    statusText: 'Being built',
    builtWith: ['TypeScript', 'Next.js'],
    code: 'https://github.com/Morg3an/isles-of-n',
    summary: 'A browser game that teaches data structures. Being built.',
    lead: 'A browser game that teaches data structures by letting you move them.',
    problem:
      'Most courses show beginners a finished algorithm. I wanted people to see the idea move, say it in their own words, and only then write it.',
    decisions: [
      'Every island is shaped like the data structure it teaches.',
      "Your code runs on your own device, in a sandbox that can't reach the network or the rest of the page.",
      'No accounts, no tracking and no guilt about missed days. The game reminds you to rest.',
      'Genny, the guide, reads your code and has opinions about it.',
    ],
    checks: [
      { text: "How learners' code is kept in its sandbox", href: 'https://github.com/Morg3an/isles-of-n/blob/main/docs/security.md' },
      { text: 'The roadmap', href: 'https://github.com/Morg3an/isles-of-n/blob/main/docs/roadmap.md' },
      { text: 'The map, online', href: 'https://isles-of-n.vercel.app/map' },
      { text: '400 tests' },
    ],
    unfinished: {
      heading: 'Not finished',
      text: 'You can look at the map online, but the first lessons are drafts, so there is nothing to play yet.',
    },
  },
  {
    slug: 'localdoor',
    name: 'localdoor',
    sign: 'localdoor',
    statusShort: 'Released',
    statusText: 'Released, v0.2.0',
    builtWith: ['Go'],
    code: 'https://github.com/Morg3an/localdoor',
    summary: 'Finds local apps that a website could reach. Released.',
    lead: 'One command that tells you which local apps a website could reach.',
    problem:
      'Developers run small servers on their own machines and assume nobody else can touch them. Some of those servers will answer any web page that asks. soloist-hub taught me to worry about this.',
    decisions: [
      'Settle the full spec before writing code: what it checks, what it sends and what it never does.',
      'Only look, never attack. It sends a few harmless requests and changes nothing.',
      'When it can\'t tell, it says "unclear". It never guesses "safe".',
      'Explain each gap in plain words, with one fix if you wrote the app and another if you only run it.',
    ],
    checks: [
      { text: 'The spec', href: 'https://github.com/Morg3an/localdoor/blob/main/docs/spec.md' },
      {
        text: 'Signed releases',
        href: 'https://github.com/Morg3an/localdoor/releases',
        rest: ', for Linux on x86_64 and arm64',
      },
      { text: 'localdoor guide walks you through the results, one gap at a time' },
      { text: '75 Go tests' },
    ],
    unfinished: {
      heading: 'Not solved',
      text: "It is not proof of safety. It tests the front page and five common WebSocket paths, so it can miss a gap elsewhere. It's Linux only.",
    },
  },
  {
    slug: 'ticket-exchange',
    name: 'Ticket exchange',
    sign: 'Ticket exchange',
    statusShort: 'Prototype',
    statusText: 'Prototype',
    builtWith: ['C#', '.NET 8', 'Redis', 'PostgreSQL', 'React'],
    code: 'https://github.com/Morg3an/high-throughput-ticket-exchange',
    summary: 'Designed so that one seat never sells twice. Prototype.',
    lead: 'Many buyers, one seat, and only one of them may win.',
    problem:
      'When a popular event opens, thousands of people reach for the same seats in the same second. Sell one twice and you have a very angry person at the door.',
    decisions: [
      'Accept requests fast and put them in a queue, so buyers never wait on the database.',
      'Use three layers against double booking: a lock across workers, a row lock in the database, and a rule in the database that refuses a second sale.',
      'Show what is happening live, so problems are visible while they happen.',
    ],
    checks: [
      { text: 'The code and the design', href: 'https://github.com/Morg3an/high-throughput-ticket-exchange' },
      { text: 'The load-test scripts', href: 'https://github.com/Morg3an/high-throughput-ticket-exchange/tree/main/tests/load' },
    ],
    unfinished: {
      heading: 'Not finished',
      text: "I haven't published a load-test result, so I won't quote a number. That's the next step.",
    },
  },
];
