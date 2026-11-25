type Props = { n: string; title: string; note?: string; aside?: string };

// Poster row that opens a section: number, big condensed title and a hand-written note.
export default function SectionHead({ n, title, note, aside }: Props) {
  return (
    <header className="gutter relative flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-6 pt-16 md:pt-24">
      <div className="flex flex-wrap items-end gap-x-5 gap-y-1 md:gap-x-8">
        <span className="cap pb-2 text-muted">{n}</span>
        <h2 className="display text-[clamp(46px,10vw,150px)]">{title}</h2>
        {note && (
          <span data-write className="hand mb-[0.6em] text-[clamp(26px,3vw,46px)] text-accent">
            {note}
          </span>
        )}
      </div>
      {aside && <p className="cap max-w-[34ch] pb-2 text-muted md:text-right">{aside}</p>}
      <span className="rule-x bottom-0" />
    </header>
  );
}
