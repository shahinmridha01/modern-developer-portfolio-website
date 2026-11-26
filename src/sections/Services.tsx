import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Gauge,
  Layers,
  LayoutPanelTop,
  Plug,
  Smartphone,
  Terminal,
} from "lucide-react";
import { SERVICES } from "../lib/data";
import { DrawRule, Reveal, Section, SectionHead } from "../components/ui";

const ICONS: Record<string, typeof Terminal> = {
  code: Terminal,
  layout: LayoutPanelTop,
  layers: Layers,
  mobile: Smartphone,
  gauge: Gauge,
  plug: Plug,
};

export default function Services() {
  const reduce = useReducedMotion();

  return (
    <Section id="services" className="relative">
      {/* soft instrument glow behind the list */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-[420px]"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in srgb, var(--c-green) 9%, transparent), transparent 70%)",
        }}
      />

      <SectionHead
        headingId="services-heading"
        align="split"
        index="04"
        label="Services"
        title={
          <>
            Six ways I can <span className="text-green">help</span>.
          </>
        }
        lede="Engagements run as fixed-scope sprints or monthly retainers. Every one ends with documentation and a handover call."
      />

      <div className="mt-14">
        <DrawRule />
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon] ?? Terminal;
          return (
            <Reveal key={s.index} delay={i * 0.05}>
              <a
                href="#contact"
                className="group grid items-start gap-4 border-b border-line py-8 transition-colors duration-300 hover:bg-panel md:grid-cols-12 md:gap-6 md:py-9"
              >
                <div className="flex items-center gap-4 md:col-span-1">
                  <span className="mono-label tnum text-green">{s.index}</span>
                </div>

                <div className="flex items-start gap-4 md:col-span-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-raised text-mute transition-colors duration-300 group-hover:border-green group-hover:text-green">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-display text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium leading-tight text-ink">
                    {s.title}
                  </h3>
                </div>

                <p className="text-[15px] leading-relaxed text-body md:col-span-4">
                  {s.desc}
                </p>

                <div className="md:col-span-3">
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="mono-label flex items-center gap-1.5 text-mute">
                        <span aria-hidden className="h-1 w-1 rounded-full bg-green" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <span className="mono-label mt-4 inline-flex items-center gap-1.5 text-mute transition-colors group-hover:text-green">
                    Enquire
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Engagement", v: "Fixed scope or retainer" },
            { k: "First response", v: "Within 12 hours" },
            { k: "Timezone overlap", v: "EU & US East morning" },
          ].map((t) => (
            <div key={t.k} className="plate rounded-xl p-5">
              <p className="mono-label text-mute">{t.k}</p>
              <p className="mt-2 font-display text-[17px] font-medium text-ink">{t.v}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-14"
      >
        <div className="ruler-major h-5 w-full opacity-60" />
      </motion.div>
    </Section>
  );
}
