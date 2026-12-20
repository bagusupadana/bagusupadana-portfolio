"use client";

import { PointerEvent, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { projects, ProjectItem } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { ProjectModal } from "@/components/project-modal";

const MAX_TOOLS = 4;

/** Tilt the card toward the cursor and move the spotlight with it (mouse only). */
function handleTilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  el.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
  el.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export function Projects() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="snap-page mx-auto max-w-wrap px-5 py-16 sm:px-8 sm:py-24">
      <Reveal variant="left">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line pb-7 sm:mb-12 sm:pb-10">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-label text-[0.78rem] tracking-[0.1em] text-accent empty:hidden">
                {t.section.projectsIdx}
              </span>
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight sm:text-[2.4rem]">
                {t.section.projectsTitle}
              </h2>
            </div>
            <p className="max-w-[60ch] text-[0.95rem] text-graphite">
              {t.section.projectsSubtitle}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {projects.map((project, i) => {
          const extraTools = project.tools.length - MAX_TOOLS;

          return (
            <Reveal key={project.title.id} variant="scale" delay={(i % 3) * 110} className="h-full">
              <button
                type="button"
                onClick={() => setActive(project)}
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
                className="tilt-card group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-paper text-left hover:border-accent hover:shadow-[0_30px_60px_-30px_var(--accent)] focus-visible:border-accent"
              >
                {/* cursor-following spotlight */}
                <span aria-hidden className="tilt-spotlight pointer-events-none absolute inset-0 z-10" />

                {/* Image with overlays */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title[lang]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-label text-[0.7rem] font-semibold text-white backdrop-blur-sm">
                    {project.year}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-label text-[0.72rem] font-semibold text-[#1b1a17]">
                    {project.category[lang]}
                  </span>

                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="mb-2 font-display text-[1.2rem] font-bold leading-snug tracking-tight transition-colors duration-300 group-hover:text-accent">
                    {project.title[lang]}
                  </h3>

                  {/* Role: what recruiters look for first */}
                  <p className="mb-3 inline-flex items-center gap-2 font-label text-[0.8rem] font-semibold text-accent">
                    <Briefcase size={14} strokeWidth={2.2} />
                    {project.position}
                  </p>

                  <p className="mb-5 line-clamp-3 flex-1 text-[0.92rem] leading-relaxed text-graphite">
                    {project.summary[lang]}
                  </p>

                  <ul className="mb-5 flex flex-wrap gap-1.5" aria-label={t.project.tools}>
                    {project.tools.slice(0, MAX_TOOLS).map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-line bg-bg px-2 py-0.5 font-label text-[0.72rem] font-medium text-graphite"
                      >
                        {tool}
                      </li>
                    ))}
                    {extraTools > 0 && (
                      <li className="rounded-md border border-dashed border-line-strong px-2 py-0.5 font-label text-[0.72rem] font-medium text-graphite">
                        +{extraTools}
                      </li>
                    )}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-1.5 border-t border-line pt-4 font-label text-[0.8rem] font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                    {t.project.viewDetail}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <ProjectModal
        project={active}
        projects={projects}
        onNavigate={setActive}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
