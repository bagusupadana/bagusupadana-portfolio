
"use client";

import { useLanguage } from "@/context/language-context";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const isIndonesian = lang === "id";

  return (
    <button
      type="button"
      aria-label="Ganti bahasa"
      aria-pressed={isIndonesian}
      onClick={() => setLang(isIndonesian ? "en" : "id")}
      className="inline-flex items-center gap-2 rounded-sm border border-line px-3 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-all duration-200 hover:border-line-strong hover:bg-paper"
    >
      {isIndonesian ? (
        <>
          <svg width="20" height="14" viewBox="0 0 24 18">
            <rect width="24" height="9" fill="#EF3340" />
            <rect y="9" width="24" height="9" fill="#FFFFFF" />
          </svg>
          <span>ID</span>
        </>
      ) : (
        <>
          <svg width="20" height="14" viewBox="0 0 60 30">
            <rect width="60" height="30" fill="#012169" />
            <path
              d="M0 0L60 30M60 0L0 30"
              stroke="#FFFFFF"
              strokeWidth="6"
            />
            <path
              d="M0 0L60 30M60 0L0 30"
              stroke="#C8102E"
              strokeWidth="2.5"
            />
            <path
              d="M30 0V30M0 15H60"
              stroke="#FFFFFF"
              strokeWidth="10"
            />
            <path
              d="M30 0V30M0 15H60"
              stroke="#C8102E"
              strokeWidth="6"
            />
          </svg>
          <span>EN</span>
        </>
      )}
    </button>
  );
}