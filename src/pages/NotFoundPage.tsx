import { ButtonLink } from '@/components/ButtonLink';
import { Container } from '@/components/Container';
import { useI18n } from '@/i18n';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

export function NotFoundPage() {
  const { t, lang } = useI18n();
  useDocumentMeta(t.meta.notFoundTitle, t.meta.siteDescription, lang);
  return (
    <Container className="py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-4 text-muted">{t.notFound.text}</p>
      <div className="mt-8">
        <ButtonLink href="/" variant="primary">
          {t.notFound.back}
        </ButtonLink>
      </div>
    </Container>
  );
}
