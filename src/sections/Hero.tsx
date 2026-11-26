import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { BRAND } from "../components/BrandIcons";
import { PROFILE } from "../lib/data";

const SOCIAL_ICON = BRAND;

function useTyping(words: string[], active: boolean) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!active) return;
    const word = words[i % words.length];
    let t: number;
    if (!deleting && len === word.length) {
      t = window.setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && len === 0) {
      t = window.setTimeout(() => {
        setDeleting(false);
        setI((v) => v + 1);
      }, 300);
    } else {
      t = window.setTimeout(
        () => setLen((l) => l + (deleting ? -1 : 1)),
        deleting ? 28 : 58,
      );
    }
    return () => clearTimeout(t);
  }, [len, deleting, i, words, active]);

  return words[i % words.length].slice(0, len);
}

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTyping(PROFILE.roles, !reduce);

  const ease = [0.16, 1, 0.3, 1] as const;
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: d, ease },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pb-14 pt-32 sm:px-10 lg:px-16 lg:pt-36"
    >
      {/* engraved scale across the top of the plate */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-16 z-20 px-6 sm:px-10 lg:px-16"
      >
        <div className="mx-auto w-full max-w-[1240px]">
          <div className="ruler h-6 w-full opacity-80" />
          <div className="flex w-full justify-between">
          {["00.00", "01.25", "02.50", "03.75", "05.00"].map((t) => (
            <span key={t} className="mono-label tnum -mt-1 text-[9px] text-mute">
              {t}
            </span>
          ))}
          </div>
        </div>
      </div>

      {/* portrait — bleeds off the right edge */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[46%] lg:block">
        <img
          src="images/hero-portrait.jpg"
          alt="Arman Hossain at his desk, lit by a green LED strip"
          width={1024}
          height={1536}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-[62%_30%] portrait-tone"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--c-base) 0%, color-mix(in srgb, var(--c-base) 55%, transparent) 34%, transparent 78%)",
          }}
        />
        <div aria-hidden className="duotone absolute inset-0" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: "linear-gradient(to top, var(--c-base), transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center">
        <div className="max-w-[46rem] lg:w-[60%] lg:max-w-none">
          <motion.div {...rise(0.05)} className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            <span className="mono-label text-green">Available for work</span>
            <span aria-hidden className="h-px w-8 bg-line" />
            <span className="mono-label text-mute">{PROFILE.location.split("·")[0]}</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...rise(0.12)}
            className="mt-7 font-display font-medium tracking-[-0.04em] text-ink"
          >
            <span className="block text-[clamp(1.1rem,2.4vw,1.6rem)] font-normal tracking-[-0.01em] text-body">
              Hi, I&rsquo;m
            </span>
            <span className="mt-1 block text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.86]">
              {PROFILE.first}
            </span>
            <span className="block text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.86] text-ink/85">
              {PROFILE.last}
            </span>
          </motion.h1>

          {/* the sweep: a green hairline drawn across the plate */}
          <motion.div
            aria-hidden
            className="mt-6 h-px w-full origin-left bg-green"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease }}
            style={{
              boxShadow: "0 0 12px color-mix(in srgb, var(--c-green) 60%, transparent)",
            }}
          />

          <motion.div {...rise(0.5)} className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="mono-label text-mute">&gt;</span>
            <span className="font-display text-[clamp(1.05rem,2.6vw,1.5rem)] font-medium text-green">
              {typed}
            </span>
            <span
              aria-hidden
              className="inline-block h-[1.05em] w-[0.5em] translate-y-[0.14em] bg-green"
              style={{ animation: reduce ? undefined : "blink 1s steps(1) infinite" }}
            />
            <style>{`@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}`}</style>
          </motion.div>

          <motion.p
            {...rise(0.58)}
            className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-body"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div {...rise(0.66)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-green px-6 text-[14.5px] font-medium text-ongreen transition-transform duration-200 hover:-translate-y-0.5"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-6 text-[14.5px] font-medium text-ink transition-colors duration-200 hover:border-green hover:text-green"
            >
              Let&rsquo;s Talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.ul
            {...rise(0.74)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            aria-label="Social profiles"
          >
            {PROFILE.socials.map((s) => {
              const Icon = SOCIAL_ICON[s.label as keyof typeof SOCIAL_ICON] ?? BRAND.GitHub;
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-2 text-body transition-colors hover:text-green"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="mono-label">{s.label}</span>
                    <span
                      aria-hidden
                      className="mono-label text-[9px] text-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* mobile / tablet portrait */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="relative mt-12 h-[300px] w-full overflow-hidden rounded-2xl border border-line sm:h-[380px] lg:hidden"
        >
          <img
            src="images/hero-portrait.jpg"
            alt="Arman Hossain at his desk, lit by a green LED strip"
            width={1024}
            height={1536}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[62%_28%] portrait-tone"
          />
          <div aria-hidden className="duotone absolute inset-0" />
        </motion.div>
      </div>

      <motion.div
        {...rise(0.9)}
        aria-hidden
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1240px] items-center gap-4"
      >
        <span className="mono-label text-mute">Scroll</span>
        <span className="h-px flex-1 bg-line" />
        <span className="mono-label tnum text-mute">01 / 07</span>
      </motion.div>
    </section>
  );
}
