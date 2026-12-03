import { CredentialCard } from '@/components/CredentialCard';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { credentials } from '@/data/credentials';
import { useI18n } from '@/i18n';

export function Credentials() {
  const { t } = useI18n();
  if (credentials.length === 0) return null;
  return (
    <Section
      id="credentials"
      eyebrow={t.credentials.eyebrow}
      title={t.credentials.title}
      intro={t.credentials.intro}
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {credentials.map((credential, index) => (
          <li key={credential.id}>
            <Reveal delay={index * 0.08} className="h-full">
              <CredentialCard credential={credential} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
