export type Route =
  | { name: 'home' }
  | { name: 'project'; slug: string }
  | { name: 'imprint' }
  | { name: 'privacy' }
  | { name: 'notFound' };

export const PATHS = {
  home: '/',
  imprint: '/impressum',
  privacy: '/datenschutz',
  project: (slug: string) => `/projects/${slug}`,
} as const;

/** Pure function so it can be unit tested and reused by the build script. */
export function parseRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'home' };
  if (path === PATHS.imprint) return { name: 'imprint' };
  if (path === PATHS.privacy) return { name: 'privacy' };
  const match = /^\/projects\/([a-z0-9-]+)$/.exec(path);
  if (match?.[1]) return { name: 'project', slug: match[1] };
  return { name: 'notFound' };
}
