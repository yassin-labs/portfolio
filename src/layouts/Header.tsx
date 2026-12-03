import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GithubIcon } from '@/components/BrandIcons';
import { Container } from '@/components/Container';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Wordmark } from '@/components/Logo';
import { ThemeToggle, iconButton } from '@/components/ThemeToggle';
import { identity, SECTION_IDS, type SectionId } from '@/data/site';
import { useI18n } from '@/i18n';
import { Link, useRouter } from '@/lib/router';
import { useActiveSection } from '@/lib/useActiveSection';

export function Header() {
  const { t } = useI18n();
  const { route } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = route.name === 'home';
  const observed = useActiveSection(SECTION_IDS, onHome);
  // Case-study pages belong to "Projects".
  const active: SectionId | null =
    route.name === 'project' ? 'projects' : (observed as SectionId | null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = SECTION_IDS.map((id) => ({
    id,
    label: t.nav[id],
    href: id === 'home' ? '/' : `/#${id}`,
  }));

  const linkClass = (id: SectionId) =>
    `relative rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
      active === id ? 'text-fg' : 'text-muted hover:text-fg'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-line bg-bg/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link to="/" className="rounded-lg" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label={t.nav.main} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.id}
              to={link.href}
              className={linkClass(link.id)}
              aria-current={active === link.id ? 'true' : undefined}
            >
              {link.label}
              {active === link.id && (
                <span aria-hidden="true" className="absolute inset-x-3 -bottom-px h-px bg-accent" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconButton} hidden sm:inline-grid`}
            aria-label={`${t.nav.github} ${t.external.newTab}`}
          >
            <GithubIcon className="size-[1.15rem]" />
          </a>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className={`${iconButton} lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.main}
          className="border-t border-line bg-bg lg:hidden"
        >
          <Container className="flex flex-col py-3">
            {links.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`flex min-h-12 items-center rounded-lg px-2 text-base ${
                  active === link.id ? 'font-medium text-fg' : 'text-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-2 rounded-lg px-2 text-base text-muted sm:hidden"
            >
              <GithubIcon className="size-4" />
              GitHub
              <span className="sr-only">{t.external.newTab}</span>
            </a>
          </Container>
        </nav>
      )}
    </header>
  );
}
