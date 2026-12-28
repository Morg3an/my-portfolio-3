// Plain values, so unit tests can read them. Components use `colour` from tokens.css.ts instead.
export const PALETTES = {
  day: {
    page: '#FDFEFC',
    text: '#14242B',
    panel: '#EDF3F1',
    line: '#C9D6D2',
    sky: '#EAF3F7',
    skyText: '#14242B',
    wall: '#BFD3CF',
    coping: '#DDE8E4',
    copingShade: '#9FB8B3',
    post: '#E8F0ED',
    light: '#FDFEFC',
    ground: '#A34E2E',
    groundEdge: '#86391E',
    button: '#14242B',
    buttonText: '#FDFEFC',
  },
  night: {
    page: '#14242B',
    text: '#EEF3F1',
    panel: '#1D323B',
    line: '#35505A',
    sky: '#2A3978',
    skyText: '#FFF3D6',
    wall: '#2B3350',
    coping: '#36405F',
    copingShade: '#1F2640',
    post: '#80847F',
    light: '#FFD782',
    ground: '#2A1512',
    groundEdge: '#1C0D0B',
    button: '#FFC95C',
    buttonText: '#14242B',
  },
} as const;

export const WHITE = '#FFFFFF';

/** The same by day and by night. White lettering on each steel passes 4.5:1. */
export const GATES = {
  'soloist-hub': { steel: '#0E6A66', ironwork: '#7FC7BF' },
  'censorship-monitor': { steel: '#7A1F35', ironwork: '#E39AA8' },
  'isles-of-n': { steel: '#2148B0', ironwork: '#A9C0FF' },
  localdoor: { steel: '#9A6400', ironwork: '#FFDF94' },
  'ticket-exchange': { steel: '#2E7541', ironwork: '#A5DBB0' },
} as const;
