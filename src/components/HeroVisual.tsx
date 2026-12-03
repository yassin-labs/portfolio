import { Database, LayoutTemplate, Server, Sparkles } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';
import { useI18n } from '@/i18n';

type IconType = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

function Node({ icon: Icon, label, tech }: { icon: IconType; label: string; tech: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 py-3 shadow-card">
      <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-2">
        <Icon className="size-[1.1rem] text-accent" aria-hidden={true} />
      </div>
      <div className="min-w-0">
        <p className="text-sm leading-tight font-medium">{label}</p>
        <p className="truncate font-mono text-xs text-subtle">{tech}</p>
      </div>
    </div>
  );
}

const Connector = ({ children }: { children: ReactNode }) => (
  <div aria-hidden="true" className="relative h-8 w-full">
    {children}
  </div>
);

/**
 * A simplified application stack. It illustrates the kind of systems I build: it is a diagram,
 * not a claim about any specific metric, and it carries no invented data.
 */
export function HeroVisual() {
  const { t } = useI18n();
  const n = t.hero.visualNodes;
  return (
    <div
      role="img"
      aria-label={t.hero.visualLabel}
      className="card relative mx-auto w-full max-w-md overflow-hidden p-5 sm:p-6"
    >
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="relative">
        <Node icon={LayoutTemplate} label={n.interface} tech="React · TypeScript" />
        <Connector>
          <svg viewBox="0 0 2 32" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M1 0 V32"
              className="flow-line stroke-accent"
              strokeWidth="1.5"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Connector>
        <Node icon={Server} label={n.api} tech="REST · Cloudflare Workers" />
        <Connector>
          <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M50 0 V12 M25 12 H75 M25 12 V32 M75 12 V32"
              className="flow-line stroke-accent"
              strokeWidth="1.5"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Connector>
        <div className="grid grid-cols-2 gap-3">
          <Node icon={Database} label={n.data} tech="PostgreSQL" />
          <Node icon={Sparkles} label={n.ai} tech={n.aiTech} />
        </div>
      </div>
    </div>
  );
}
