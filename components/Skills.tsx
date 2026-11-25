"use client";

import { useRef } from "react";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import type { Dictionary } from "@/lib/i18n";
import { gsap, onEnter, useGsap } from "@/lib/useGsap";

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ/&";

// Decodes a heading from random glyphs into its real text
function scramble(el: HTMLElement) {
  const final = el.dataset.text ?? "";
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 800);
    el.textContent = [...final]
      .map((c, i) => (c === " " || i < p * final.length ? c : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)]))
      .join("");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function Skills({ t }: { t: Dictionary["skills"] }) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (q) => {
    const lists = q(".skill-tools");
    lists.forEach((el) => gsap.set(el.children, { y: 18, opacity: 0 }));
    const stopTitles = onEnter(q(".skill-title"), scramble, "0px 0px -8% 0px");
    const stopLists = onEnter(lists, (el) => gsap.to(el.children, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.04 }), "0px 0px -8% 0px");
    return () => {
      stopTitles();
      stopLists();
    };
  });

  return (
    <section id="skills" ref={ref} className="relative">
      <SectionHead n="03" title={t.heading} note={t.note} />
      <Marquee items={t.arsenal} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {t.groups.map((group, i) => (
          <div key={group.title} className="relative px-[var(--gutter)] py-8">
            <span className="cap text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="skill-title display mt-2 text-[clamp(26px,2.6vw,36px)]" data-text={group.title} translate="no">
              {group.title}
            </h3>
            {group.body && <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted">{group.body}</p>}
            <ul className="skill-tools mt-4 flex flex-col gap-1.5" translate="no">
              {group.tools.map((tool) => (
                <li key={tool} className="flex items-baseline gap-2 text-[15px] font-medium transition-colors hover:text-accent">
                  <span className="text-accent" aria-hidden="true">—</span>
                  {tool}
                </li>
              ))}
            </ul>
            <span className="rule-x bottom-0" />
            <span className="rule-y right-0 left-auto hidden sm:block" />
          </div>
        ))}
      </div>
    </section>
  );
}
