import { ArrowDownToLine, Github, Linkedin, Plus } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import SpinBadge from "@/components/SpinBadge";
import TrackedLink from "@/components/TrackedLink";
import { email, socials } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n";

type Props = { t: Dictionary["contact"]; footer: Dictionary["footer"]; cv: string };

export default function Contact({ t, footer, cv }: Props) {
  return (
    <footer id="contact" className="relative">
      <div className="relative grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="gutter @container relative pb-10 pt-16 md:py-14">
          <span className="cap text-muted">04</span>
          <h2 aria-label={t.label} className="display mt-3 text-[min(104px,14.5cqw)] leading-[0.88]" data-rise>
            <span className="block">{t.lines[0]}</span>
            <span className="block">{t.lines[1]}</span>
            <span className="block text-accent">{t.lines[2]}</span>
          </h2>
          <span data-write className="hand mt-3 text-[clamp(46px,5.4vw,80px)]">{t.note}</span>
        </div>
        <div className="gutter relative pb-14 md:py-14">
          <p className="mb-8 max-w-[46ch] leading-relaxed">{t.body}</p>
          <ContactForm t={t.form} />
          <span className="rule-y left-0 hidden md:block" />
        </div>
        <span className="rule-x bottom-0" />
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]">
        <div className="gutter flex flex-col gap-2 py-7">
          <span className="cap text-muted">{t.direct}</span>
          <a href={`mailto:${email}`} className="break-all text-[clamp(17px,1.6vw,21px)] font-semibold underline-offset-[6px] hover:text-accent hover:underline">
            {email}
          </a>
          <CopyEmail copy={t.copy} copied={t.copied} />
        </div>
        <div className="gutter relative flex flex-col items-start justify-center gap-4 py-7">
          <TrackedLink
            href={cv}
            download
            event="cv_download"
            data={{ from: "contact" }}
            className="cap group inline-flex items-center gap-3 bg-foreground px-5 py-3 text-paper transition-colors duration-300 hover:bg-accent hover:text-on-accent"
          >
            {t.cv}
            <ArrowDownToLine size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
          </TrackedLink>
          <div className="-ml-2.5 flex items-center">
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-accent">
              <Github size={20} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-accent">
              <Linkedin size={20} />
            </a>
          </div>
          <span className="rule-y left-0 hidden sm:block" />
        </div>
        <div className="gutter relative hidden items-center py-5 sm:flex">
          <SpinBadge text="MORTEGA DEV · MADRID · FULL STACK · " className="relative h-[124px] w-[124px] text-foreground">
            <Plus size={22} strokeWidth={1.5} />
          </SpinBadge>
          <span className="rule-y left-0" />
        </div>
        <span className="rule-x bottom-0" />
      </div>

      <div className="gutter flex flex-col items-center justify-between gap-3 py-5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted md:flex-row">
        <span className="text-[13px] font-extrabold tracking-[0.02em] text-foreground" translate="no">MARIO ORTEGA</span>
        <span>{footer.rights}</span>
        <span translate="no">MORTEGA DEV</span>
      </div>
    </footer>
  );
}
