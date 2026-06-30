"use client";

import { LOCALES } from "@/lib/i18n/locales";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "default" | "compact";
  className?: string;
}

export function LanguageSwitcher({ variant = "default", className }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();

  if (variant === "compact") {
    return (
      <div className={cn("flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden", className)}>
        {LOCALES.map((l) => (
          <button
            key={l.code}
            onClick={() => setLocale(l.code)}
            className={cn(
              "px-2.5 py-1.5 text-xs font-semibold transition-colors",
              locale === l.code
                ? "bg-violet-500 text-white"
                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
            )}
            aria-label={l.label}
          >
            {l.code.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-1 p-1 rounded-xl bg-gray-100 dark:bg-gray-800", className)}>
      {LOCALES.map((l) => (
        <button
          key={l.code}
          onClick={() => setLocale(l.code)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
            locale === l.code
              ? "bg-white dark:bg-gray-900 text-violet-600 dark:text-violet-400 shadow-sm"
              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          )}
        >
          <span>{l.flag}</span>
          <span className="hidden sm:inline">{l.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
