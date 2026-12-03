import { MapPin } from 'lucide-react';
import * as m from 'motion/react-m';
import { useReducedMotion } from 'motion/react';
import { GithubIcon } from '@/components/BrandIcons';
import { ButtonLink } from '@/components/ButtonLink';
import { Container } from '@/components/Container';
import { HeroVisual } from '@/components/HeroVisual';
import { identity } from '@/data/site';
import { useI18n } from '@/i18n';

const WORKING_WITH = ['Claude Code', 'React', 'TypeScript', 'Cloudflare'];

export function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" aria-labelledby="hero-title" className="pt-8 pb-12 sm:pt-16 sm:pb-16">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <m.p {...enter(0)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{t.hero.eyebrow}</span>
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted normal-case">
              <MapPin aria-hidden="true" className="size-3.5" />
              {t.hero.location}
            </span>
          </m.p>
          <m.h1
            {...enter(0.05)}
            id="hero-title"
            className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {t.hero.name}
          </m.h1>
          <m.p
            {...enter(0.1)}
            className="mt-3 bg-linear-to-r from-accent to-fg bg-clip-text text-xl font-medium text-transparent sm:text-2xl"
          >
            {t.hero.headline}
          </m.p>
          <m.p {...enter(0.15)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {t.hero.text}
          </m.p>
          <m.div {...enter(0.2)} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#projects" variant="primary">
              {t.hero.ctaProjects}
            </ButtonLink>
            <ButtonLink href={identity.github} external icon={<GithubIcon className="size-4" />}>
              {t.hero.ctaGithub}
            </ButtonLink>
          </m.div>
          <m.div {...enter(0.25)} className="mt-10">
            <p className="text-sm text-subtle">{t.hero.workingWith}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {WORKING_WITH.map((name) => (
                <li key={name} className="chip">
                  {name}
                </li>
              ))}
            </ul>
          </m.div>
        </div>
        <m.div {...enter(0.2)}>
          <HeroVisual />
        </m.div>
      </Container>
    </section>
  );
}
