"use client";

import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  X,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { ProjectItem } from "@/lib/data";

const ANIM_MS = 320;

/** A block that rises in, staggered by `index`. */
function Stagger({ index, children, className = "" }: { index: number; children: ReactNode; className?: string }) {
  return (
    <div
      className={`modal-item ${className}`}
      style={{ "--i": index } as CSSProperties}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-2 font-label text-[0.72rem] font-bold uppercase tracking-[0.08em] text-graphite">
      {children}
    </div>
  );
}

export function ProjectModal({
  project,
  projects,
  onNavigate,
  onClose,
}: {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onNavigate: (project: ProjectItem) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the last project on screen while the close animation runs.
  const [shown, setShown] = useState<ProjectItem | null>(project);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (project) {
      setShown(project);
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const timer = setTimeout(() => setShown(null), ANIM_MS);
    return () => clearTimeout(timer);
  }, [project]);

  const index = shown ? projects.indexOf(shown) : -1;
  const go = (step: number) => {
    if (index < 0) return;
    onNavigate(projects[(index + step + projects.length) % projects.length]);
  };

  // Keyboard: Esc closes, ← / → switch project. Lock page scroll while open.
  const goRef = useRef(go);
  goRef.current = go;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  const isOpen = Boolean(shown);
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key === "ArrowRight") goRef.current(1);
      if (event.key === "ArrowLeft") goRef.current(-1);
    };
    window.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Back to the top when switching to another project.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [shown]);

  if (!shown) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-md transition-opacity duration-300 sm:items-center sm:p-6 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={shown.title[lang]}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className={`relative flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-bg shadow-2xl outline-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:rounded-3xl ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-10 opacity-0 sm:translate-y-4 sm:scale-95"
        }`}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.project.close}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-black/70 sm:right-4 sm:top-4"
        >
          <X size={18} />
        </button>

        {/* Mobile drag handle (visual cue for the bottom sheet) */}
        <span aria-hidden className="absolute left-1/2 top-2 z-20 h-1 w-10 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />

        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
          {/* key re-mounts the content so it animates in again on navigation */}
          <div key={shown.title.id}>
            {/* Hero image with title overlaid */}
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-[2/1]">
              <Image
                src={shown.image}
                alt={shown.title[lang]}
                fill
                sizes="(max-width: 640px) 100vw, 768px"
                className="modal-hero-img object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <Stagger index={0} className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 font-label text-[0.72rem] font-semibold text-[#1b1a17]">
                    {shown.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-label text-[0.72rem] font-semibold text-white backdrop-blur-md">
                    <Calendar size={12} />
                    {shown.year}
                  </span>
                </Stagger>
                <Stagger index={1}>
                  <h3 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.1rem]">
                    {shown.title[lang]}
                  </h3>
                  <p className="mt-1.5 max-w-[52ch] text-[0.95rem] leading-snug text-white/80">
                    {shown.summary[lang]}
                  </p>
                </Stagger>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8">
              {/* Role first: it's what recruiters look for */}
              <Stagger index={2} className="border-l-2 border-accent pl-4">
                <p className="font-label text-[0.72rem] font-bold uppercase tracking-[0.08em] text-graphite">
                  {t.project.role}
                </p>
                <p className="mt-0.5 font-display text-[1.2rem] font-bold tracking-tight text-ink">
                  {shown.position}
                </p>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink">
                  {shown.role[lang]}
                </p>
              </Stagger>

              {/* Background + goal */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Stagger index={3} className="rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-line-strong sm:p-5">
                  <SectionLabel>{t.project.background}</SectionLabel>
                  <p className="text-[0.92rem] leading-relaxed text-ink">{shown.background[lang]}</p>
                </Stagger>
                <Stagger index={4} className="rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-line-strong sm:p-5">
                  <SectionLabel>{t.project.goal}</SectionLabel>
                  <p className="text-[0.92rem] leading-relaxed text-ink">{shown.goal[lang]}</p>
                </Stagger>
              </div>

              {/* Tools */}
              <Stagger index={5}>
                <SectionLabel>{t.project.tools}</SectionLabel>
                <ul className="flex flex-wrap gap-2">
                  {shown.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-line-strong bg-paper px-3.5 py-1.5 font-label text-[0.8rem] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </Stagger>

              {/* Result */}
              <Stagger
                index={6}
                className="rounded-2xl border border-line bg-paper p-4 sm:p-5"
              >
                <SectionLabel>{t.project.result}</SectionLabel>
                <p className="text-[0.95rem] leading-relaxed text-ink">{shown.result[lang]}</p>
              </Stagger>

              {shown.link && (
                <Stagger index={7}>
                  <a
                    href={shown.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-label text-[0.88rem] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_var(--accent)]"
                  >
                    {t.project.visitProject}
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Stagger>
              )}
            </div>
          </div>
        </div>

        {/* Footer: switch between projects */}
        {projects.length > 1 && (
          <div className="flex items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
            <button
              type="button"
              onClick={() => go(-1)}
              className="group inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-label text-[0.82rem] font-semibold text-graphite transition-colors hover:bg-bg hover:text-accent"
            >
              <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
              {t.project.prev}
            </button>

            <div className="flex items-center gap-1.5" aria-hidden>
              {projects.map((p, i) => (
                <span
                  key={p.title.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-accent" : "w-1.5 bg-line-strong"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              className="group inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-label text-[0.82rem] font-semibold text-graphite transition-colors hover:bg-bg hover:text-accent"
            >
              {t.project.next}
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
