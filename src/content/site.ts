import type { EarlierWork } from './types';

export const site = {
  name: 'Keath Morgan Mulweye',
  title: 'Keath Morgan Mulweye, full-stack developer in Nairobi',
  description:
    'Full-stack developer in Nairobi building web apps end to end in TypeScript, Python, Go and C#, with security planned in from the start.',
  email: 'mulweyemorgan12@gmail.com',
  github: 'https://github.com/Morg3an',
  linkedin: 'https://www.linkedin.com/in/keath-morgan-7456a9239',
};

export const cv = { href: '/keath-morgan-mulweye-cv.pdf', fileName: 'Keath Morgan Mulweye CV.pdf' };

export const home = {
  headline: 'I build doors, and check who can open them.',
  intro: "I'm Morgan, a full-stack developer in Nairobi. I build web apps end to end, with security planned in from the start.",
  lookingFor: 'Open to full-stack roles, remote or in Nairobi.',
  opening: {
    text: ['This is Nairobi, home to me and many other devs.', "Today I'll show you mine."],
    headlight: 'Drive into the portfolio',
    hint: 'Click the headlight',
    hintTouch: 'Tap the headlight',
    skip: 'Skip',
    soundOff: 'Sound off',
    soundOn: 'Sound on',
    replay: 'Play the opening again',
  },
} as const;

export const motionButton = { on: 'Turn motion on', off: 'Turn motion off' };

export const contact = {
  heading: 'My door is open.',
  text: "Tell me what you're building, or what's keeping you up about it.",
  form: {
    name: 'Your name',
    email: 'Your email',
    message: 'Your message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you. Your message is on its way to me.',
    failed: "Your message wasn't sent. Everything you typed is still here. Try again, or",
    slow: "This is taking too long, so I can't tell if your message was sent. Everything you typed is still here. Try again, or",
    instead: 'email me instead',
  },
};

export const summary = {
  heading: 'Keath Morgan Mulweye',
  intro:
    'Full-stack developer in Nairobi. I build web apps and APIs in TypeScript, Python, Go and C#, with security planned in from the start. Open to full-stack roles, remote or in Nairobi.',
};

export const work = {
  heading: 'Work',
  intro: "Five projects I can walk you through line by line. Each page says what works, what you can check and what isn't finished.",
};

export const earlierWork: EarlierWork[] = [
  {
    name: 'WeatherWise',
    when: 'started in 2025',
    text: 'A website that shows the current weather and a five-day forecast for a city or for where you are. It uses Next.js, with a small Laravel API that keeps the weather key out of the browser. In December 2026 I audited both and wrote down what was wrong and how I fixed it.',
    code: { text: 'Code', href: 'https://github.com/Morg3an/weather-wise' },
  },
  {
    name: 'Pizza delivery API',
    when: 'started in 2024',
    text: 'I came back to this one in December 2026 to see it with fresh eyes. I blocked path traversal, moved the passwords to scrypt, capped request sizes and added 20 tests. It still uses no outside libraries.',
    code: { text: 'Code', href: 'https://github.com/Morg3an/api-pizza-delivery' },
  },
  {
    name: 'Parent-Teacher Communication App',
    when: '2023 to 2025',
    text: 'A Django app where parents and teachers message each other and plan meetings.',
    code: { text: 'Code', href: 'https://github.com/Morg3an/parent-teacher-comm-app' },
  },
];

export const olderPortfolios = {
  heading: 'Older portfolios',
  first: { text: 'Version 2', href: 'https://github.com/Morg3an/my-portfolio-2' },
  between: 'and',
  second: { text: 'version 1', href: 'https://github.com/Morg3an/my-portfolio' },
  rest: ', if you want to see how far this has come.',
};

export const writing = {
  heading: 'Writing',
  articles: [
    {
      title: "I built a censorship monitor for Kenya. Its biggest alarm wasn't censorship.",
      where: 'Medium, 11 December 2026.',
      text: 'How a 19-fold jump in Tor use turned out to be a worldwide software fault.',
      link: {
        text: 'Read it',
        href: 'https://medium.com/@mulweyemorgan12/i-built-a-censorship-monitor-for-kenya-its-biggest-alarm-wasnt-censorship-5b41586fe465',
      },
    },
  ],
};
