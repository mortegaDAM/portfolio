"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = { text: string; className?: string; children?: ReactNode };

// Round stamp with text running around it. It turns slowly and spins faster while you scroll.
export default function SpinBadge({ text, className = "", children }: Props) {
  const ring = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ring.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The turning itself is a CSS animation on the compositor; scrolling only changes its speed
    const spin = el.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 16000, iterations: Infinity });
    let lastY = window.scrollY;
    let calm = 0;
    const onScroll = () => {
      const y = window.scrollY;
      spin.playbackRate = Math.min(14, 1 + Math.abs(y - lastY) * 0.4);
      lastY = y;
      clearTimeout(calm);
      calm = window.setTimeout(() => (spin.playbackRate = 1), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(calm);
      spin.cancel();
    };
  }, []);

  return (
    <div className={`grid place-items-center rounded-full ${className}`} aria-hidden="true">
      <svg ref={ring} viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fill="currentColor" fontSize="8" fontWeight="700" letterSpacing="1" fontFamily="var(--font-inter)">
          <textPath href={`#${id}`} textLength="230" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}
