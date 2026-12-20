"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/language-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";

function DownloadIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <g className="transition-transform duration-300 group-hover:translate-y-[3px]">
        <path d="m7 10 5 5 5-5" />
        <path d="M12 15V3" />
      </g>
    </svg>
  );
}

export function Navbar() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#profile", label: t.nav.profile },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  // Close the mobile menu on Escape or when the viewport grows to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Prevent the page behind from scrolling while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const menuLabel = open
    ? lang === "id" ? "Tutup menu" : "Close menu"
    : lang === "id" ? "Buka menu" : "Open menu";

  return (
    <>
    {/* Dimmed, blurred backdrop behind the mobile menu; tap to close */}
    <div
      aria-hidden
      onClick={() => setOpen(false)}
      className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    />
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-display text-[1.08rem] font-extrabold tracking-tight"
        >
          Bagus Upadana<span className="text-accent">.</span>
        </a>

        {/* Desktop */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-label text-[0.8rem] font-semibold text-graphite transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-accent after:transition-all after:duration-300 hover:text-ink hover:after:w-full"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/cv.pdf"
            download
            className="group relative inline-flex h-9 items-center gap-2 overflow-hidden rounded-full border border-accent px-4 font-label text-[0.78rem] font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-[0_6px_20px_-6px_var(--accent)] active:translate-y-0"
          >
            {/* background fill that slides in from the left on hover */}
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-300 ease-out group-hover:translate-x-0"
            />
            <span className="relative">
              <DownloadIcon />
            </span>
            <span className="relative">{t.hero.cv}</span>
          </a>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile / tablet */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={menuLabel}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 active:scale-90 ${
              open
                ? "rotate-90 border-accent bg-accent text-white"
                : "border-line text-ink hover:bg-paper"
            }`}
          >
            {/* three bars that morph into an X */}
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${
                  open ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] rounded-full bg-current transition-all duration-300 ${
                  open ? "bottom-1/2 w-full translate-y-1/2 -rotate-45" : "bottom-0 w-2/3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown panel */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-line bg-bg transition-[grid-template-rows,border,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open
            ? "grid-rows-[1fr] border-t shadow-[0_24px_40px_-20px_rgba(0,0,0,0.35)]"
            : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0" inert={!open}>
          <nav className="mx-auto flex max-w-wrap flex-col px-5 pb-6 pt-2 sm:px-8">
            {links.map((link, i) => (
              // Wrapper carries the staggered entrance; the link inside
              // handles hover so hover isn't slowed by the entrance delay.
              <div
                key={link.href}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                className={`border-b border-line transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                }`}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group relative -mx-3 flex items-center justify-between overflow-hidden rounded-lg px-3 py-4 font-display text-[1.15rem] font-bold tracking-tight text-ink"
                >
                  {/* background that sweeps in from the left */}
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100"
                  />
                  {/* accent bar on the left edge */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-accent transition-all duration-300 group-hover:h-3/5 group-focus-visible:h-3/5 group-active:h-3/5"
                  />

                  <span className="relative flex items-baseline gap-3 transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2">
                    <span className="font-label text-[0.7rem] font-semibold tabular-nums text-graphite transition-colors duration-300 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="transition-colors duration-300 group-hover:text-accent group-active:text-accent">
                      {link.label}
                    </span>
                  </span>

                  <span
                    aria-hidden
                    className="relative flex h-8 w-8 items-center justify-center rounded-full text-accent transition-all duration-300 group-hover:-rotate-45 group-hover:bg-accent group-hover:text-white group-active:bg-accent group-active:text-white"
                  >
                    →
                  </span>
                </a>
              </div>
            ))}

            <div
              style={{ transitionDelay: open ? `${120 + links.length * 70}ms` : "0ms" }}
              className={`mt-5 flex items-center gap-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <a
                href="/cv.pdf"
                download
                className="group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 font-label text-[0.9rem] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-8px_var(--accent)] active:translate-y-0 active:opacity-80"
              >
                <DownloadIcon />
                {t.hero.cv}
              </a>
              <LanguageToggle />
            </div>
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}
