import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { GithubIcon } from '@/components/BrandIcons';
import { ArchitectureFlow } from '@/components/ArchitectureFlow';
import { ButtonLink } from '@/components/ButtonLink';
import { Container } from '@/components/Container';
import { Reveal } from '@/components/Reveal';
import { ScreenshotGallery } from '@/components/ScreenshotFrame';
import { StatusBadge } from '@/components/StatusBadge';
import { projects, getProject } from '@/data/projects';
import { useI18n } from '@/i18n';
import { fill } from '@/lib/format';
import { Link } from '@/lib/router';
import { PATHS } from '@/lib/routes';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="py-8 sm:py-10">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        <div className="mt-5">{children}</div>
      </section>
    </Reveal>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { t, l, lang } = useI18n();
  const project = getProject(slug);
  const content = project ? l(project.content) : null;
  useDocumentMeta(
    project && content ? fill(t.meta.projectTitle, { name: project.name }) : t.meta.notFoundTitle,
    content?.summary ?? t.meta.siteDescription,
    lang,
  );

  if (!project || !content) return <NotFoundPage />;

  const isPublic = project.repository.visibility === 'public';
  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];

  return (
    <article className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <Container>
        <Link
          to="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t.caseStudy.back}
        </Link>

        <header className="mt-6 max-w-3xl">
          <p className="eyebrow">{content.categories.join(' · ')}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{content.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            <span className="chip">
              {isPublic ? (
                <GithubIcon className="size-3.5" />
              ) : (
                <Lock aria-hidden="true" className="size-3.5" />
              )}
              {isPublic ? t.projects.sourcePublic : t.projects.sourcePrivate}
            </span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.website && (
              <ButtonLink href={project.website} external variant="primary">
                {t.caseStudy.website}
              </ButtonLink>
            )}
            {isPublic && project.repository.url && (
              <ButtonLink
                href={project.repository.url}
                external
                icon={<GithubIcon className="size-4" />}
              >
                {t.caseStudy.repositoryPublic}
              </ButtonLink>
            )}
          </div>
        </header>

        {content.disclosure && (
          <Reveal>
            <aside
              className="card mt-10 flex max-w-3xl gap-3 p-4 text-sm text-muted"
              aria-label={t.caseStudy.repository}
            >
              <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <p>{content.disclosure}</p>
            </aside>
          </Reveal>
        )}

        {project.screenshots.length > 0 && (
          <div className="mt-12">
            <h2 className="sr-only">{t.caseStudy.screenshots}</h2>
            <ScreenshotGallery shots={project.screenshots} />
          </div>
        )}

        <div className="mt-6 divide-y divide-line">
          <Block title={t.caseStudy.problem}>
            <p className="max-w-3xl text-muted">{content.problem}</p>
          </Block>
          <Block title={t.caseStudy.solution}>
            <p className="max-w-3xl text-muted">{content.solution}</p>
          </Block>
          <Block title={t.caseStudy.features}>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {content.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-muted">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </Block>
          {content.businessProblems && (
            <Block title={t.caseStudy.businessProblems}>
              <ul className="grid gap-4 md:grid-cols-2">
                {content.businessProblems.map((item) => (
                  <li key={item.problem} className="card p-5">
                    <p className="text-sm text-subtle">{t.caseStudy.problemShort}</p>
                    <p className="mt-1 font-medium">{item.problem}</p>
                    <p className="mt-4 text-sm text-subtle">{t.caseStudy.solutionShort}</p>
                    <p className="mt-1 text-muted">{item.solution}</p>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {content.experience && (
            <Block title={t.caseStudy.experience}>
              <ul className="flex flex-wrap gap-2">
                {content.experience.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          <Block title={t.caseStudy.architecture}>
            <ArchitectureFlow architecture={content.architecture} />
          </Block>
          <Block title={t.caseStudy.challenges}>
            <ul className="grid gap-4 md:grid-cols-2">
              {content.challenges.map((challenge) => (
                <li key={challenge.title} className="card p-5">
                  <h3 className="font-semibold tracking-tight">{challenge.title}</h3>
                  <p className="mt-2 text-sm text-muted">{challenge.text}</p>
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t.caseStudy.lessons}>
            <ul className="max-w-3xl space-y-3">
              {content.lessons.map((lesson) => (
                <li key={lesson} className="flex gap-3 text-muted">
                  <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                  {lesson}
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t.caseStudy.technologies}>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        {next && next.slug !== project.slug && (
          <nav aria-label={t.projects.title} className="mt-10 border-t border-line pt-8">
            <Link
              to={PATHS.project(next.slug)}
              className="card card-interactive group flex items-center justify-between gap-4 p-5"
            >
              <span>
                <span className="block text-sm text-subtle">{t.projects.eyebrow}</span>
                <span className="block text-lg font-semibold tracking-tight">{next.name}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 text-accent transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </nav>
        )}
      </Container>
    </article>
  );
}
