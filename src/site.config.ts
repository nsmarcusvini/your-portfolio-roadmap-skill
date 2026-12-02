// Everything about the site owner that is not translated copy lives here.
// The skill (.claude/skills/portfolio-roadmap) fills this file in; you can also edit it by hand.
// Translated copy (texts in EN and PT) lives in src/i18n/content.ts.
//
// The values below belong to a FICTIONAL example person. Replace all of them.

/**
 * Which pages the site has:
 * - 'both'      Home, Career, Studies and Lab (the full portfolio with the study roadmap)
 * - 'portfolio' Home, Career and Lab (no Studies page)
 * - 'roadmap'   only the Studies page, served at the root (/ and /pt/)
 */
export type Mode = 'both' | 'portfolio' | 'roadmap';

export type Theme = 'light' | 'dark';

export const site = {
  mode: 'both' as Mode,

  /** Shown in the header and the footer. */
  name: 'Alex Exemplo',

  /** Contact. Leave email empty ('') to hide every e-mail link. */
  email: 'voce@exemplo.com',

  /** Profile links, in the order they appear in the footer and in the contact block. */
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/seu-usuario' },
    { label: 'GitHub', href: 'https://github.com/seu-usuario' },
  ] as { label: string; href: string }[],

  /** The link the Lab page points to ("follow for updates"): an index into `links`. */
  followLink: 0,

  /** IANA time zone for the small clock on the home page. */
  timeZone: 'America/Sao_Paulo',

  /** Theme the visitor sees first. */
  theme: 'light' as Theme,
  /** Show the light/dark switch in the header. */
  themeToggle: true,
  /** Browser UI color for each theme: keep it equal to --bg in src/styles/global.css. */
  themeColor: { light: '#f2f2f0', dark: '#0c0c0c' } as Record<Theme, string>,
};

export const hasPortfolio = site.mode !== 'roadmap';
export const hasStudies = site.mode !== 'portfolio';
