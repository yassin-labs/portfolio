/**
 * Post-build step: turns the single SPA shell into one HTML file per route (so each URL has its own
 * title, description, canonical URL and structured data even before JavaScript runs), and writes
 * sitemap.xml and robots.txt. Reads the production domain from the SITE_URL environment variable.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { identity } from '../src/data/site';
import { projects } from '../src/data/projects';
import { de } from '../src/i18n/de';
import { PATHS } from '../src/lib/routes';
import { fill } from '../src/lib/format';
import {
  applyMeta,
  buildHeadExtras,
  buildRobots,
  buildSitemap,
  normalizeSiteUrl,
} from '../src/lib/seo';

const dist = resolve(import.meta.dirname, '..', 'dist');
const siteUrl = normalizeSiteUrl(process.env.SITE_URL);
if (process.env.SITE_URL?.trim() && !siteUrl) {
  throw new Error(`SITE_URL "${process.env.SITE_URL}" is not a valid http(s) URL`);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!-- SEO:HEAD -->'))
  throw new Error('SEO:HEAD marker missing in index.html');

const url = (path: string) => (siteUrl ? siteUrl + (path === '/' ? '/' : path) : undefined);

const person = {
  '@type': 'Person',
  name: identity.name,
  description: 'AI Integration & Software Development',
  address: {
    '@type': 'PostalAddress',
    addressLocality: identity.location.city,
    addressCountry: 'DE',
  },
  sameAs: [identity.github],
  knowsAbout: ['AI integration', 'Software development', 'Cloud technologies'],
  ...(siteUrl ? { url: url('/') } : {}),
};

interface Page {
  path: string;
  title: string;
  description: string;
  jsonLd?: unknown;
  inSitemap: boolean;
}

const pages: Page[] = [
  {
    path: '/',
    title: de.meta.siteTitle,
    description: de.meta.siteDescription,
    inSitemap: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        {
          '@type': 'WebSite',
          name: identity.brand,
          inLanguage: ['de', 'en'],
          ...(siteUrl ? { url: url('/') } : {}),
        },
      ],
    },
  },
  ...projects.map((project): Page => ({
    path: PATHS.project(project.slug),
    title: fill(de.meta.projectTitle, { name: project.name }),
    description: project.content.de.summary,
    inSitemap: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      description: project.content.de.summary,
      inLanguage: 'de',
      keywords: project.technologies.join(', '),
      author: person,
      ...(siteUrl ? { url: url(PATHS.project(project.slug)) } : {}),
      ...(project.website ? { sameAs: project.website } : {}),
    },
  })),
  {
    path: PATHS.imprint,
    title: de.meta.imprintTitle,
    description: de.meta.imprintDescription,
    inSitemap: false,
  },
  {
    path: PATHS.privacy,
    title: de.meta.privacyTitle,
    description: de.meta.privacyDescription,
    inSitemap: false,
  },
];

for (const page of pages) {
  const html = applyMeta(template, page).replace(
    '<!-- SEO:HEAD -->',
    buildHeadExtras({
      siteUrl,
      path: page.path,
      ogImageAlt: `${identity.brand}: ${identity.name}`,
      jsonLd: page.jsonLd,
    }),
  );
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

await writeFile(join(dist, 'robots.txt'), buildRobots(siteUrl));
if (siteUrl) {
  await writeFile(
    join(dist, 'sitemap.xml'),
    buildSitemap(
      siteUrl,
      pages.filter((p) => p.inSitemap).map((p) => p.path),
    ),
  );
  console.log(
    `postbuild: ${pages.length} pages, sitemap.xml and robots.txt written for ${siteUrl}`,
  );
} else {
  console.warn(
    'postbuild: SITE_URL is not set, so sitemap.xml, canonical URLs and og:image URLs were skipped. ' +
      'Set SITE_URL (e.g. in Cloudflare Pages build variables) before going live.',
  );
  console.log(`postbuild: ${pages.length} pages written (no domain configured)`);
}
