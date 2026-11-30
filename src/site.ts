// Everything that changes between releases lives here.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const site = {
  name: 'UnifiedPortProject',
  short: 'UPP',
  tagline: 'One launcher for native PC ports of preserved games.',
  description:
    'UnifiedPortProject (UPP) recognises your own game discs, verifies your dumps and starts native PC ports from decompilation projects. No game files included.',
  version: '0.1.0',
  releaseDate: '2026-11-29',
  platforms: ['Windows x64', 'Linux x64'],
  repo: 'https://github.com/LeLiamn/UnifiedPortProject',
  releases: 'https://github.com/LeLiamn/UnifiedPortProject/releases/latest',
  docs: 'https://github.com/LeLiamn/UnifiedPortProject/tree/main/docs',
};

export const nav = [
  { href: `${base}/`, label: 'Overview' },
  { href: `${base}/games/`, label: 'Games' },
  { href: `${base}/guide/`, label: 'Player guide' },
  { href: `${base}/developers/`, label: 'Developers' },
  { href: `${base}/changelog/`, label: 'Changelog' },
];

export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;

export type GameStatus = 'in-progress' | 'playable' | 'complete';

export const games = [
  {
    id: 'sw2e',
    title: 'Samurai Warriors 2: Empires',
    originalTitle: 'Sengoku Musou 2 Empires',
    platform: 'PlayStation 2',
    developer: 'Omega Force',
    publisher: 'Koei',
    year: 2006,
    description:
      'Strategy and action in Sengoku-era Japan: conquer the land province by province, then fight the battles yourself. The native port runs your own PS2 disc image in place of the original executable.',
    project: { name: 'SW2EPC', url: 'https://github.com/LeLiamn/SW2EPC', status: 'in-progress' as GameStatus },
    releases: [
      { region: 'Europe', serial: 'SLES-54624', version: '1.00', video: 'PAL', supported: true },
    ],
    options: [
      { group: 'Display', label: 'Display mode', planned: false },
      { group: 'Display', label: 'Internal resolution', planned: false },
      { group: 'Display', label: 'Renderer (graphics card or processor)', planned: false },
      { group: 'Display', label: 'Vertical sync', planned: false },
      { group: 'Display', label: 'Widescreen (16:9)', planned: true },
      { group: 'Display', label: 'Progressive picture', planned: true },
      { group: 'Display', label: '60 Hz game speed', planned: true },
      { group: 'Audio & input', label: 'Master volume', planned: false },
      { group: 'Audio & input', label: 'Vibration', planned: false },
      { group: 'Quality of life', label: 'Pause when the window loses focus', planned: false },
      { group: 'Quality of life', label: 'Skip the opening logos and movie', planned: true },
      { group: 'Quality of life', label: 'Fast loading', planned: true },
    ],
  },
];
