import { Compass, Quote, Target } from "lucide-react";
import { STATS } from "../lib/data";
import { CountUp, DrawRule, Reveal, Section, SectionHead } from "../components/ui";

const PRINCIPLES = [
  {
    icon: Target,
    title: "Ship, then sharpen",
    body: "A working increment in front of real users beats six weeks of speculation. I get to production early and refine against evidence.",
  },
  {
    icon: Compass,
    title: "Boring tech, on purpose",
    body: "Novelty belongs in the product, not the plumbing. I choose well-trodden, well-supported tools so the team can move fast in year three.",
  },
  {
    icon: Quote,
    title: "The interface is the argument",
    body: "Copy, spacing and latency persuade more than feature lists do. I treat performance and typography as product decisions.",
  },
];

const CURRENT = [
  { k: "Based in", v: "Dhaka, Bangladesh · UTC+6" },
  { k: "Focus", v: "React, Next.js, Node, PostgreSQL" },
  { k: "Status", v: "Open to freelance & full-time" },
  { k: "Languages", v: "Bengali (native), English (fluent)" },
  { k: "Currently reading", v: "Designing Data-Intensive Applications" },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHead
        headingId="about-heading"
        align="split"
        index="01"
        label="About"
        title={
          <>
            Six years of turning ambiguous ideas
            <br className="hidden sm:block" /> into <span className="text-green">shipped products</span>.
          </>
        }
      />

      <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-[19px] leading-[1.6] text-ink">
              I wrote my first serious line of code in a university lab in 2015 — a stubborn
              off-by-one in a pathfinding assignment that finally clicked at 2am. That feeling
              of a system resolving into place is still the whole reason I do this work.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-[16px] leading-relaxed text-body">
              Since then I&rsquo;ve moved from pixel-perfect marketing sites to multi-tenant
              platforms handling millions of events. I&rsquo;ve worked in agency sprints, in-house
              product teams and fully remote squads across four time zones — and the constant has
              been the same: understand the real problem, cut it down to the smallest honest
              solution, then build it properly.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-[16px] leading-relaxed text-body">
              My goal for the next chapter is to lead the technical side of a product I care
              about — owning architecture, mentoring engineers and still writing code every
              week. I care about accessibility, measurable performance and documentation that
              survives handover.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 space-y-0 border-t border-line">
              {PRINCIPLES.map((p, i) => (
                <div
                  key={p.title}
                  className="group grid gap-3 border-b border-line py-5 sm:grid-cols-[auto_1fr] sm:gap-6"
                >
                  <div className="flex items-center gap-3 sm:w-32">
                    <span className="mono-label tnum text-green">0{i + 1}</span>
                    <p.icon
                      className="h-4 w-4 text-mute transition-colors group-hover:text-green"
                      strokeWidth={1.7}
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-[17px] font-medium text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-body">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <aside className="md:col-span-5">
          <Reveal delay={0.1}>
            <div className="plate grain relative overflow-hidden rounded-xl p-6">
              <div className="relative z-[2]">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-mute">Currently</span>
                  <span className="mono-label tnum text-green">v6.0</span>
                </div>
                <div className="ruler mt-4 h-3 w-full opacity-70" aria-hidden />
                <dl className="mt-4">
                  {CURRENT.map((c) => (
                    <div
                      key={c.k}
                      className="flex flex-col gap-0.5 border-b border-line py-3 last:border-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="mono-label shrink-0 text-mute">{c.k}</dt>
                      <dd className="text-[14.5px] text-ink sm:text-right">{c.v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-green px-4 py-2 text-[13.5px] font-medium text-green transition-colors hover:bg-green hover:text-ongreen"
                >
                  Start a project →
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <figure className="mt-6 rounded-xl border border-line bg-raised p-6">
              <blockquote className="font-display text-[17px] leading-snug text-ink">
                &ldquo;Arman is the only contractor we&rsquo;ve hired twice. He questions the
                brief in the right places and never once question-marked a deadline.&rdquo;
              </blockquote>
              <figcaption className="mono-label mt-4 text-mute">
                Priya Raghunathan — Head of Product, Ledgerly
              </figcaption>
            </figure>
          </Reveal>
        </aside>
      </div>

      {/* instrument stat strip */}
      <div className="mt-20">
        <DrawRule />
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.07}
              className={`flex flex-col px-1 py-7 sm:px-6 ${
                i % 2 === 1 ? "border-l border-line" : ""
              } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${
                i === 2 || i === 3 ? "lg:border-l lg:border-line" : ""
              }`}
            >
              <dt className="order-2 mt-3">
                <span className="block text-[14.5px] text-ink">{s.label}</span>
                <span className="mono-label mt-1 block text-mute">{s.note}</span>
              </dt>
              <dd className="order-1 flex items-baseline gap-1 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-ink">
                <CountUp to={s.value} suffix={s.suffix} />
                <span className="text-green">.</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <DrawRule />
      </div>

    </Section>
  );
}
