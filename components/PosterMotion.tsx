"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onEnter } from "@/lib/useGsap";

// Page-wide print effects: rules draw themselves, hand-written notes are written
// left to right and [data-rise] blocks lift into place as they scroll in.
export default function PosterMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const stops: (() => void)[] = [];
    const ctx = gsap.context(() => {
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      const rulesX = all(".rule-x");
      const rulesY = all(".rule-y");
      const notes = all("[data-write]");
      const rises = all("[data-rise]");
      gsap.set(rulesX, { scaleX: 0 });
      gsap.set(rulesY, { scaleY: 0 });
      gsap.set(notes, { clipPath: "inset(-20% 100% -20% -5%)" });
      rises.forEach((el) => gsap.set(el.children, { y: 34, opacity: 0 }));

      stops.push(
        onEnter(rulesX, (el) => gsap.to(el, { scaleX: 1, duration: 1.2, ease: "expo.inOut" }), "0px 0px -6% 0px"),
        onEnter(rulesY, (el) => gsap.to(el, { scaleY: 1, duration: 1.1, ease: "expo.inOut" }), "0px 0px -15% 0px"),
        onEnter(notes, (el) => gsap.to(el, { clipPath: "inset(-20% -5% -20% -5%)", duration: 1.2, ease: "power2.inOut" })),
        onEnter(rises, (el) => gsap.to(el.children, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07 }))
      );
    });
    // Fonts change line lengths, so the few scroll-linked effects are measured again once they load
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      stops.forEach((stop) => stop());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
