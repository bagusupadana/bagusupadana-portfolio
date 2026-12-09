"use client";

import { useLanguage } from "@/context/language-context";
import { profile } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";

export function Navbar() {
  const { t } = useLanguage();

  const links = [
    { href: "#profile", label: t.nav.profile },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-sm">
      <div className="mx-auto flex h-[62px] max-w-wrap items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-[1.05rem] font-bold tracking-tight"
        >
          {profile.name}
        </a>

        <nav className="flex items-center gap-3 sm:gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden font-mono text-[0.74rem] uppercase tracking-[0.08em] text-graphite transition-colors hover:text-ink sm:inline"
            >
              {link.label}
            </a>
          ))}

          
<a
  href="/cv.pdf"
  download
  className="group relative inline-flex items-center gap-3 overflow-hidden border border-line-strong bg-paper px-5 py-3 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white hover:-translate-y-1 hover:shadow-lg"
>
  <span className="flex items-center gap-2">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
    Unduh CV
  </span>
</a>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}