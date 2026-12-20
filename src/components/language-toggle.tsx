"use client";

import { useLanguage } from "@/context/language-context";
import { crossFade } from "@/lib/view-transition";

function FlagID() {
  return (
    <svg width="20" height="14" viewBox="0 0 24 18" aria-hidden>
      <rect width="24" height="9" fill="#EF3340" />
      <rect y="9" width="24" height="9" fill="#FFFFFF" />
    </svg>
  );
}

function FlagUK() {
  return (
    <svg width="20" height="14" viewBox="0 0 60 30" aria-hidden>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2.5" />
      <path d="M30 0V30M0 15H60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const isIndonesian = lang === "id";

  return (
    <button
      type="button"
      aria-label={t.langToggle}
      aria-pressed={isIndonesian}
      onClick={() => crossFade(() => setLang(isIndonesian ? "en" : "id"))}
      className="group inline-flex h-10 items-center gap-2 rounded-full border border-line px-3 font-label text-xs font-semibold uppercase tracking-wider text-ink transition-all duration-300 hover:border-accent hover:text-accent active:scale-95"
    >
      {/* Flag card that flips over in 3D */}
      <span className="relative h-[14px] w-5 [perspective:200px]">
        <span
          className={`absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] [transform-style:preserve-3d] ${
            isIndonesian ? "" : "[transform:rotateY(180deg)]"
          }`}
        >
          <span className="absolute inset-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_var(--line)] [backface-visibility:hidden]">
            <FlagID />
          </span>
          <span className="absolute inset-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_var(--line)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <FlagUK />
          </span>
        </span>
      </span>

      {/* Code that rolls up/down like an odometer */}
      <span className="relative h-4 w-5 overflow-hidden leading-4">
        <span
          className={`absolute inset-x-0 top-0 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isIndonesian ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <span className="h-4">ID</span>
          <span className="h-4">EN</span>
        </span>
      </span>
    </button>
  );
}
