"use client";

import { CSSProperties } from "react";
import { Code, Users, Terminal, Wrench, Languages, LucideIcon } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { skillCategories, LocalizedText } from "@/lib/data";
import { Reveal } from "@/components/reveal";

/** Map the free-text level in data.ts to a 1–3 score. */
function levelScore(level: LocalizedText): 1 | 2 | 3 {
  const en = level.en.toLowerCase();
  if (en === "basic" || en === "elementary" || en === "beginner") return 1;
  if (en === "intermediate") return 2;
  return 3; // strong, daily, advanced
}

const icons: LucideIcon[] = [Code, Users, Terminal, Wrench, Languages];

/** Three segments that fill in when the card scrolls into view. */
function Meter({ score, size = "md" }: { score: number; size?: "sm" | "md" }) {
  return (
    <span className="flex shrink-0 items-center gap-1" aria-hidden>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`overflow-hidden rounded-full bg-line ${
            size === "sm" ? "h-1.5 w-1.5" : "h-1.5 w-5"
          }`}
        >
          {n <= score && (
            <span
              className="meter-seg block h-full w-full rounded-full bg-accent"
              style={{ "--seg": n } as CSSProperties}
            />
          )}
        </span>
      ))}
    </span>
  );
}

export function Skills() {
  const { lang, t } = useLanguage();

  const levelLabel = (score: number) =>
    score === 3
      ? t.skillLevel.strong
      : score === 2
      ? t.skillLevel.intermediate
      : t.skillLevel.basic;

  return (
    <section id="skills" className="snap-page mx-auto max-w-wrap px-5 py-16 sm:px-8 sm:py-24">
      <Reveal variant="left">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-7 sm:mb-12 sm:pb-10">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-label text-[0.78rem] tracking-[0.1em] text-accent empty:hidden">
                {t.section.skillsIdx}
              </span>
              <h2 className="font-display text-[1.7rem] font-bold tracking-tight sm:text-[2.4rem]">
                {t.section.skillsTitle}
              </h2>
            </div>
            <p className="text-[0.95rem] text-graphite">{t.section.skillsSubtitle}</p>
          </div>

          {/* Legend */}
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-[0.75rem] font-semibold text-graphite">
            {[3, 2, 1].map((score) => (
              <li key={score} className="flex items-center gap-2">
                <Meter score={score} size="sm" />
                {levelLabel(score)}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-6">
        {skillCategories.map((category, i) => {
          const Icon = icons[i % icons.length];
          // Strongest first so recruiters see the highlights immediately.
          const items = [...category.items].sort(
            (a, b) => levelScore(b.level) - levelScore(a.level)
          );

          return (
            <Reveal key={category.title.id} variant="up" delay={(i % 2) * 120}>
              <div className="group rounded-2xl border border-line bg-paper p-5 transition-all duration-300 hover:border-line-strong hover:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.45)] sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 [background-color:color-mix(in_srgb,var(--accent)_12%,transparent)]">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <h3 className="font-display text-[1.15rem] font-bold tracking-tight">
                    {category.title[lang]}
                  </h3>
                  <span className="ml-auto rounded-full border border-line px-2.5 py-0.5 font-label text-[0.7rem] font-semibold tabular-nums text-graphite">
                    {items.length} {t.skillLevel.count}
                  </span>
                </div>

                {category.display === "chips" ? (
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => {
                      const score = levelScore(item.level);
                      return (
                        <li
                          key={item.name.id}
                          title={`${item.name[lang]} — ${levelLabel(score)}`}
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.86rem] transition-colors duration-200 hover:border-accent hover:text-accent ${
                            score === 3
                              ? "border-line-strong font-semibold text-ink"
                              : "border-line text-graphite"
                          }`}
                        >
                          {item.name[lang]}
                          <Meter score={score} size="sm" />
                          <span className="sr-only">{levelLabel(score)}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <ul className="flex flex-col">
                    {items.map((item) => {
                      const score = levelScore(item.level);
                      return (
                        <li
                          key={item.name.id}
                          className="flex items-center justify-between gap-4 border-b border-line py-2.5 text-[0.94rem] last:border-b-0"
                        >
                          <span className={score === 3 ? "font-semibold text-ink" : "text-ink"}>
                            {item.name[lang]}
                          </span>
                          <span className="flex items-center gap-3">
                            <span className="hidden w-[5.5rem] text-right font-label text-[0.72rem] text-graphite sm:inline">
                              {levelLabel(score)}
                            </span>
                            <Meter score={score} />
                            <span className="sr-only sm:hidden">{levelLabel(score)}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
