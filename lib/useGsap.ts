"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Select = (selector: string) => HTMLElement[];

// Runs a GSAP setup scoped to `scope` and reverts it on unmount.
// Skipped entirely when the visitor prefers reduced motion.
export function useGsap(scope: RefObject<HTMLElement | null>, setup: (q: Select) => void | (() => void)) {
  useEffect(() => {
    if (!scope.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const extra: { cleanup?: () => void } = {};
    const ctx = gsap.context(() => {
      const result = setup(gsap.utils.selector(scope) as Select);
      if (result) extra.cleanup = result;
    }, scope);
    return () => {
      extra.cleanup?.();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// Runs `cb` once for each target the first time it scrolls into view.
// One IntersectionObserver for all of them: unlike a ScrollTrigger per element,
// it never forces the page to be measured, so long pages stay fast on phones.
export function onEnter(targets: Element[], cb: (el: HTMLElement) => void, rootMargin = "0px 0px -12% 0px") {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        cb(e.target as HTMLElement);
      }),
    { rootMargin }
  );
  targets.forEach((t) => io.observe(t));
  return () => io.disconnect();
}

export { gsap, ScrollTrigger };
