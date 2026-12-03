/**
 * Central identity + site configuration.
 * The production domain is NOT hardcoded: it is read from the `SITE_URL` environment variable
 * at build time (see scripts/postbuild.ts and README).
 */
export const identity = {
  brand: 'Yassin Labs',
  name: 'Yassin Mechergui',
  location: { city: 'Dortmund', country: { de: 'Deutschland', en: 'Germany' } },
  github: 'https://github.com/yassin-labs',
  githubHandle: 'yassin-labs',
} as const;

export const SECTION_IDS = [
  'home',
  'projects',
  'skills',
  'credentials',
  'about',
  'contact',
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
