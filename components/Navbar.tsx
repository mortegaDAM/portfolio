"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { email, socials } from "@/lib/i18n";
import type { Dictionary, Locale } from "@/lib/i18n";

// A cell of the poster's top row, divided from the previous one by a short rule
const cell = "relative flex items-center px-4 lg:px-5 before:absolute before:left-0 before:top-3 before:bottom-3 before:w-px before:bg-line";

export default function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const links = [
    { id: "work", label: t.work, href: `/${lang}#work`, scroll: true },
    { id: "journey", label: t.journey, href: `/${lang}#journey`, scroll: true },
    { id: "skills", label: t.skills, href: `/${lang}#skills`, scroll: true },
    { id: "about", label: t.about, href: `/${lang}/about`, scroll: false },
    { id: "contact", label: t.contact, href: `/${lang}#contact`, scroll: true },
  ];
  const other: Locale = lang === "es" ? "en" : "es";
  const pathname = usePathname();
  const isAbout = pathname.endsWith("/about");
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  // Same page in the other language; the cookie keeps the choice on later visits
  const otherHref = pathname.replace(/^\/(en|es)(?=\/|$)/, `/${other}`) || `/${other}`;
  const rememberLanguage = () => {
    document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`;
  };

  useEffect(() => {
    if (isAbout) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -40% 0px" }
    );
    const id = setTimeout(() => {
      ["home", "work", "journey", "skills", "contact"].forEach((s) => {
        const el = document.getElementById(s);
        if (el) io.observe(el);
      });
    }, 100);
    return () => {
      clearTimeout(id);
      io.disconnect();
    };
  }, [isAbout]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    el.scrollIntoView({ behavior: "smooth" });
  };
  const current = isAbout ? "about" : active;

  const toggleTheme = (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={t.theme}
      className="group grid h-10 w-10 place-items-center"
    >
      {/* Half-filled dot: violet paper by day, lime at night */}
      <span className="relative h-3.5 w-3.5 overflow-hidden rounded-full border-2 border-foreground transition-transform duration-500 group-hover:rotate-180">
        <span className="absolute inset-y-0 left-0 w-1/2 bg-foreground" />
      </span>
    </button>
  );

  return (
    <>
      <nav className="sticky top-0 z-50 flex h-[58px] items-stretch bg-paper">
        <Link href={`/${lang}`} className="flex items-center px-[var(--gutter)] text-[15px] font-extrabold tracking-[-0.01em]" translate="no">
          MARIO ORTEGA
        </Link>
        <span className={`${cell} cap hidden !text-[9px] !leading-[1.3] text-muted xl:flex`} translate="no">
          Full stack
          <br />
          Java · React
          <br />
          Madrid
        </span>

        <ul className="ml-auto hidden items-stretch lg:flex">
          {links.map((l) => (
            <li key={l.id} className={cell}>
              <Link
                href={l.href}
                onClick={l.scroll ? (e) => go(e, l.id) : undefined}
                className={`cap transition-colors hover:text-accent ${current === l.id ? "text-accent" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={`${cell} ml-auto !px-1 lg:ml-0`}>
          <Link href={otherHref} hrefLang={other} onClick={rememberLanguage} aria-label={`${t.switchToShort} · ${t.switchTo}`} className="cap grid h-10 w-10 place-items-center hover:text-accent">
            {t.switchToShort}
          </Link>
        </div>
        <div className={`${cell} !px-1`}>{toggleTheme}</div>
        <div className={`${cell} !px-1 lg:hidden`}>
          <button type="button" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open} className="grid h-10 w-10 place-items-center">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <span className="rule-x bottom-0" />
      </nav>

      {/* Full-screen menu on phones: a paper sheet that unrolls from the top (CSS only) */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={`gutter fixed inset-0 z-40 flex flex-col justify-center bg-paper pt-[58px] transition-[clip-path] duration-500 ease-[cubic-bezier(.7,0,.2,1)] lg:hidden ${open ? "[clip-path:inset(0_0_0%_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <li
              key={l.id}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              className={`border-b border-line transition-[opacity,translate] duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <Link
                href={l.href}
                onClick={l.scroll ? (e) => go(e, l.id) : () => setOpen(false)}
                className={`display flex items-baseline gap-4 py-3 text-[clamp(44px,12vw,72px)] ${current === l.id ? "text-accent" : ""}`}
              >
                <span className="cap text-muted">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="-ml-2.5 mt-10 flex items-center">
          {[
            { href: socials.github, label: "GitHub", icon: <Github size={20} /> },
            { href: socials.linkedin, label: "LinkedIn", icon: <Linkedin size={20} /> },
            { href: `mailto:${email}`, label: "Email", icon: <Mail size={20} /> },
          ].map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center text-muted hover:text-accent">
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
