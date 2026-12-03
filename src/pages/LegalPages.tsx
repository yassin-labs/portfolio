import { TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Container } from '@/components/Container';
import { legal, legalMissing } from '@/data/legal';
import { useI18n } from '@/i18n';
import { useDocumentMeta } from '@/lib/useDocumentMeta';

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="note" className="card mt-8 flex gap-3 border-amber-500/40 p-4 text-sm">
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-500" />
      <div className="text-muted">
        <p className="font-medium text-fg">{title}</p>
        {children}
      </div>
    </div>
  );
}

function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  const { t, lang } = useI18n();
  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {lang === 'en' && t.legal.translationNote && (
        <p className="mt-4 text-sm text-subtle">{t.legal.translationNote}</p>
      )}
      <Notice title={t.legal.draftTitle}>
        <p className="mt-1">{t.legal.draftText}</p>
      </Notice>
      {children}
    </Container>
  );
}

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[10rem_1fr]">
      <dt className="text-subtle">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export function ImprintPage() {
  const { t, lang } = useI18n();
  useDocumentMeta(t.meta.imprintTitle, t.meta.imprintDescription, lang);
  const copy = t.legal.imprint;
  const missing = legalMissing();
  return (
    <LegalShell title={copy.title}>
      {missing.length > 0 && (
        <Notice title={t.legal.missingTitle}>
          <p className="mt-1">{t.legal.missingText}</p>
          <ul className="mt-2 list-inside list-disc">
            {missing.includes('legal.address') && <li>{t.legal.missingAddress}</li>}
            {missing.includes('legal.email') && <li>{t.legal.missingEmail}</li>}
          </ul>
        </Notice>
      )}
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">{copy.sections.provider}</h2>
        <dl className="mt-4 space-y-2">
          <Field label="Name" value={legal.providerName} />
          <Field
            label={copy.address}
            value={
              legal.address ? (
                <address className="not-italic">
                  {legal.address.street}
                  <br />
                  {legal.address.postalCode} {legal.address.city}
                  <br />
                  {legal.address.country}
                </address>
              ) : (
                <span className="text-subtle">{t.legal.notProvided}</span>
              )
            }
          />
        </dl>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">{copy.sections.contact}</h2>
        <dl className="mt-4 space-y-2">
          <Field
            label={copy.email}
            value={
              legal.email ? (
                <a href={`mailto:${legal.email}`} className="underline underline-offset-4">
                  {legal.email}
                </a>
              ) : (
                <span className="text-subtle">{t.legal.notProvided}</span>
              )
            }
          />
          {legal.phone && <Field label={copy.phone} value={legal.phone} />}
        </dl>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">{copy.sections.content}</h2>
        <p className="mt-3 text-muted">{copy.contentText}</p>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">{copy.sections.links}</h2>
        <p className="mt-3 text-muted">{copy.linksText}</p>
      </section>
    </LegalShell>
  );
}

export function PrivacyPage() {
  const { t, lang } = useI18n();
  useDocumentMeta(t.meta.privacyTitle, t.meta.privacyDescription, lang);
  const copy = t.legal.privacy;
  return (
    <LegalShell title={copy.title}>
      {copy.sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
          <div className="mt-3 space-y-3 text-muted">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </LegalShell>
  );
}
