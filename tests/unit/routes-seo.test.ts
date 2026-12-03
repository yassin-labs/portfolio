import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { formatDate } from '@/lib/format';
import { parseRoute } from '@/lib/routes';
import { applyMeta, buildHeadExtras, buildRobots, buildSitemap, normalizeSiteUrl } from '@/lib/seo';

describe('parseRoute', () => {
  it('maps paths to routes', () => {
    expect(parseRoute('/')).toEqual({ name: 'home' });
    expect(parseRoute('/projects/tutorclover/')).toEqual({ name: 'project', slug: 'tutorclover' });
    expect(parseRoute('/impressum')).toEqual({ name: 'imprint' });
    expect(parseRoute('/datenschutz')).toEqual({ name: 'privacy' });
    expect(parseRoute('/nope')).toEqual({ name: 'notFound' });
    expect(parseRoute('/projects/../x')).toEqual({ name: 'notFound' });
  });
});

describe('seo helpers', () => {
  it('normalizes the site URL and never invents one', () => {
    expect(normalizeSiteUrl(undefined)).toBeNull();
    expect(normalizeSiteUrl('  ')).toBeNull();
    expect(normalizeSiteUrl('ftp://x.dev')).toBeNull();
    expect(normalizeSiteUrl('not a url')).toBeNull();
    expect(normalizeSiteUrl('https://example.dev/')).toBe('https://example.dev');
  });

  it('omits URL-based tags without a domain, includes them with one', () => {
    const base = { path: '/projects/a', ogImageAlt: 'alt' };
    expect(buildHeadExtras({ ...base, siteUrl: null })).not.toContain('canonical');
    const withUrl = buildHeadExtras({ ...base, siteUrl: 'https://example.dev' });
    expect(withUrl).toContain('href="https://example.dev/projects/a"');
    expect(withUrl).toContain('https://example.dev/og-image.png');
  });

  it('escapes JSON-LD', () => {
    const out = buildHeadExtras({
      siteUrl: null,
      path: '/',
      ogImageAlt: '',
      jsonLd: { a: '</script>' },
    });
    expect(out).not.toContain('</script><');
    expect(out).toContain('\\u003c/script>');
  });

  it('builds sitemap and robots', () => {
    expect(buildSitemap('https://e.dev', ['/', '/projects/a'])).toContain(
      '<loc>https://e.dev/projects/a</loc>',
    );
    expect(buildRobots(null)).not.toContain('Sitemap');
    expect(buildRobots('https://e.dev')).toContain('Sitemap: https://e.dev/sitemap.xml');
  });

  it('applyMeta rewrites the real index.html template', () => {
    const html = applyMeta(readFileSync('index.html', 'utf8'), {
      title: 'A & B',
      description: 'Desc "q"',
    });
    expect(html).toContain('<title>A &amp; B</title>');
    expect(html).toContain('content="Desc &quot;q&quot;"');
    expect(html).toContain('<!-- SEO:HEAD -->');
  });
});

describe('formatDate', () => {
  it('formats ISO dates per language, timezone independent', () => {
    expect(formatDate('2026-12-03', 'de')).toBe('3. Dezember 2026');
    expect(formatDate('2026-12-02', 'en')).toBe('December 2, 2026');
  });
});
