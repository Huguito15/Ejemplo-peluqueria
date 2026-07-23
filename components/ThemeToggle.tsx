"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { dict } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dict.common.toggleTheme}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full text-plum-600 transition-colors hover:bg-plum-600/10 dark:text-ivory-100 dark:hover:bg-ivory-100/10",
        className,
      )}
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
