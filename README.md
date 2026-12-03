# Yassin Labs: Portfolio

Personal portfolio of **Yassin Mechergui** (Yassin Labs, Dortmund, Germany): AI integration and software development. A static, bilingual (German default / English) single-page site with project case studies and course credentials.

- No backend, database, analytics, cookies, external fonts or paid services.
- Dark mode by default, full light mode, reduced-motion support.
- Deployable as a static site to Cloudflare Pages.

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · Motion (LazyMotion) · Lucide icons · pnpm · Vitest · Playwright (+ axe-core) · ESLint · Prettier

Fonts (Geist, Geist Mono) are bundled locally via Fontsource; nothing is fetched from third parties at runtime.

## Local development

Requires Node 20+ and pnpm 10.

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

## Build

```bash
pnpm build        # type-check, Vite build, per-route HTML + robots.txt (+ sitemap.xml)
pnpm preview      # serve ./dist locally
```

`SITE_URL` (production URL, no trailing slash) is read **at build time**. Without it the build still succeeds, but `sitemap.xml`, canonical URLs and `og:image` URLs are skipped and a warning is printed. No domain is hardcoded.

```bash
SITE_URL=https://your-domain.example pnpm build
```

## Testing and quality checks

```bash
pnpm typecheck     # tsc, strict
pnpm lint          # ESLint (incl. jsx-a11y)
pnpm format:check  # Prettier
pnpm test          # Vitest: data integrity, translation parity, routing, SEO helpers
pnpm test:e2e      # builds, then Playwright: navigation, language/theme switching,
                   # project + credential links, responsive overflow (375/768/1440),
                   # axe accessibility (dark/light × de/en), runtime errors
pnpm check         # typecheck + lint + format + unit tests
```

The e2e browser must match Playwright's version: `@playwright/test` is pinned to `1.63.0`. CI (`.github/workflows/ci.yml`) runs every check above plus the production build.

## Project structure

```
src/
  components/   reusable UI (cards, buttons, logo, screenshots, hero visual)
  layouts/      header, footer, page shell
  sections/     home page sections (hero, projects, skills, credentials, about, contact)
  pages/        routes: home, case study, legal pages, 404
  data/         ALL content data: projects/, credentials.ts, skills.ts, contact.ts, legal.ts, site.ts
  i18n/         de.ts (source of truth for the type), en.ts, provider
  lib/          router, theme, SEO helpers, formatting
  styles/       Tailwind + design tokens (both themes)
scripts/        postbuild (per-route HTML, sitemap, robots), check-release, generate-assets
tests/          unit/ (Vitest) and e2e/ (Playwright)
public/         favicon, OG image, _headers (security headers + CSP), theme-init.js
```

UI strings live in `src/i18n/de.ts` and `en.ts`; `en.ts` is type-checked against `de.ts`, so a missing key fails the build. Case-study text is stored next to each project as `Localized<T>` (`{ de, en }`), so a missing language is a compile error.

## Adding a project

1. Copy `src/data/projects/erfolg-erleben.ts` to a new file and fill in both languages.
2. Register it in `src/data/projects/index.ts` (one import, one array entry).

That's it: the card, case-study page (`/projects/<slug>`), sitemap entry and structured data are generated from the data. Only add real, finished projects; nothing renders a placeholder card.

### Screenshots

Use only authentic screenshots. Put optimized files (WebP/PNG) in `public/screenshots/` and add them to the project's `screenshots` array:

```ts
screenshots: [
  { src: '/screenshots/tutorclover-dashboard.webp', width: 1600, height: 1000,
    alt: { de: '…', en: '…' }, caption: { de: '…', en: '…' } },
],
```

Width/height are required (prevents layout shift); images are lazy-loaded. Unit tests fail if a referenced file doesn't exist. Do not show real customer data.

## Adding a credential

Add an entry to `src/data/credentials.ts` (`id`, `name`, `issuer`, `type`, ISO `issued`, `verificationUrl`). Use `course-completion-badge` for course badges; do not label them as formal certifications.

## Contact details and legal pages

- `src/data/contact.ts`: set `email` and/or `linkedin`; channels that are `null` are never rendered.
- `src/data/legal.ts`: address and email for the Impressum. The legal pages are **drafts that have not been legally reviewed**.

Run the pre-deployment checklist:

```bash
pnpm check:release
```

## Deploying to Cloudflare Pages

Nothing is deployed automatically. When ready, in the Cloudflare dashboard create a Pages project from this repository (or use direct upload):

| Setting                | Value                                          |
| ---------------------- | ---------------------------------------------- |
| Build command          | `pnpm build`                                   |
| Build output directory | `dist`                                         |
| Environment variable   | `SITE_URL` = your final URL (e.g. `https://…`) |
| Node version           | 22 (set `NODE_VERSION=22` if needed)           |

`public/_headers` adds security headers and a strict Content-Security-Policy. The build emits `dist/projects/<slug>/index.html` per project; unknown URLs fall back to the SPA, which shows a 404 view (no `404.html` is emitted on purpose, so Pages keeps SPA fallback behavior).

## Regenerating brand assets

`pnpm assets` re-renders `favicon-32.png`, `apple-touch-icon.png` and `og-image.png` from the logo mark (uses the installed Playwright Chromium).

## Privacy and content notes

- No analytics, tracking, advertising or cookies. Language and theme are stored in `localStorage` only.
- The repository is public: never commit secrets, customer data or proprietary source code. TutorClover's source stays private; its case study stays at a deliberately high level.
