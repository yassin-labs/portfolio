import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useI18n } from '@/i18n';
import { Link } from '@/lib/router';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-200';
const variants: Record<Variant, string> = {
  primary: 'bg-accent-solid text-white shadow-sm hover:bg-accent-solid-hover',
  secondary: 'border border-line-strong bg-surface text-fg hover:bg-surface-2',
  ghost: 'text-muted hover:text-fg',
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Opens in a new tab with an accessible hint. */
  external?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = 'secondary',
  external = false,
  icon,
  className = '',
}: ButtonLinkProps) {
  const { t } = useI18n();
  const classes = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {children}
        <span className="sr-only">{t.external.newTab}</span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    );
  }
  return (
    <Link to={href} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
