import { BadgeCheck } from 'lucide-react';
import { ButtonLink } from './ButtonLink';
import type { Credential } from '@/data/types';
import { useI18n } from '@/i18n';
import { formatDate } from '@/lib/format';

export function CredentialCard({ credential }: { credential: Credential }) {
  const { t, lang } = useI18n();
  const headingId = `credential-${credential.id}`;
  return (
    <article aria-labelledby={headingId} className="card card-interactive flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-4">
        <div
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface-2"
        >
          <BadgeCheck className="size-5 text-accent" />
        </div>
        <span className="chip">{t.credentials.types[credential.type]}</span>
      </div>
      <h3 id={headingId} className="mt-5 text-lg font-semibold tracking-tight">
        {credential.name}
      </h3>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        <dt className="text-subtle">{t.credentials.issuer}</dt>
        <dd>{credential.issuer}</dd>
        <dt className="text-subtle">{t.credentials.issued}</dt>
        <dd>
          <time dateTime={credential.issued}>{formatDate(credential.issued, lang)}</time>
        </dd>
      </dl>
      <div className="mt-auto pt-6">
        <ButtonLink href={credential.verificationUrl} external>
          {t.credentials.verify}
          <span className="sr-only">: {credential.name}</span>
        </ButtonLink>
      </div>
    </article>
  );
}
