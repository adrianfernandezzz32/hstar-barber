"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type RevealOptions = {
  threshold?: number;
  rootMargin?: string;
};

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {}
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const { threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, visible };
}

type RevealVariant = "up" | "fade" | "zoom";

const hiddenByVariant: Record<RevealVariant, string> = {
  up: "opacity-0 translate-y-5",
  fade: "opacity-0 translate-y-2",
  zoom: "opacity-0 scale-95",
};

const shownByVariant: Record<RevealVariant, string> = {
  up: "opacity-100 translate-y-0",
  fade: "opacity-100 translate-y-0",
  zoom: "opacity-100 scale-100",
};

/** Bare hidden/shown state classes, no transition/duration — for elements
 * that already declare their own transition (e.g. cards with hover states),
 * so the entrance animation doesn't collide with it. */
export function revealState(visible: boolean, variant: RevealVariant = "up") {
  return visible ? shownByVariant[variant] : hiddenByVariant[variant];
}

/** Self-contained version: bundles the transition + duration too. Use on
 * elements with no other competing transition declared. */
export function revealClass(visible: boolean, variant: RevealVariant = "up") {
  const base = "transition-all duration-[600ms] ease-out";
  return `${base} ${revealState(visible, variant)}`;
}

export function revealDelay(ms: number): CSSProperties {
  return { transitionDelay: `${ms}ms` };
}
