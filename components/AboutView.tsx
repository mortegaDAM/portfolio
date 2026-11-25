"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownToLine, Mail } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import TrackedLink from "@/components/TrackedLink";
import { email } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n";
import { gsap, useGsap } from "@/lib/useGsap";

type Props = { t: Dictionary["about"]; cv: string; cvLabel: string };

export default function AboutView({ t, cv, cvLabel }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (q) => {
    gsap.from(q(".about-line"), { yPercent: 110, skewY: 10, duration: 1, ease: "expo.out", stagger: 0.1, delay: 0.1 });
    gsap.from(q(".about-intro"), { y: 30, opacity: 0, duration: 0.9, ease: "expo.out", delay: 0.4 });
    gsap.from(q(".about-photo"), { y: 80, rotation: 8, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.3 });
  });

  return (
    <main ref={ref} className="relative w-full">
      <section className="relative grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="gutter pb-10 pt-14 md:pb-14 md:pt-20">
          <h1 aria-label={t.label} className="display text-[clamp(64px,10vw,150px)] leading-[0.88]">
            <span className="-mt-[0.16em] block overflow-hidden pb-[0.04em] pt-[0.16em]"><span className="about-line block">{t.lines[0]}</span></span>
            <span className="-mt-[0.16em] block overflow-hidden pb-[0.04em] pt-[0.16em]"><span className="about-line block text-accent">{t.lines[1]}</span></span>
          </h1>
          <span data-write className="hand mt-4 text-[clamp(40px,4.6vw,68px)] text-accent">{t.note}</span>
          <p className="about-intro mt-8 max-w-[58ch] text-[clamp(16px,1.35vw,19px)] leading-[1.55]">{t.intro}</p>
        </div>
        <div className="gutter relative flex items-center justify-center pb-14 md:py-14">
          <figure className="about-photo tape relative m-0 w-full max-w-[460px] rotate-[-1.5deg] bg-white p-2.5 pb-10 shadow-[0_14px_30px_-14px_rgba(0,0,0,.5)]">
            <div className="relative aspect-[1.19] overflow-hidden">
              <Image src="/mario-about.webp" alt="Mario Ortega" fill sizes="(min-width: 768px) 440px, 90vw" className="object-cover grayscale-[1] contrast-[1.1]" priority />
            </div>
            <figcaption className="hand absolute bottom-2 left-4 text-[26px] text-[#121110]" translate="no">Mario · Madrid</figcaption>
          </figure>
          <span className="rule-y left-0 hidden md:block" />
        </div>
        <span className="rule-x bottom-0" />
      </section>

      <section className="relative grid grid-cols-1 md:grid-cols-3">
        {t.blocks.map((block, i) => (
          <div key={block.title} className="relative px-[var(--gutter)] py-10" data-rise>
            <span className="cap text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="display mt-2 text-[clamp(30px,3vw,42px)]">{block.title}</h2>
            <p className="mt-4 leading-relaxed">{block.body}</p>
            {i > 0 && <span className="rule-y left-0 hidden md:block" />}
            <span className="rule-x bottom-0" />
          </div>
        ))}
      </section>

      <section className="gutter relative flex flex-wrap items-center gap-x-8 gap-y-5 py-12">
        <Magnetic>
          <a
            href={`mailto:${email}`}
            className="cap inline-flex items-center gap-3 bg-foreground px-6 py-3.5 text-paper transition-colors duration-300 hover:bg-accent hover:text-on-accent"
          >
            {t.cta} <Mail size={15} />
          </a>
        </Magnetic>
        <TrackedLink
          href={cv}
          download
          event="cv_download"
          data={{ from: "about" }}
          className="cap group inline-flex items-center gap-2 border-b border-foreground pb-1 transition-colors hover:border-accent hover:text-accent"
        >
          {cvLabel}
          <ArrowDownToLine size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </TrackedLink>
      </section>
    </main>
  );
}
