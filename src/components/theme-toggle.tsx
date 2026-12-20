"use client";

import { MouseEvent, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { circularReveal } from "@/lib/view-transition";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-10 w-10" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const rect = event.currentTarget.getBoundingClientRect();

    circularReveal(
      () => {
        // Apply the class right away so the transition snapshot sees the
        // new theme; next-themes then persists it and stays in sync.
        const root = document.documentElement;
        root.classList.toggle("dark", next === "dark");
        root.classList.toggle("light", next === "light");
        root.style.colorScheme = next;
        setTheme(next);
      },
      { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    );
  };

  return (
    <button
      type="button"
      aria-label={t.themeToggle}
      onClick={handleClick}
      className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line text-ink transition-all duration-300 hover:border-accent hover:text-accent active:scale-90"
    >
      {/* Sun and moon are stacked; the inactive one spins and shrinks away */}
      <Sun
        size={17}
        className={`absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45 ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
      <Moon
        size={17}
        className={`absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 ${
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
    </button>
  );
}
