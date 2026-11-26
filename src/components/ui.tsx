import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ── Hand-drawn AH monogram (the mark) ─────────────────────── */
export function Monogram({
  className = "h-8 w-8",
  accent = "var(--c-green)",
  ink = "currentColor",
}: {
  className?: string;
  accent?: string;
  ink?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Arman Hossain monogram"
      fill="none"
    >
      <path
        d="M7 41L15.5 7L24 41"
        stroke={ink}
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M9.7 31H22.3" stroke={accent} strokeWidth="3.4" strokeLinecap="square" />
      <path
        d="M30 7V41M43 7V41"
        stroke={ink}
        strokeWidth="3.4"
        strokeLinecap="square"
      />
      <path d="M30 26H43" stroke={ink} strokeWidth="3.4" strokeLinecap="square" />
    </svg>
  );
}

/* ── Machined entrance: short travel, crisp ease ───────────── */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

/* ── Section header: numbered mono index + rule ────────────── */
export function SectionHead({
  index,
  label,
  title,
  lede,
  align = "left",
  headingId,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: string;
  align?: "left" | "split";
  headingId?: string;
}) {
  return (
    <div
      className={
        align === "split"
          ? "grid gap-6 md:grid-cols-12 md:gap-8"
          : "max-w-3xl"
      }
    >
      <Reveal className={align === "split" ? "md:col-span-4" : ""}>
        <div className="flex items-center gap-3">
          <span className="mono-label tnum text-green">{index}</span>
          <span aria-hidden className="h-px w-6 bg-line" />
          <span className="mono-label text-mute">{label}</span>
        </div>
      </Reveal>
      <Reveal
        delay={0.08}
        className={align === "split" ? "md:col-span-8" : "mt-5"}
      >
        <h2 id={headingId} className="text-[clamp(2rem,5vw,3.4rem)] font-medium">
          {title}
        </h2>
        {lede && (
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-body">{lede}</p>
        )}
      </Reveal>
    </div>
  );
}

/* ── Hairline that draws itself ────────────────────────────── */
export function DrawRule({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`h-px w-full origin-left bg-line ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

/* ── Counting stat with tabular figures ────────────────────── */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tnum">
      {n}
      {suffix}
    </span>
  );
}

/* ── Section wrapper with consistent rhythm ────────────────── */
export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 px-6 py-20 sm:px-10 md:py-28 lg:px-16 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1240px]">{children}</div>
    </section>
  );
}

export const SECTION_HEADING_ID = (id: string) => `${id}-heading`;
