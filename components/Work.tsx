"use client";

import { useRef } from "react";
import { ArrowUpRight, Github, House, Lock } from "lucide-react";
import { track } from "@vercel/analytics";
import SectionHead from "@/components/SectionHead";
import Shot from "@/components/Shot";
import type { Dictionary } from "@/lib/i18n";
import type { Project } from "@/lib/dictionaries/types";
import { gsap, onEnter, useGsap } from "@/lib/useGsap";

type T = Dictionary["work"];

// Address shown in the browser frame of each web project
const DOMAINS: Record<string, string> = { encuadre: "encuadre", portfolio: "mortegadev.com", lydia: "lydiapsicologia.com" };

// Widths of the lines in the redacted document, as % of the page: dark ones are blacked out
const REDACTED = [
  [62, 1], [88, 0], [74, 1], [40, 0], [92, 1], [56, 0], [80, 1], [68, 1], [34, 0], [86, 1], [52, 0],
] as const;

const veil = <span className="scan-veil" aria-hidden="true" />;

function Media({ project, t }: { project: Project; t: T }) {
  const { media, title, id } = project;

  if (media.kind === "redacted") {
    return (
      <figure className="redacted relative m-0 flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[10px] bg-white p-[7%] text-[#121110] shadow-[0_0_0_1px_rgba(0,0,0,.1),0_40px_80px_-40px_rgba(0,0,0,.45)]">
        <div className="flex flex-col gap-[3.2%]" aria-hidden="true">
          {REDACTED.map(([w, dark], i) => (
            <span key={i} className={`redact-bar block origin-left ${dark ? "h-[clamp(10px,1.6vw,20px)] bg-[#121110]" : "h-[2px] bg-black/15"}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <figcaption className="mt-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-black/55">
          <Lock size={14} />
          {t.redacted}
        </figcaption>
      </figure>
    );
  }

  if (media.kind === "phones") {
    return (
      <div className="grid grid-cols-3 items-start gap-[5%] px-[3%]">
        {media.shots.map((shot, i) => (
          <figure key={i} className={`device device-phone relative m-0 ${i === 1 ? "mt-[14%]" : i === 2 ? "mt-[5%]" : ""}`}>
            <div className="screen relative overflow-hidden leading-[0]">
              <Shot shot={shot} alt={`${title} ${i + 1}`} sizes="(min-width: 1024px) 190px, 28vw" className="h-auto w-full" />
              {veil}
            </div>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="relative pb-[9%] pr-[9%]">
      <figure className="device device-browser relative m-0">
        <div className="flex h-7 items-center gap-1.5 bg-[#ececec] px-3" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-black/20" />
          <i className="h-2 w-2 rounded-full bg-black/20" />
          <i className="h-2 w-2 rounded-full bg-black/20" />
          <span className="mx-auto -translate-x-4 rounded-md bg-white/80 px-3.5 py-1 font-mono text-[11px] text-[#666]">{DOMAINS[id] ?? id}</span>
        </div>
        <div className="relative leading-[0]">
          <Shot shot={media.main} alt={`${title} desktop`} sizes="(min-width: 1024px) 620px, 90vw" className="h-auto w-full" />
          {veil}
        </div>
      </figure>
      <figure className="device device-phone absolute bottom-0 right-0 m-0 w-[23%] !rounded-[16px] !p-1">
        <div className="screen relative overflow-hidden leading-[0] !rounded-[12px]">
          <Shot shot={media.mobile} alt={`${title} mobile`} sizes="(min-width: 1024px) 150px, 22vw" className="h-auto w-full" />
          {veil}
        </div>
      </figure>
    </div>
  );
}

export default function Work({ t }: { t: T }) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (q) => {
    const intros = new Map<Element, gsap.core.Timeline>();
    const scans = new Map<Element, gsap.core.Timeline>();
    q(".spread").forEach((sp) => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      intros.set(sp, tl);
      tl.from(sp.querySelector(".spread-n"), { yPercent: 100, opacity: 0, duration: 0.6 })
        .from(sp.querySelector(".spread-title"), { yPercent: 100, skewX: -14, opacity: 0, duration: 0.8 }, 0)
        .from(sp.querySelectorAll(".device-browser, .redacted"), { y: 60, opacity: 0, duration: 0.9 }, 0.1)
        .from(sp.querySelectorAll(".device-phone"), { y: -150, rotation: (i: number) => [-10, 8, -5][i % 3], opacity: 0, stagger: 0.1, duration: 1, ease: "bounce.out" }, 0.25)
        .from(sp.querySelectorAll(".spread-spec > *"), { x: 30, opacity: 0, stagger: 0.05, duration: 0.7 }, 0.2);
      const bars = sp.querySelectorAll(".redact-bar");
      if (bars.length) tl.from(bars, { scaleX: 0, duration: 0.7, stagger: 0.07 }, 0.4);

      // A scan line crosses the screenshots and leaves them in colour
      const stage = sp.querySelector<HTMLElement>(".spread-stage");
      const veils = [...sp.querySelectorAll<HTMLElement>(".scan-veil")];
      const line = sp.querySelector<HTMLElement>(".scan-line");
      if (!stage || !line || !veils.length) return;
      gsap.set(veils, { clipPath: "inset(0 0 0 0%)" });
      const scan = { p: 0 };
      const paint = () => {
        const s = stage.getBoundingClientRect();
        const x = s.left + s.width * scan.p;
        line.style.left = `${scan.p * 100}%`;
        veils.forEach((v) => {
          const r = v.getBoundingClientRect();
          const k = Math.min(1, Math.max(0, (x - r.left) / (r.width || 1)));
          v.style.clipPath = `inset(0 0 0 ${k * 100}%)`;
        });
      };
      const run = gsap.timeline({ paused: true })
        .set(line, { opacity: 1 })
        .to(scan, { p: 1, duration: 1.5, ease: "power2.inOut", onUpdate: paint })
        .to(line, { opacity: 0, duration: 0.3 });
      scans.set(stage, run);
    });
    const stopIntro = onEnter([...intros.keys()], (el) => intros.get(el)?.play(), "0px 0px -28% 0px");
    const stopScan = onEnter([...scans.keys()], (el) => scans.get(el)?.play(), "0px 0px -40% 0px");
    // Big titles slide gently against the scroll
    if (window.innerWidth >= 768)
      q(".spread-title").forEach((el) =>
        gsap.fromTo(el, { x: 20 }, { x: -20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } })
      );
    return () => {
      stopIntro();
      stopScan();
    };
  });

  return (
    <section id="work" ref={ref} className="relative">
      <SectionHead n="01" title={t.heading} note={t.note} />

      {t.projects.map((p) => (
        <article key={p.id} className="spread relative grid grid-cols-1 md:grid-cols-[90px_minmax(0,7fr)_minmax(0,3fr)]">
          <div className="gutter pt-8 md:pt-7">
            <span className="spread-n display block text-[54px] leading-none text-accent">{p.n}</span>
          </div>

          <div className="gutter pb-6 pt-3 md:pb-10 md:pt-7">
            <div className="mb-6 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <h3 className="spread-title display text-[clamp(40px,6vw,92px)] leading-[0.98]">{p.title}</h3>
              {p.status && (
                <span data-write className="hand inline-flex items-center gap-2 text-[clamp(26px,2.8vw,42px)] text-accent">
                  {p.status === "confidential" && <Lock size={22} strokeWidth={2.4} />}
                  {p.status === "private" && <House size={22} strokeWidth={2.4} />}
                  {t[p.status]}
                </span>
              )}
            </div>
            <div className="spread-stage relative" data-lens>
              <Media project={p} t={t} />
              <span className="scan-line pointer-events-none absolute -bottom-2.5 -top-2.5 left-0 z-[5] w-[3px] bg-accent opacity-0 shadow-[0_0_18px_var(--accent)]" aria-hidden="true" />
            </div>
          </div>

          <div className="spread-spec gutter flex flex-col gap-0 pb-12 pt-2 md:pb-10 md:pt-8">
            <p className="mb-5 text-[15px] font-semibold leading-snug">{p.summary}</p>
            <div className="border-t border-line py-3">
              <h4 className="cap mb-1.5 text-muted">
                {p.heading[0]}
                <span className="text-accent">{p.heading[1]}</span>
                {p.heading[2]}
              </h4>
              <p className="text-sm leading-relaxed">{p.body}</p>
            </div>
            <div className="border-t border-line py-3">
              <h4 className="cap mb-1.5 text-muted">
                {t.stack[0]}
                <span className="text-accent">{t.stack[1]}</span>
              </h4>
              <p className="text-sm" translate="no">{p.stack.join(" · ")}</p>
            </div>
            {p.stats && (
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line py-3">
                {p.stats.map(([value, label]) => (
                  <div key={label}>
                    <dd className="display text-[26px] text-accent">{value}</dd>
                    <dt className="cap text-muted">{label}</dt>
                  </div>
                ))}
              </dl>
            )}
            {p.links && (
              <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-4">
                {p.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track(link.kind === "code" ? "project_code" : "project_site", { project: p.id })}
                    className="cap group inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-paper transition-colors hover:bg-accent hover:text-on-accent"
                  >
                    {link.kind === "code" && <Github size={14} />}
                    {link.kind === "code" ? t.code : t.site}
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <span className="rule-y left-[90px] hidden md:block" />
          <span className="rule-y left-[calc(90px+(100%-90px)*0.7)] hidden md:block" />
          <span className="rule-x bottom-0" />
        </article>
      ))}
    </section>
  );
}
