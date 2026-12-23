/** Every name, description and address on the site. */
export const site = {
  name: 'Starbay',
  tagline: ['Build your starship.', 'Call it home.'],
  title: 'Starbay · Build your starship. Call it home.',
  description:
    'Open-source projects by Arpit Jalan that make your computer your own: the AI agent Pilot, Outpost for servers, Logbook for notes and Deck for desktops.',
  github: 'https://github.com/starbayhq',
  repository: 'https://github.com/starbayhq/website',
  maker: { name: 'Arpit Jalan', website: 'https://www.arpitjalan.com/', github: 'https://github.com/arpitjalan', x: '@arpitjalan' },
  previewAlt: 'Starbay. Build your starship. Call it home. Beside the words, a large sun sits low over a bay.'
} as const;

export interface Project {
  id: 'pilot' | 'outpost' | 'logbook' | 'deck';
  name: string;
  tagline: string;
  description: string;
  /** A few words for the footer. */
  what: string;
  website: string;
  /** Without this, the page shows no link to the source. */
  repository?: string;
}

/** The projects, in the order the page shows them. */
export const projects: Project[] = [
  {
    id: 'pilot',
    name: 'Pilot',
    tagline: 'Your AI agent. Always on board.',
    description: 'A self-hosted AI agent you talk to in the browser. Close the tab and it keeps working.',
    what: 'Your AI agent',
    website: 'https://pilot.starbayhq.com',
    repository: 'https://github.com/starbayhq/pilot'
  },
  {
    id: 'outpost',
    name: 'Outpost',
    tagline: 'Your server. Always on.',
    description: 'Sets up and maintains your own always-on development server. You approve each plan before it changes anything.',
    what: 'Your always-on server',
    website: 'https://outpost.starbayhq.com',
    repository: 'https://github.com/starbayhq/outpost'
  },
  {
    id: 'logbook',
    name: 'Logbook',
    tagline: 'Your notebook. Always at hand.',
    description: 'A self-hosted notebook of plain Markdown files that works offline. Your AI agents can use the notes too.',
    what: 'Your notebook',
    website: 'https://logbook.starbayhq.com',
    repository: 'https://github.com/starbayhq/logbook'
  },
  {
    id: 'deck',
    name: 'Deck',
    tagline: 'Your workstation. At your command.',
    description: 'An opinionated, personal Linux workstation built on Omarchy.',
    what: 'Your Linux workstation',
    website: 'https://deck.starbayhq.com',
    repository: 'https://github.com/starbayhq/deck'
  }
];
