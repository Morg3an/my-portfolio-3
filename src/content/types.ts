export interface TextLink {
  text: string;
  href: string;
}

export interface Project {
  slug: 'soloist-hub' | 'censorship-monitor' | 'isles-of-n' | 'localdoor' | 'ticket-exchange';
  name: string;
  /** The short name above the gate. */
  sign: string;
  status: 'released' | 'findings-published' | 'being-built' | 'prototype';
  /** Under the gate. */
  statusShort: string;
  /** On the case study. */
  statusText: string;
  builtWith: string[];
  code: string;
  /** One line for the summary page. */
  summary: string;
  lead: string;
  problem: string;
  decisions: string[];
  found?: string;
  /** `rest` follows the link, or the text when there is none. */
  checks: { text: string; href?: string; rest?: string }[];
  unfinished: { heading: 'Not solved' | 'Not finished'; text: string };
  note?: string;
  /** Only Morgan decides on 'approved'. */
  copyStatus: 'draft' | 'approved';
}

export interface Job {
  dates: string;
  place: string;
  role: string;
  did: string;
}

export interface Certificate {
  name: string;
  from: string;
  date: string;
  href: string;
}

export interface Chapter {
  title: string;
  text: string;
  drawing: 'phone' | 'windows-pc' | 'cyber' | 'school-lab' | 'degree' | 'kra' | 'cygnite';
}

export interface EarlierWork {
  name: string;
  when: string;
  text: string;
  code: TextLink;
}
