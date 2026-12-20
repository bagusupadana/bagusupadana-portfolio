"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export function Hero() {
  const { lang, t } = useLanguage();
  const words = lang === "id" ? profile.roles : profile.rolesEn;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter">("idle");

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setPhase("exit");
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setPhase("enter");
        requestAnimationFrame(() => setPhase("idle"));
      }, 420);
    }, 2600);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section
      id="profile"
      className="snap-page relative mx-auto max-w-wrap px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:py-12"
    >
      <Reveal variant="blur">
        <div className="mb-9 flex flex-wrap items-baseline gap-4 border-b border-line pb-7 sm:mb-14 sm:pb-11">
          <span className="font-label text-[0.78rem] tracking-[0.1em] text-accent empty:hidden">
            {t.section.profileIdx}
          </span>
          <h2 className="font-display text-[1.7rem] font-bold tracking-tight sm:text-[2.4rem]">
            {t.section.profileTitle}
          </h2>
        </div>
      </Reveal>

      <div id="top" className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_0.85fr]">
        {/* container query: the name below scales to this column's width */}
        <div className="[container-type:inline-size]">
          {/* Name split in two lines: first three words, then the rest */}
          <h1 className="font-display text-[min(11cqw,6rem)] font-extrabold leading-[1.04] tracking-[-0.025em] [overflow-wrap:anywhere]">
            <Reveal as="span" variant="left" delay={160}>
              <span className="block">
                {profile.name.split(" ").slice(0, 3).join(" ")}
              </span>
            </Reveal>
            <Reveal as="span" variant="left" delay={260}>
              <span className="block">
                {profile.name.split(" ").slice(3).join(" ")}
              </span>
            </Reveal>
          </h1>

          <Reveal variant="up" delay={360}>
            <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-[1.6rem] font-semibold tracking-tight sm:mt-9 sm:text-[2.3rem]">
              <span className="text-graphite">{t.hero.lead}</span>
              <span className="font-label text-[0.7em] font-normal text-line-strong">
                [
              </span>
              <span
                className={`inline-block text-accent transition-transform duration-300 ${
                  phase === "exit"
                    ? "cycle-exit"
                    : phase === "enter"
                    ? "cycle-enter"
                    : ""
                }`}
              >
                {words[index]}
              </span>
              <span className="font-label text-[0.7em] font-normal text-line-strong">
                ]
              </span>
            </div>
          </Reveal>

          <Reveal variant="up" delay={460}>
            <p className="mt-7 max-w-[54ch] text-left text-[1.02rem] leading-relaxed text-graphite sm:mt-9 sm:text-justify sm:text-[1.18rem]">
              {profile.bio[lang]}
            </p>
          </Reveal>
        </div>

        <Reveal variant="scale" delay={250}>
          <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-sm border border-line bg-paper sm:max-w-[360px]">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 360px"
              className="object-cover grayscale transition-all duration-500 hover:scale-105 hover:grayscale-0"
            />
          </div>
        </Reveal>
      </div>

    </section>
  );
}
