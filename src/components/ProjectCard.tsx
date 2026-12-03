import { Bot, Globe, Layers, Lock, Workflow } from 'lucide-react';
import type { ComponentType } from 'react';
import { GithubIcon } from './BrandIcons';
import { ButtonLink } from './ButtonLink';
import { StatusBadge } from './StatusBadge';
import { ScreenshotFrame } from './ScreenshotFrame';
import type { Project, ProjectIcon } from '@/data/types';
import { useI18n } from '@/i18n';
import { PATHS } from '@/lib/routes';

const icons: Record<ProjectIcon, ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  platform: Layers,
  website: Globe,
  automation: Workflow,
  assistant: Bot,
};

/** Shown when a project has no screenshots yet. It is deliberately NOT a fake screenshot. */
function CardVisual({ project }: { project: Project }) {
  const Icon = icons[project.icon];
  return (
    <div
      aria-hidden="true"
      className="relative grid h-36 place-items-center overflow-hidden rounded-t-[inherit] border-b border-line bg-surface-2"
    >
      <div className="grid-backdrop absolute inset-0" />
      <div className="relative grid size-14 place-items-center rounded-2xl border border-line-strong bg-surface shadow-card">
        <Icon className="size-6 text-accent" aria-hidden={true} />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useI18n();
  const content = l(project.content);
  const headingId = `project-${project.slug}`;
  const cover = project.screenshots[0];
  const isPublic = project.repository.visibility === 'public';

  return (
    <article aria-labelledby={headingId} className="card card-interactive flex h-full flex-col">
      {cover ? <ScreenshotFrame shot={cover} /> : <CardVisual project={project} />}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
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
        <h3 id={headingId} className="mt-4 text-xl font-semibold tracking-tight">
          {project.name}
        </h3>
        <p className="mt-1 text-sm text-subtle">{content.categories.join(' · ')}</p>
        <p className="mt-3 text-muted">{content.summary}</p>
        <ul aria-label={t.caseStudy.technologies} className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <ButtonLink href={PATHS.project(project.slug)} variant="primary">
            {t.projects.readCaseStudy}
            <span className="sr-only">: {project.name}</span>
          </ButtonLink>
          {project.website && (
            <ButtonLink href={project.website} external>
              {t.projects.visitWebsite}
              <span className="sr-only">: {project.name}</span>
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}
