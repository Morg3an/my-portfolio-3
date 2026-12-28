import type { ReactElement } from 'react';
import type { Chapter } from '@/content/types';

// currentColor follows the text colour, so dark outer shapes still show on the night page.
export const storyDrawings: Record<Chapter['drawing'], ReactElement> = {
  phone: (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <rect x="80" y="14" width="110" height="224" rx="16" fill="currentColor"/>
      <rect x="92" y="40" width="86" height="136" fill="#7FC7BF"/>
      <rect x="102" y="52" width="28" height="28" fill="#DFA11F"/>
      <rect x="140" y="52" width="28" height="28" fill="#7A1F35"/>
      <rect x="102" y="92" width="28" height="28" fill="#2148B0"/>
      <rect x="140" y="92" width="28" height="28" fill="#FDFEFC"/>
      <circle cx="135" cy="207" r="15" fill="#BFD3CF"/>
    </svg>
  ),
  'windows-pc': (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <rect x="10" y="40" width="170" height="136" rx="8" fill="#C9C3B0"/>
      <rect x="26" y="54" width="138" height="104" fill="#2148B0"/>
      <path d="M70 176h50l10 28H60z" fill="#A9A390"/>
      <rect x="196" y="24" width="58" height="184" rx="5" fill="#C9C3B0"/>
      <rect x="206" y="40" width="38" height="10" fill="#14242B"/>
      <rect x="206" y="58" width="38" height="10" fill="#14242B"/>
      <circle cx="225" cy="180" r="8" fill="#2E7541"/>
      <g transform="translate(24 218)">
        <rect width="150" height="28" fill="#2E7541"/>
        <g fill="#14242B">
          <rect x="10" y="5" width="22" height="15"/>
          <rect x="42" y="5" width="22" height="15"/>
          <rect x="84" y="5" width="22" height="15"/>
          <rect x="116" y="5" width="22" height="15"/>
        </g>
      </g>
    </svg>
  ),
  cyber: (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <rect x="14" y="70" width="232" height="160" fill="#DFA11F"/>
      <path d="M4 70L30 26H230L256 70Z" fill="#7A1F35"/>
      <path d="M56 26L42 70M104 26L98 70M156 26L162 70M204 26L218 70" stroke="#FDFEFC" strokeWidth="9"/>
      <rect x="34" y="96" width="112" height="82" fill="#FDFEFC"/>
      <text x="90" y="147" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="30" fill="#14242B">Cyber</text>
      <rect x="168" y="96" width="58" height="134" fill="#14242B"/>
    </svg>
  ),
  'school-lab': (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <g fill="currentColor">
        <rect x="10" y="150" width="240" height="14"/>
        <rect x="24" y="164" width="12" height="72"/>
        <rect x="224" y="164" width="12" height="72"/>
      </g>
      <g fill="#2148B0">
        <rect x="22" y="84" width="62" height="50"/>
        <rect x="99" y="84" width="62" height="50"/>
        <rect x="176" y="84" width="62" height="50"/>
      </g>
      <path d="M130 14l12 25 27 3-20 19 5 27-24-13-24 13 5-27-20-19 27-3z" fill="#DFA11F"/>
    </svg>
  ),
  degree: (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <path d="M130 40L250 92L130 144L10 92Z" fill="currentColor"/>
      <path d="M62 120v56c38 32 98 32 136 0v-56l-68 30z" fill="#0E6A66"/>
      <path d="M236 98v80" stroke="#DFA11F" strokeWidth="8"/>
      <circle cx="236" cy="188" r="12" fill="#DFA11F"/>
    </svg>
  ),
  kra: (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <g fill="#7A1F35">
        <rect x="60" y="22" width="140" height="214"/>
      </g>
      <g fill="#F3D9A0">
        <rect x="78" y="42" width="26" height="26"/>
        <rect x="117" y="42" width="26" height="26"/>
        <rect x="156" y="42" width="26" height="26"/>
        <rect x="78" y="86" width="26" height="26"/>
        <rect x="117" y="86" width="26" height="26"/>
        <rect x="156" y="86" width="26" height="26"/>
        <rect x="78" y="130" width="26" height="26"/>
        <rect x="156" y="130" width="26" height="26"/>
        <rect x="117" y="180" width="26" height="56"/>
      </g>
    </svg>
  ),
  cygnite: (
    <svg aria-hidden="true" viewBox="0 0 260 260">
      <rect x="36" y="22" width="188" height="214" fill="#0E6A66"/>
      <rect x="50" y="36" width="160" height="200" fill="#FDFEFC"/>
      <path d="M50 36L142 62V236H50Z" fill="#2E7541"/>
      <circle cx="126" cy="146" r="7" fill="#FDFEFC"/>
    </svg>
  ),
};
