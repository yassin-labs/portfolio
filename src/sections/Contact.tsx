import { ArrowUpRight, Mail } from 'lucide-react';
import type { ComponentType } from 'react';
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { contact } from '@/data/contact';
import { useI18n } from '@/i18n';

interface Channel {
  id: string;
  label: string;
  text: string;
  href: string;
  external: boolean;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

export function Contact() {
  const { t } = useI18n();

  // Only channels that are actually configured are rendered: no empty or dead links.
  const channels: Channel[] = [
    {
      id: 'github',
      label: t.contact.github,
      text: t.contact.githubText,
      href: contact.github,
      external: true,
      icon: GithubIcon,
    },
  ];
  if (contact.email) {
    channels.push({
      id: 'email',
      label: t.contact.email,
      text: t.contact.emailText,
      href: `mailto:${contact.email}`,
      external: false,
      icon: Mail,
    });
  }
  if (contact.linkedin) {
    channels.push({
      id: 'linkedin',
      label: t.contact.linkedin,
      text: t.contact.linkedinText,
      href: contact.linkedin,
      external: true,
      icon: LinkedinIcon,
    });
  }

  return (
    <Section
      id="contact"
      eyebrow={t.contact.eyebrow}
      title={t.contact.title}
      intro={t.contact.intro}
    >
      <ul className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {channels.map((channel, index) => (
          <li key={channel.id}>
            <Reveal delay={index * 0.08} className="h-full">
              <a
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card card-interactive group flex h-full items-center gap-4 p-5"
              >
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface-2"
                >
                  <channel.icon className="size-5 text-accent" aria-hidden={true} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{channel.label}</span>
                  <span className="block text-sm text-muted">{channel.text}</span>
                </span>
                {channel.external && <span className="sr-only">{t.external.newTab}</span>}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
