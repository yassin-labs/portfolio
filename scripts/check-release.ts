/**
 * Pre-deployment checklist. Prints what is still missing before the site should be made public.
 * Exits with code 1 if a blocking item is missing. Run with `pnpm check:release`.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { contact } from '../src/data/contact';
import { legal } from '../src/data/legal';
import { projects } from '../src/data/projects';
import { normalizeSiteUrl } from '../src/lib/seo';

interface Item {
  blocking: boolean;
  ok: boolean;
  label: string;
}

const publicDir = resolve(import.meta.dirname, '..', 'public');

const items: Item[] = [
  { blocking: true, ok: !!legal.address, label: 'Impressum: postal address (src/data/legal.ts)' },
  { blocking: true, ok: !!legal.email, label: 'Impressum: email address (src/data/legal.ts)' },
  {
    blocking: true,
    ok: !!normalizeSiteUrl(process.env.SITE_URL),
    label: 'SITE_URL environment variable (sitemap, canonical and Open Graph URLs)',
  },
  { blocking: false, ok: !!contact.email, label: 'Contact: email address (src/data/contact.ts)' },
  {
    blocking: false,
    ok: !!contact.linkedin,
    label: 'Contact: LinkedIn profile (src/data/contact.ts)',
  },
  ...projects.map((p): Item => ({
    blocking: false,
    ok: p.screenshots.length > 0 && p.screenshots.every((s) => existsSync(join(s.src))),
    label: `Project "${p.name}": authentic screenshots (src/data/projects/${p.slug}.ts)`,
  })),
  {
    blocking: false,
    ok: false,
    label: 'Legal texts (Impressum, privacy policy) reviewed by a qualified person',
  },
];

function join(src: string) {
  return resolve(publicDir, src.replace(/^\//, ''));
}

for (const item of items) {
  const mark = item.ok ? '✔' : item.blocking ? '✘' : '•';
  console.log(
    `${mark} ${item.label}${item.ok ? '' : item.blocking ? '  [required]' : '  [recommended]'}`,
  );
}
const blocking = items.filter((i) => i.blocking && !i.ok);
console.log(
  blocking.length
    ? `\n${blocking.length} required item(s) missing. Do not publish yet.`
    : '\nAll required items are set.',
);
process.exit(blocking.length ? 1 : 0);
