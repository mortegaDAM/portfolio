"use client";

import { useRef } from "react";
import SectionHead from "@/components/SectionHead";
import type { Dictionary } from "@/lib/i18n";
import { gsap, onEnter, useGsap } from "@/lib/useGsap";

export default function Journey({ t }: { t: Dictionary["journey"] }) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (q) => {
    // The accent line fills down the timeline as you read it
    const list = q(".journey-list")[0];
    gsap.fromTo(q(".journey-fill"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: true } });
    const rows = q(".journey-row");
    gsap.set(q(".journey-years"), { yPercent: 70, opacity: 0 });
    gsap.set(q(".journey-body"), { x: 30, opacity: 0 });
    return onEnter(rows, (row) => {
      gsap.to(row.querySelector(".journey-years"), { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out" });
      gsap.to(row.querySelector(".journey-body"), { x: 0, opacity: 1, duration: 0.9, delay: 0.1, ease: "expo.out" });
    });
  });

  return (
    <section id="journey" ref={ref} className="relative">
      <SectionHead n="02" title={t.heading} note={t.note} />
      <ol className="journey-list relative">
        <span className="pointer-events-none absolute bottom-0 left-[45px] top-0 hidden w-[3px] -translate-x-1/2 md:block" aria-hidden="true">
          <span className="journey-fill block h-full w-full origin-top bg-accent" />
        </span>
        {t.items.map((item, i) => (
          <li key={item.years + item.title} className="journey-row relative grid grid-cols-1 md:grid-cols-[90px_minmax(0,4fr)_minmax(0,6fr)]">
            <span className="cap gutter hidden pt-9 text-muted md:block">{String(i + 1).padStart(2, "0")}</span>
            <div className="gutter pt-8 md:py-8">
              <span className={`journey-years display block text-[clamp(40px,5vw,72px)] ${item.now ? "text-accent" : ""}`}>{item.years}</span>
            </div>
            <div className="journey-body gutter pb-8 pt-3 md:py-8">
              <h3 className="text-[clamp(18px,1.6vw,23px)] font-bold leading-tight">{item.title}</h3>
              <p className="cap mt-1.5 flex items-center gap-2 text-muted">
                {item.now && <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />}
                {item.place}
              </p>
              <p className="mt-3 max-w-[56ch] leading-relaxed">{item.body}</p>
            </div>
            <span className="rule-y left-[90px] hidden md:block" />
            <span className="rule-x bottom-0" />
          </li>
        ))}
      </ol>
    </section>
  );
}
