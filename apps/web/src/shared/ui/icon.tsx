const paths = {
  send: ['m21 3-7 18-4-7-7-4z', 'm10 14 11-11'],
  rotate: ['M20 7v5h-5', 'M20 12a8 8 0 1 0-2 5', 'm20 7-3-3'],
  'chevron-left': ['m15 5-7 7 7 7'],
  'panel-close': ['M3 4h18v16H3z', 'M9 4v16', 'm17 9-3 3 3 3'],
  pause: ['M8 5v14', 'M16 5v14'],
  play: ['m8 4 12 8-12 8z'],
  translate: [
    'M3 5h12',
    'M9 3v2',
    'M5 5c0 6 4 9 8 11',
    'M13 5c0 6-4 9-8 11',
    'm14 21 4-10 4 10',
    'M16 17h4',
  ],
  sparkles: [
    'm12 3 2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8z',
    'M21 2v4m-2-2h4',
    'M3 18v4m-2-2h4',
  ],
  users: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  chevron: ['m9 5 7 7-7 7'],
  edit: ['m16 3 5 5-12 12-6 1 1-6z', 'm13 6 5 5'],
  publish: ['M12 16V3', 'm7 8 5-5 5 5', 'M4 14v7h16v-7'],
  unpublish: ['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12', 'M3 3l18 18'],
  eye: ['M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12', 'M9 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0'],
  file: ['M5 3h9l5 5v13H5z', 'M14 3v6h5', 'M8 13h8m-8 4h5'],
  calendar: ['M4 5h16v16H4z', 'M8 2v6m8-6v6M4 10h16'],
  practice: ['M9 3h6v3H9z', 'M9 5H5v16h14V5h-4', 'm8 13 2 2 5-5'],

  moon: ['M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13'],
  sun: [
    'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8',
    'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  ],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  home: ['m3 10 9-7 9 7', 'M5 9v12h14V9', 'M9 21v-7h6v7'],
  user: ['M8 7a4 4 0 1 1 8 0 4 4 0 0 1-8 0', 'M4 21v-3a8 8 0 0 1 16 0v3'],
  message: ['M4 3h16v14H8l-4 4z'],
  chart: ['M4 3v18h17', 'M8 16v-5m5 5V6m5 10V9'],
  sparkle: ['m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3z'],
  book: ['M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z', 'M13 7a3 3 0 0 1 3-3h4v14h-3a4 4 0 0 0-4 3'],
  arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
  search: ['M21 21l-5-5', 'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0'],
  check: ['m5 12 4 4L19 6'],
  plus: ['M12 5v14', 'M5 12h14'],
  clock: ['M12 8v4l3 2', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
  globe: [
    'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    'M3 12h18',
    'M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18',
  ],
  scale: ['M12 3v18', 'M5 6h14', 'm5 6-4 8h8z', 'm19 6-4 8h8z', 'M8 21h8'],
  layers: ['m12 3 10 5-10 5L2 8z', 'm2 12 10 5 10-5', 'm2 16 10 5 10-5'],
  info: ['M12 11v6', 'M12 7h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
  close: ['m6 6 12 12', 'M18 6 6 18'],
  alert: ['m12 3 10 18H2z', 'M12 9v4', 'M12 17h.01'],
} as const;

export type TIconName = keyof typeof paths;

export const Icon = ({ name, size = 20 }: { name: TIconName; size?: number }) => (
  <svg
    data-icon={name}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {paths[name].map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);
