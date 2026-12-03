import { useI18n } from '@/i18n';
import type { ProjectStatus } from '@/data/types';

const dot: Record<ProjectStatus, string> = {
  live: 'bg-emerald-500',
  'in-development': 'bg-amber-500',
  archived: 'bg-slate-400',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useI18n();
  return (
    <span className="chip">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[status]}`} />
      {t.projects.status[status]}
    </span>
  );
}
