import type { Chapter } from './types';

export const story = {
  heading: 'It started with a phone',
  row: { pause: 'Pause the story', play: 'Play the story' },
  portrait: { sign: 'Morgan', alt: 'Illustrated portrait of Morgan' },
  fixing: {
    heading: 'People still call me when things break',
    text: "Phones, TVs, decoders, laptops, a friend's game consoles. I've always been the one who gets handed the broken thing. I still like that job.",
  },
  music: {
    heading: 'What I work to',
    text: 'My music is picked to keep me focused.',
    link: { text: 'This is the playlist', href: 'https://open.spotify.com/playlist/4pCkcsd51DPDlEa24JhZGp' },
  },
  smallApps: {
    before: 'I also built',
    link: { text: 'ten small JavaScript apps', href: 'https://github.com/Morg3an/10-js-projects' },
    after: 'while learning.',
  },
};

export const chapters: Chapter[] = [
  {
    title: 'Age 13',
    text: "My first good phone was a Huawei IDEOS. I couldn't believe how much ran on something that small.",
    drawing: 'phone',
  },
  {
    title: 'The Windows XP PC',
    text: 'My late uncle, my first inspiration, handed it down to me. It ran Vice City, San Andreas and Black Ops until I fixed it once too often. I saved the hard drive and the RAM.',
    drawing: 'windows-pc',
  },
  {
    title: 'Age 15',
    text: 'I helped at the local cyber café, taught myself WordPress there and started making websites.',
    drawing: 'cyber',
  },
  {
    title: 'High school',
    text: 'I managed the user accounts in the computer lab, and placed in the top 20 in East Africa in the 2020 Allan Gray Entrepreneurship Challenge.',
    drawing: 'school-lab',
  },
  {
    title: '2022 to 2026',
    text: 'I studied software development at KCA University, and rode the 17B past Garden City to get there.',
    drawing: 'degree',
  },
  {
    title: '2026, KRA',
    text: 'Bug fixes, QA meetings and small secure tools at the Kenya Revenue Authority.',
    drawing: 'kra',
  },
  {
    title: '2026, Cygnite',
    text: 'Junior Software Developer at Cygnite.Africa: full-stack features, secure workflows and client demos.',
    drawing: 'cygnite',
  },
];
