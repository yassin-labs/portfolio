import { Container } from '@/components/Container';
import { Wordmark } from '@/components/Logo';
import { identity } from '@/data/site';
import { useI18n } from '@/i18n';
import { Link } from '@/lib/router';
import { PATHS } from '@/lib/routes';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <Wordmark />
          <p className="text-sm text-subtle">{t.footer.builtWith}</p>
          <p className="text-sm text-subtle">
            © {year} {identity.name}. {t.footer.rights}
          </p>
        </div>
        <nav aria-label={t.footer.legalNav}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <Link to={PATHS.imprint} className="text-muted hover:text-fg">
                {t.footer.imprint}
              </Link>
            </li>
            <li>
              <Link to={PATHS.privacy} className="text-muted hover:text-fg">
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-fg"
              >
                GitHub<span className="sr-only"> {t.external.newTab}</span>
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
