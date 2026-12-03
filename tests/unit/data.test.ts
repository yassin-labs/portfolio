import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contact } from '@/data/contact';
import { credentials } from '@/data/credentials';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';
import { LANGUAGES } from '@/i18n/types';

const isHttps = (url: string) => new URL(url).protocol === 'https:';

describe('projects', () => {
  it('have unique slugs and valid URLs', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of projects) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      if (p.website) expect(isHttps(p.website)).toBe(true);
      if (p.repository.visibility === 'public') expect(p.repository.url).toBeTruthy();
      if (p.repository.visibility === 'private') expect(p.repository.url).toBeUndefined();
    }
  });

  it('are complete in every language', () => {
    for (const p of projects) {
      for (const lang of LANGUAGES) {
        const c = p.content[lang];
        for (const field of [c.summary, c.problem, c.solution, c.architecture.intro]) {
          expect(field.trim().length).toBeGreaterThan(20);
        }
        expect(c.features.length).toBeGreaterThan(0);
        expect(c.challenges.length).toBeGreaterThan(0);
        expect(c.lessons.length).toBeGreaterThan(0);
        expect(c.architecture.layers.length).toBeGreaterThan(0);
      }
      const [d, e] = [p.content.de, p.content.en];
      expect(d.features).toHaveLength(e.features.length);
      expect(d.challenges).toHaveLength(e.challenges.length);
      expect(d.lessons).toHaveLength(e.lessons.length);
    }
  });

  it('only reference screenshots that exist in /public', () => {
    for (const p of projects)
      for (const s of p.screenshots) {
        expect(() => readFileSync(`public${s.src}`)).not.toThrow();
        expect(s.alt.de && s.alt.en).toBeTruthy();
      }
  });

  it('do not leak secrets or internal endpoints', () => {
    const text = JSON.stringify(projects);
    expect(text).not.toMatch(/postgres(ql)?:\/\//i);
    expect(text).not.toMatch(/api[_-]?key|secret|token|password/i);
  });
});

describe('credentials', () => {
  it('have unique ids, ISO dates and https verification links', () => {
    expect(new Set(credentials.map((c) => c.id)).size).toBe(credentials.length);
    for (const c of credentials) {
      expect(c.issued).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(isHttps(c.verificationUrl)).toBe(true);
      expect(c.type).toBe('course-completion-badge');
    }
  });
});

describe('skills and contact', () => {
  it('have matching item counts across languages', () => {
    for (const g of skillGroups) expect(g.items.de).toHaveLength(g.items.en.length);
  });
  it('only configure real contact channels', () => {
    expect(contact.github).toBe('https://github.com/yassin-labs');
    if (contact.email) expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    if (contact.linkedin) expect(isHttps(contact.linkedin)).toBe(true);
  });
});

describe('translations', () => {
  const keys = (obj: unknown, prefix = ''): string[] =>
    typeof obj === 'object' && obj !== null
      ? Object.entries(obj).flatMap(([k, v]) => keys(v, `${prefix}${k}.`))
      : [prefix];

  it('de and en have identical key structure', () => {
    expect(keys(en).sort()).toEqual(keys(de).sort());
  });

  it('no translated string is left empty (except the German translation note)', () => {
    const empty = (obj: unknown, path = ''): string[] =>
      typeof obj === 'string'
        ? obj.trim() === ''
          ? [path]
          : []
        : Object.entries(obj as object).flatMap(([k, v]) => empty(v, `${path}.${k}`));
    expect(empty(en)).toEqual([]);
    expect(empty(de)).toEqual(['.legal.translationNote']);
  });

  it('index.html defaults match the German meta', () => {
    const html = readFileSync('index.html', 'utf8').replace(/&amp;/g, '&');
    expect(html).toContain(de.meta.siteTitle);
    expect(html).toContain(de.meta.siteDescription);
  });
});
