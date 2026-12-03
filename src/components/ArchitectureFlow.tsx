import type { ProjectContent } from '@/data/types';

/** Vertical layer list with a connecting line: a readable alternative to a dense diagram. */
export function ArchitectureFlow({
  architecture,
}: {
  architecture: ProjectContent['architecture'];
}) {
  return (
    <div>
      <p className="max-w-2xl text-muted">{architecture.intro}</p>
      <ol className="mt-8 space-y-0">
        {architecture.layers.map((layer, index) => (
          <li key={layer.title} className="relative flex gap-5 pb-6 last:pb-0">
            {index < architecture.layers.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-10 bottom-0 left-[1.1rem] w-px bg-line-strong"
              />
            )}
            <span
              aria-hidden="true"
              className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-line-strong bg-surface font-mono text-xs text-accent"
            >
              {index + 1}
            </span>
            <div className="card min-w-0 flex-1 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold tracking-tight">{layer.title}</h3>
                {layer.tech && <p className="font-mono text-xs text-subtle">{layer.tech}</p>}
              </div>
              <p className="mt-2 text-sm text-muted">{layer.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
