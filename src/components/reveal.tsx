"use client";

import { useEffect, useRef, ReactNode, CSSProperties, Ref } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

export function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  /** Direction / style of the entrance animation. */
  variant?: RevealVariant;
  /** Delay in ms, used to stagger items in a list. */
  delay?: number;
  /** Use "span" inside phrasing elements such as headings. */
  as?: "div" | "span";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      node.classList.add("in-view");
      return;
    }

    // Replays every time the element enters the viewport again,
    // so each "page" animates in whenever you land on it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as Ref<HTMLDivElement & HTMLSpanElement>}
      data-variant={variant}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal ${Tag === "span" ? "block" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
