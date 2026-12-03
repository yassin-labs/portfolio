import { useEffect, useRef, type ReactNode } from 'react';
import { useI18n } from '@/i18n';
import { useRouter } from '@/lib/router';
import { Footer } from './Footer';
import { Header } from './Header';

export function SiteLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { route } = useRouter();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  // Move focus to the page content after client-side page changes (keyboard / screen reader users).
  const routeKey = route.name === 'project' ? `project:${route.slug}` : route.name;
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [routeKey]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-accent-solid px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
          mainRef.current?.scrollIntoView();
        }}
      >
        {t.nav.skipToContent}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
