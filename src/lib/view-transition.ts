import { flushSync } from "react-dom";

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function canAnimate() {
  return (
    typeof document !== "undefined" &&
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Soft cross-fade of the whole page while `update` runs (used for language). */
export function crossFade(update: () => void) {
  if (!canAnimate()) return update();
  (document as DocWithVT).startViewTransition!(() => flushSync(update));
}

/**
 * Reveal the new theme as a circle growing out of the clicked button.
 * `update` must apply the theme to the DOM synchronously.
 */
export function circularReveal(
  update: () => void,
  origin: { x: number; y: number }
) {
  if (!canAnimate()) return update();

  const root = document.documentElement;
  root.classList.add("theme-transition");

  const transition = (document as DocWithVT).startViewTransition!(() =>
    flushSync(update)
  );

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );

  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${origin.x}px ${origin.y}px)`,
          `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
        ],
      },
      {
        duration: 650,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  });

  transition.finished.finally(() => root.classList.remove("theme-transition"));
}
