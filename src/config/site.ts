/**
 * Single source of truth for public identity and links.
 *
 * OPEN DECISION: the public name is not settled yet. "Towambii" is the
 * working name. To change it, edit `name` here only — header, footer,
 * page titles, RSS and metadata all read from this file.
 */
export const site = {
  name: 'Towambii',
  role: 'Solution Architect in Stockholm',
  tagline:
    'Banking architecture, BIAN, and AI engineering — explained with diagrams and practical decisions.',
  description:
    'Notes on banking architecture, BIAN, architecture decisions, and AI engineering from a Solution Architect in Stockholm.',
  url: 'https://rvinalon.github.io',
  locale: 'en_GB',
  links: {
    linkedin: 'https://www.linkedin.com/in/rvinalon/',
    github: 'https://github.com/rvinalon',
    rss: '/rss.xml',
  },
} as const;

export const pillars = [
  {
    id: 'bian',
    label: 'BIAN, simply',
    summary:
      'What BIAN service domains are, why boundaries come before APIs, and how to read the model without drowning in it.',
    href: '/bian/',
  },
  {
    id: 'architecture-decisions',
    label: 'Architecture decisions',
    summary:
      'The trade-offs behind real system choices: integration, boundaries, and decisions that have to hold up under regulation.',
    href: '/writing/',
  },
  {
    id: 'ai-engineering',
    label: 'AI engineering',
    summary:
      'Building software in the age of AI agents: what gets cheaper, what does not, and where architecture matters more.',
    href: '/writing/',
  },
] as const;
