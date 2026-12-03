import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/i18n';
import { useTheme } from '@/lib/theme';

export const iconButton =
  'inline-grid size-10 place-items-center sm:size-11 rounded-xl text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      className={iconButton}
      aria-label={isDark ? t.controls.switchToLight : t.controls.switchToDark}
      data-testid="theme-toggle"
    >
      {isDark ? (
        <Sun aria-hidden="true" className="size-[1.15rem]" />
      ) : (
        <Moon aria-hidden="true" className="size-[1.15rem]" />
      )}
    </button>
  );
}
