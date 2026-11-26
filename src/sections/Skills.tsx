import { motion, useReducedMotion } from "framer-motion";
import { Database, Layout, Server, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "../lib/data";
import { DrawRule, Reveal, Section, SectionHead } from "../components/ui";

const ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <Section id="skills">
      <SectionHead
        headingId="skills-heading"
        align="split"
        index="02"
        label="Skills & Technologies"
        title={
          <>
            The stack I reach for <span className="text-green">first</span>.
          </>
        }
        lede="Organised by layer. Levels are honest self-assessments against the work I've shipped — not a wish list."
      />

      <div className="mt-14">
        <DrawRule />
        {SKILL_GROUPS.map((group, gi) => {
          const Icon = ICONS[group.id] ?? Layout;
          return (
            <Reveal key={group.id} delay={gi * 0.05}>
              <div className="grid gap-8 border-b border-line py-10 md:grid-cols-12 md:gap-8">
                <header className="md:col-span-4">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden
                      className="mono-label grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-raised text-green"
                    >
                      {group.index}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2.5 font-display text-[22px] font-medium text-ink">
                        <Icon className="h-[18px] w-[18px] text-green" strokeWidth={1.8} />
                        {group.title}
                      </h3>
                      <p className="mt-2 max-w-xs text-[14.5px] leading-relaxed text-body">
                        {group.blurb}
                      </p>
                      <p className="mono-label tnum mt-3 text-mute">
                        {String(group.skills.length).padStart(2, "0")} technologies
                      </p>
                    </div>
                  </div>
                </header>

                <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:col-span-8">
                  {group.skills.map((s, si) => (
                    <li key={s.name} className="group">
                      <div className="flex items-center gap-3">
                        <span className="mono-label grid h-7 min-w-[34px] place-items-center rounded border border-line bg-raised px-1.5 text-[10px] text-mute transition-colors group-hover:border-green group-hover:text-green">
                          {s.tag}
                        </span>
                        <span className="text-[14.5px] text-ink">{s.name}</span>
                        <span className="mono-label tnum ml-auto text-mute transition-colors group-hover:text-ink">
                          {s.level}
                        </span>
                      </div>
                      <div
                        aria-hidden
                        className="relative mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-line"
                      >
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full bg-green"
                          initial={reduce ? false : { width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{
                            duration: 0.85,
                            delay: 0.1 + si * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            boxShadow:
                              "0 0 10px color-mix(in srgb, var(--c-green) 50%, transparent)",
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
