"use client";

import { useLanguage } from "@/context/language-context";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { CSSProperties } from "react";
import { IconType } from "react-icons";
import { SiGmail } from "react-icons/si";
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaTelegramPlane,
} from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

/** Brand icon + colour for each contact channel. `bg` may be a gradient. */
// color: icon colour at rest; bg: tile fill on hover (may be a gradient);
// fg: icon colour on hover (defaults to white).
const brands: Record<
  string,
  { icon: IconType; color: string; bg?: string; fg?: string }
> = {
  email: { icon: SiGmail, color: "#EA4335" },
  whatsapp: { icon: FaWhatsapp, color: "#25D366" },
  linkedin: { icon: FaLinkedinIn, color: "#0A66C2" },
  // GitHub is black/white: invert against the theme so it stays visible.
  github: { icon: FaGithub, color: "var(--ink)", bg: "var(--ink)", fg: "var(--bg)" },
  instagram: {
    icon: FaInstagram,
    color: "#E1306C",
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
  },
  telegram: { icon: FaTelegramPlane, color: "#26A5E4" },
};

export function Contact() {
  const { lang, t } = useLanguage();

 
const links = [
  {
    id: "email",
    label: t.contact.email,
    value: profile.email,
    href: `mailto:${profile.email}`,
    show: true,
  },
  {
    id: "whatsapp",
    label: t.contact.whatsapp,
    value: "wa.me/bagusupadana",
    href: "https://wa.me/6281339165838",
    show: true,
  },
  {
    id: "linkedin",
    label: t.contact.linkedin,
    value: profile.linkedin.replace("https://", ""),
    href: profile.linkedin,
    show: Boolean(profile.linkedin),
  },
  {
    id: "github",
    label: t.contact.github,
    value: profile.github.replace("https://", ""),
    href: profile.github,
    show: Boolean(profile.github),
  },
  {
    id: "instagram",
    label: t.contact.instagram,
    value: profile.instagram.replace("https://", ""),
    href: profile.instagram,
    show: Boolean(profile.instagram),
  },
  {
    id: "telegram",
    label: t.contact.telegram,
    value: profile.telegram.replace("https://", ""),
    href: profile.telegram,
    show: Boolean(profile.telegram),
  },
].filter((link) => link.show);

  return (
    <section
      id="contact"
      className="snap-page mx-auto max-w-wrap border-t border-line px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal variant="left">
        <div className="mb-9 flex flex-wrap items-baseline gap-4 border-b border-line pb-7 sm:mb-14 sm:pb-11">
          <span className="font-label text-[0.78rem] tracking-[0.1em] text-accent empty:hidden">
            {t.section.contactIdx}
          </span>
          <h2 className="font-display text-[1.7rem] font-bold tracking-tight sm:text-[2.4rem]">
            {t.section.contactTitle}
          </h2>
        </div>
      </Reveal>

      <Reveal variant="right" delay={100}>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-9 inline-block font-display text-[clamp(2rem,10vw,2.4rem)] font-bold leading-[0.95] tracking-[-0.03em] sm:mt-12 sm:text-[5rem]"
        >
          {t.contact.cta.split("\n").map((line, i) => (
            <span key={i} className="block">
              {i === t.contact.cta.split("\n").length - 1 ? (
                <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-no-repeat bg-[length:0%_4px] bg-[position:0_100%] pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_4px]">
                  {line}
                </span>
              ) : (
                line
              )}
            </span>
          ))}
        </a>
      </Reveal>

      <Reveal variant="scale" delay={150}>
        <div className="mt-12 grid grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {links.map((link) => {
            const brand = brands[link.id];
            const Icon = brand.icon;
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={
                  {
                    "--brand": brand.color,
                    "--brand-bg": brand.bg ?? brand.color,
                    "--brand-fg": brand.fg ?? "#ffffff",
                  } as CSSProperties
                }
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-paper p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--brand)] hover:shadow-[0_16px_36px_-24px_var(--brand)] sm:p-5"
              >
                {/* brand-coloured icon tile: outlined, fills with the brand on hover */}
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line text-[1.35rem] text-[color:var(--brand)] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:border-transparent group-hover:text-[color:var(--brand-fg)]">
                  <span
                    aria-hidden
                    className="absolute inset-0 scale-0 rounded-xl transition-transform duration-300 ease-out [background:var(--brand-bg)] group-hover:scale-100"
                  />
                  <Icon className="relative" />
                </span>

                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-label text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-graphite">
                    {link.label}
                  </span>
                  <span className="truncate font-display text-[0.98rem] font-semibold text-ink">
                    {link.value}
                  </span>
                </span>

                <ArrowUpRight
                  size={18}
                  className="ml-auto shrink-0 text-graphite transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--brand)]"
                />
              </a>
            );
          })}
        </div>
      </Reveal>

      <Reveal variant="up" delay={200}>
        <div className="mx-auto mt-12 max-w-2xl border-t border-line pt-12 sm:mt-16">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}