"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/components/ui/utils";
import { useTheme } from "@/providers/theme-provider";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const label =
    theme === "dark"
      ? "Switch to light theme"
      : theme === "light"
        ? "Switch to dark theme"
        : "Toggle color theme";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-ink/[0.04] text-ink-soft backdrop-blur-md transition-colors hover:border-ink/20 hover:bg-ink/[0.08] hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink/40",
        className,
      )}
      onClick={toggleTheme}
    >
      {/* Icons swap through CSS on the <html> class so SSR and first paint always match. */}
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}
