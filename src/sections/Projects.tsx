import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Github } from "../components/BrandIcons";
import { PROJECTS, type Project } from "../lib/data";
import { Reveal, Section, SectionHead } from "../components/ui";

const SPAN: Record<Project["span"], string> = {
  wide: "lg:col-span-8",
  tall: "lg:col-span-8",
  std: "lg:col-span-4",
};
const RATIO: Record<Project["span"], string> = {
  wide: "aspect-[16/9]",
  tall: "aspect-[16/9]",
  std: "aspect-[4/3]",
};

function Card({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors duration-300 hover:border-green/60 ${SPAN[p.span]}`}
    >
      {/* green rule sweeps across on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-20 h-px origin-left scale-x-0 bg-green transition-transform duration-500 ease-out group-hover:scale-x-100"
        style={{ boxShadow: "0 0 10px var(--c-green)" }}
      />

      <div className={`relative w-full overflow-hidden ${RATIO[p.span]}`}>
        <img
          src={p.image}
          alt={`${p.title} — ${p.kicker}`}
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, color-mix(in srgb, var(--c-panel) 92%, transparent) 0%, color-mix(in srgb, var(--c-panel) 20%, transparent) 45%, transparent 100%)",
          }}
        />
        <span className="mono-label tnum absolute left-4 top-4 z-10 rounded border border-line bg-base/80 px-2 py-1 text-green backdrop-blur">
          {p.index}
        </span>
        <span className="mono-label tnum absolute right-4 top-4 z-10 rounded border border-line bg-base/80 px-2 py-1 text-mute backdrop-blur">
          {p.year}
        </span>
      </div>

      <div className="relative z-10 -mt-10 flex flex-1 flex-col p-5 sm:p-6">
        <p className="mono-label text-green">{p.kicker}</p>
        <h3 className="mt-2.5 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-tight text-ink">
          {p.title}
        </h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-body">{p.description}</p>

        <p className="mono-label mt-4 flex items-center gap-2 text-mute">
          <span aria-hidden className="h-1 w-1 rounded-full bg-green" />
          {p.metric}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {p.stack.map((t) => (
            <li
              key={t}
              className="mono-label rounded-full border border-line px-2.5 py-1 text-[9.5px] text-body"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
          <a
            href={p.live}
            className="group/btn inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-[13px] font-medium text-ongreen transition-transform duration-200 hover:-translate-y-0.5"
          >
            Live Demo
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
          <a
            href={p.repo}
            className="group/btn inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-green hover:text-green"
          >
            <Github className="h-3.5 w-3.5" />
            Repository
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="work">
      <SectionHead
        headingId="work-heading"
        align="split"
        index="03"
        label="Featured Projects"
        title={
          <>
            Selected work, <span className="text-green">measured</span> in outcomes.
          </>
        }
        lede="Six builds that shipped and stayed shipped — each with the number that mattered to the client."
      />

      <div className="mt-14 grid gap-5 sm:gap-6 lg:grid-cols-12">
        {PROJECTS.map((p, i) => (
          <Card key={p.title} p={p} i={i} />
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed border-line px-6 py-8 text-center">
          <p className="mono-label text-mute">Archive</p>
          <p className="max-w-lg font-display text-[19px] leading-snug text-ink">
            Another 41 projects live in the private archive — happy to walk you through the
            relevant ones on a call.
          </p>
          <a
            href="#contact"
            className="mt-1 inline-flex items-center gap-2 text-[14.5px] font-medium text-green underline-offset-4 hover:underline"
          >
            Request the full portfolio →
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
