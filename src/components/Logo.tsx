/** Yassin Labs mark: a "Y" drawn as three connected nodes (inputs merging into one system). */
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="15" className="fill-surface-2" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="14"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".16"
        strokeWidth="2"
      />
      <path
        d="M18 17 L32 34 L46 17 M32 34 V50"
        fill="none"
        className="stroke-accent"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [18, 17],
        [46, 17],
        [32, 50],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="4"
          className="fill-surface-2 stroke-accent"
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5 text-[0.95rem] leading-none tracking-tight">
      <LogoMark />
      <span>
        <span className="font-semibold">Yassin</span>
        <span className="ml-1 font-normal text-muted">Labs</span>
      </span>
    </span>
  );
}
