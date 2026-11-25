"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// A small accent dot that follows the mouse. Over a project ([data-lens]) it grows
// into a lens that shows what is underneath in negative.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const qx = gsap.quickTo(el, "x", { duration: reduce ? 0 : 0.25, ease: "power3" });
    const qy = gsap.quickTo(el, "y", { duration: reduce ? 0 : 0.25, ease: "power3" });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.opacity = "1";
      qx(e.clientX);
      qy(e.clientY);
      const over = (e.target as Element | null)?.closest?.("[data-lens]");
      el.classList.toggle("lens", !!over);
    };
    const leave = () => {
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-accent opacity-0 transition-[width,height,margin,background-color,opacity] duration-[450ms] ease-[cubic-bezier(.2,.9,.2,1)] [&.lens]:-ml-[60px] [&.lens]:-mt-[60px] [&.lens]:h-[120px] [&.lens]:w-[120px] [&.lens]:bg-white [&.lens]:mix-blend-difference"
    />
  );
}
