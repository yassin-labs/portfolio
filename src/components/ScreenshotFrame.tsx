import { useI18n } from '@/i18n';
import type { Screenshot } from '@/data/types';

/**
 * Displays an authentic screenshot stored in /public. Width/height are required so the layout
 * doesn't shift; images are lazy-loaded.
 */
export function ScreenshotFrame({
  shot,
  priority = false,
}: {
  shot: Screenshot;
  priority?: boolean;
}) {
  const { l } = useI18n();
  return (
    <figure className="card overflow-hidden">
      <img
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={l(shot.alt)}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-auto w-full"
      />
      {shot.caption && (
        <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
          {l(shot.caption)}
        </figcaption>
      )}
    </figure>
  );
}

export function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  if (shots.length === 0) return null;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {shots.map((shot, index) => (
        <ScreenshotFrame key={shot.src} shot={shot} priority={index === 0} />
      ))}
    </div>
  );
}
