"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownToLine, Globe } from "lucide-react";
import { track } from "@vercel/analytics";
import SpinBadge from "@/components/SpinBadge";
import { gsap, useGsap } from "@/lib/useGsap";
import type { Dictionary } from "@/lib/i18n";

const NAME = "MARIO ORTEGA";

export default function Hero({ t, cv }: { t: Dictionary["hero"]; cv: string }) {
  const ref = useRef<HTMLElement>(null);
  const [role, level] = t.role.split("|").map((s) => s.trim());

  useGsap(ref, (q) => {
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .from(q(".hero-l"), { yPercent: 110, skewY: 12, duration: 0.9, stagger: 0.045 }, 0.1)
      // A paper curtain lifts off the photo; the photo itself is painted from the first frame
      .fromTo(q(".hero-curtain"), { scaleY: 1 }, { scaleY: 0, duration: 1.4, ease: "expo.inOut" }, 0.35)
      .from(q(".hero-photo img"), { scale: 1.3, duration: 2 }, 0.35)
      .from(q(".hero-side > *"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8)
      .from(q(".hero-note"), { y: -220, rotation: -30, duration: 1.2, ease: "bounce.out" }, 0.9)
      .from(q(".hero-badge"), { scale: 0, rotation: -180, duration: 1.2, ease: "back.out(1.6)" }, 1);
    // A thin scan line keeps running down the photo (transform only, so nothing is laid out again)
    gsap.fromTo(q(".hero-scan"), { yPercent: 0 }, { yPercent: 100, duration: 3.5, repeat: -1, ease: "none" });
    // Name and photo drift apart as the hero scrolls away
    const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(q(".hero-name"), { yPercent: 30, ease: "none", scrollTrigger: st });
    gsap.to(q(".hero-photo img"), { yPercent: -8, ease: "none", scrollTrigger: st });
  });

  return (
    <section id="home" ref={ref} className="@container relative overflow-hidden md:h-[min(860px,calc(100svh-114px))] md:min-h-[620px]">
      {/* Anton's "MARIO ORTEGA" is ~5.36em wide (5.45 leaves a little air), so this size fills the row exactly */}
      <h1
        aria-label="Mario Ortega"
        translate="no"
        className="hero-name display relative z-[1] overflow-hidden whitespace-nowrap px-[var(--gutter)] pt-5 text-[calc((100cqw-2*var(--gutter))/5.45)] leading-[0.95]"
      >
        {[...NAME].map((c, i) => (
          <span key={i} aria-hidden="true" className="hero-l inline-block">
            {c === " " ? " " : c}
          </span>
        ))}
      </h1>

      <div className="relative mt-6 grid grid-cols-[1fr_auto] gap-6 px-[var(--gutter)] md:contents">
        <div className="hero-side z-[3] md:absolute md:left-[var(--gutter)] md:top-[38%] md:w-[min(300px,27%)]">
          <p className="display text-[clamp(22px,2.2vw,30px)] leading-[1.02]">
            {role}
            {level && (
              <>
                <br />
                <span className="text-accent">{level}</span>
              </>
            )}
          </p>
          <span className="my-[18px] block h-0.5 w-[30px] bg-foreground" />
          <p className="cap flex items-center gap-2.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            {t.where}
          </p>
        </div>

        <div className="hero-note tape relative z-[3] grid h-[96px] w-[112px] rotate-6 place-items-center bg-note p-2 text-center shadow-[0_8px_14px_-8px_rgba(0,0,0,.45)] md:absolute md:right-[70px] md:top-[36%] md:h-[120px] md:w-[136px]">
          <span className="hand -rotate-6 text-[22px] text-[#121110] md:text-[27px]">{t.available}</span>
        </div>
      </div>

      <div className="relative md:contents">
      <div className="hero-photo duotone relative z-[2] mx-auto mt-8 aspect-[.77] w-[68%] overflow-hidden [mask-image:linear-gradient(#000_80%,rgba(0,0,0,.5))] md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:w-[min(420px,34%)] md:-translate-x-1/2">
        <Image src="/mario-hero.webp" alt="Mario Ortega" fill priority sizes="(min-width: 768px) 420px, 68vw" className="object-cover object-[50%_35%]" />
        <span className="hero-scan absolute inset-0 border-t-2 border-white/70 mix-blend-overlay" aria-hidden="true" />
        <span className="hero-curtain absolute inset-0 z-[1] origin-top scale-y-0 bg-paper" aria-hidden="true" />
      </div>

      <SpinBadge
        text="MORTEGA DEV · MADRID · FULL STACK · "
        className="hero-badge absolute bottom-4 left-[var(--gutter)] z-[4] h-[84px] w-[84px] bg-accent text-on-accent md:bottom-[50px] md:h-[104px] md:w-[104px]"
      >
        <Globe size={30} strokeWidth={1.6} />
      </SpinBadge>
      </div>

      <div className="hero-side relative z-[3] flex flex-col items-start gap-5 px-[var(--gutter)] py-8 md:absolute md:bottom-[56px] md:right-[var(--gutter)] md:w-[min(330px,28%)] md:items-end md:p-0 md:text-right">
        <p className="text-[15px] leading-relaxed">{t.tagline}</p>
        <a
          href={cv}
          download
          onClick={() => track("cv_download", { from: "hero" })}
          className="cap group inline-flex items-center gap-3 bg-foreground px-5 py-3 text-paper transition-colors duration-300 hover:bg-accent hover:text-on-accent"
        >
          {t.cv}
          <ArrowDownToLine size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </div>

      <span className="rule-x bottom-0" />
    </section>
  );
}
