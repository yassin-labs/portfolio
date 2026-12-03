/**
 * Pure SEO helpers (no DOM), shared by the build script and unit tests.
 * The production domain is never hardcoded: it comes from the SITE_URL environment variable.
 */

/** Returns a normalized absolute site URL without trailing slash, or null if unset/invalid. */
export function normalizeSiteUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return (url.origin + url.pathname).replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Replaces the content of an existing <meta> tag, matched by its name/property attribute. */
function replaceMeta(
  html: string,
  attr: 'name' | 'property',
  key: string,
  content: string,
): string {
  const pattern = new RegExp(`<meta\\s+${attr}="${escapeRegExp(key)}"\\s+content="[^"]*"\\s*/?>`);
  if (!pattern.test(html)) throw new Error(`meta ${attr}="${key}" not found in template`);
  return html.replace(pattern, `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`);
}

export function applyMeta(html: string, meta: { title: string; description: string }): string {
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  out = replaceMeta(out, 'name', 'description', meta.description);
  out = replaceMeta(out, 'property', 'og:title', meta.title);
  out = replaceMeta(out, 'property', 'og:description', meta.description);
  out = replaceMeta(out, 'name', 'twitter:title', meta.title);
  out = replaceMeta(out, 'name', 'twitter:description', meta.description);
  return out;
}

/** JSON for use inside <script type="application/ld+json">; `<` is escaped to prevent early close. */
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export interface HeadExtrasInput {
  siteUrl: string | null;
  path: string;
  ogImageAlt: string;
  jsonLd?: unknown;
}

/** Markup injected at the `<!-- SEO:HEAD -->` marker. URL-based tags only appear when SITE_URL is set. */
export function buildHeadExtras({ siteUrl, path, ogImageAlt, jsonLd }: HeadExtrasInput): string {
  const lines: string[] = [];
  if (siteUrl) {
    const url = siteUrl + (path === '/' ? '/' : path);
    const image = `${siteUrl}/og-image.png`;
    lines.push(
      `<link rel="canonical" href="${escapeHtml(url)}" />`,
      `<meta property="og:url" content="${escapeHtml(url)}" />`,
      `<meta property="og:image" content="${escapeHtml(image)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
      `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    );
  }
  if (jsonLd) {
    lines.push(`<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`);
  }
  return lines.join('\n    ');
}

export function buildSitemap(siteUrl: string, paths: string[]): string {
  const urls = paths
    .map((path) => `  <url><loc>${escapeHtml(siteUrl + (path === '/' ? '/' : path))}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots(siteUrl: string | null): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (siteUrl) lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
  return lines.join('\n') + '\n';
}
