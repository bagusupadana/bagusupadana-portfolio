"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/language-context";

/**
 * Desktop-only page indicator: a dot per section on the right edge
 * plus a reading-progress bar along the top of the viewport.
 */
export function SectionNav() {
  const { t } = useLanguage();
  const [active, setActive] = useState("profile");
  const barRef = useRef<HTMLDivElement>(null);

  const sections = [
    { id: "profile", label: t.nav.profile },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
    { id: "contact", label: t.nav.contact },
  ];

  // Track which section sits in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["profile", "projects", "skills", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Progress bar, updated once per frame while scrolling.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === active)
  );

  return (
    <>
      <div
        ref={barRef}
        aria-hidden
        className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0 bg-accent"
      />

      <nav
        aria-label="Section"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex xl:right-8"
      >
        <span className="mb-1 font-label text-[0.72rem] font-semibold tabular-nums text-graphite">
          <span className="text-ink">{String(activeIndex + 1).padStart(2, "0")}</span>
          {" / "}
          {String(sections.length).padStart(2, "0")}
        </span>

        {sections.map((section) => {
          const isActive = section.id === active;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={section.label}
              aria-current={isActive ? "true" : undefined}
              className="group flex items-center gap-3"
            >
              <span
                className={`pointer-events-none rounded-full border border-line bg-paper px-2.5 py-1 font-label text-[0.75rem] font-semibold opacity-0 shadow-sm transition-all duration-300 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                  isActive ? "text-accent" : "text-ink"
                }`}
              >
                {section.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-6 w-2 bg-accent"
                    : "h-2 w-2 bg-line-strong group-hover:bg-graphite"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
