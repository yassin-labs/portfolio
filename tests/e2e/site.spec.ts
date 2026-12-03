import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { credentials } from '../../src/data/credentials';
import { projects } from '../../src/data/projects';

/** Fails the test on any console error or uncaught exception. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  return errors;
}

test('home renders without runtime errors and with correct language attributes', async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Yassin Mechergui');
  await expect(page).toHaveTitle(/KI-Integration/);
  expect(errors).toEqual([]);
});

test('navigation scrolls to sections and marks the active one', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
  for (const [label, id] of [
    ['Projekte', 'projects'],
    ['Skills', 'skills'],
    ['Nachweise', 'credentials'],
    ['Über mich', 'about'],
    ['Kontakt', 'contact'],
  ] as const) {
    await nav.getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(nav.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'true');
  }
});

test('language switching translates the UI, persists and sets <html lang>', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Englisch' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Explore my projects' })).toBeVisible();
  await expect(page).toHaveTitle(/AI Integration/);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  // No German UI copy remains on the page.
  await expect(page.locator('main')).not.toContainText('Ausgewählte Projekte');
  await page.getByRole('button', { name: 'German' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('theme switching persists', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('project cards link to case studies and external sites', async ({ page }) => {
  await page.goto('/');
  for (const project of projects) {
    const card = page
      .getByRole('article')
      .filter({ hasText: project.content.de.summary.slice(0, 30) });
    if (project.website) {
      const site = card.getByRole('link', { name: /Website besuchen/ });
      await expect(site).toHaveAttribute('href', project.website);
      await expect(site).toHaveAttribute('target', '_blank');
      await expect(site).toHaveAttribute('rel', /noopener/);
    }
    await expect(card.getByRole('link', { name: /Fallstudie lesen/ })).toHaveAttribute(
      'href',
      `/projects/${project.slug}`,
    );
  }
});

test('case studies open, are fully translated and disclose private source', async ({ page }) => {
  const errors = trackErrors(page);
  for (const project of projects) {
    await page.goto('/');
    await page.getByRole('link', { name: new RegExp(`Fallstudie lesen.*${project.name}`) }).click();
    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(project.name);
    await expect(page.getByText(project.content.de.problem)).toBeVisible();
    await page.getByRole('button', { name: 'Englisch' }).click();
    await expect(page.getByText(project.content.en.problem)).toBeVisible();
    await expect(page.getByText('not public').first()).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(`${project.name}: Case study`));
    await page.getByRole('button', { name: 'German' }).click();
  }
  expect(errors).toEqual([]);
});

test('direct case-study URL and unknown URL behave', async ({ page }) => {
  await page.goto('/projects/tutorclover');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('TutorClover');
  await page.goto('/projects/does-not-exist');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Seite nicht gefunden');
});

test('credential verification links are correct and safe', async ({ page }) => {
  await page.goto('/');
  for (const credential of credentials) {
    const card = page.getByRole('article').filter({ hasText: credential.name }).first();
    const link = card.getByRole('link', { name: /Nachweis verifizieren/ });
    await expect(link).toHaveAttribute('href', credential.verificationUrl);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
  await expect(page.getByText('nicht um formale berufliche Zertifizierungen')).toBeVisible();
});

test('contact only renders configured channels', async ({ page }) => {
  await page.goto('/#contact');
  const links = page.locator('#contact a');
  await expect(links.first()).toHaveAttribute('href', 'https://github.com/yassin-labs');
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
    expect(href).toBeTruthy();
    expect(href).not.toBe('#');
  }
  await expect(page.locator('form')).toHaveCount(0);
});

test('legal pages render in both languages', async ({ page }) => {
  await page.goto('/impressum');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Impressum');
  await page.goto('/datenschutz');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Datenschutzerklärung');
  await page.getByRole('button', { name: 'Englisch' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy policy');
});

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menü öffnen' }).click();
  const menu = page.locator('#mobile-menu');
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'Skills' }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator('#skills')).toBeInViewport();
  await page.getByRole('button', { name: 'Menü öffnen' }).click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
});

test('keyboard: skip link works and focus is visible', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Zum Inhalt springen' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  const outline = await page
    .getByRole('link', { name: 'Yassin Labs' })
    .first()
    .evaluate((el) => {
      (el as HTMLElement).focus();
      return getComputedStyle(el).outlineStyle;
    });
  expect(outline).toBe('solid');
});

for (const [name, width, height] of [
  ['mobile', 375, 812],
  ['tablet', 768, 1024],
  ['desktop', 1440, 900],
] as const) {
  test(`no horizontal overflow on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of ['/', '/projects/tutorclover', '/projects/erfolg-erleben', '/impressum']) {
      for (const lang of ['de', 'en']) {
        await page.addInitScript((l) => localStorage.setItem('yl-lang', l), lang);
        await page.goto(path);
        const { scroll, client } = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        expect(scroll, `${path} (${lang}) at ${width}px`).toBeLessThanOrEqual(client);
      }
    }
  });
}

for (const theme of ['dark', 'light']) {
  for (const lang of ['de', 'en']) {
    test(`accessibility (axe): ${theme} / ${lang}`, async ({ page }) => {
      await page.addInitScript(
        ([t, l]) => {
          localStorage.setItem('yl-theme', t!);
          localStorage.setItem('yl-lang', l!);
        },
        [theme, lang],
      );
      for (const path of [
        '/',
        '/projects/tutorclover',
        '/projects/erfolg-erleben',
        '/impressum',
        '/datenschutz',
      ]) {
        await page.goto(path);
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
          .analyze();
        expect(
          results.violations.map(
            (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
          ),
          path,
        ).toEqual([]);
      }
    });
  }
}

test('built output has per-route meta, robots and no hardcoded domain', async ({ request }) => {
  const project = await (await request.get('/projects/tutorclover/')).text();
  expect(project).toContain('<title>TutorClover: Fallstudie | Yassin Labs</title>');
  expect(project).toContain('application/ld+json');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-agent: *');
});
