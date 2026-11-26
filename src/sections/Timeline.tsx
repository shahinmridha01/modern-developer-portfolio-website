import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, type TimelineItem } from "../lib/data";
import { DrawRule, Reveal, Section, SectionHead } from "../components/ui";

const TABS = [
  { id: "experience", label: "Experience", icon: Briefcase, data: EXPERIENCE },
  { id: "education", label: "Education", icon: GraduationCap, data: EDUCATION },
  { id: "certifications", label: "Certifications", icon: Award, data: CERTIFICATIONS },
] as const;

export default function Timeline() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("experience");
  const reduce = useReducedMotion();
  const tab = TABS.find((t) => t.id === active)!;

  return (
    <Section id="journey">
      <SectionHead
        headingId="journey-heading"
        align="split"
        index="05"
        label="Experience & Education"
        title={
          <>
            The <span className="text-green">route</span> so far.
          </>
        }
        lede="Roles, degrees and the certificates worth mentioning — in the order they happened."
      />

      {/* segmented control */}
      <Reveal>
        <div
          role="tablist"
          aria-label="Career timeline"
          className="mt-12 inline-flex flex-wrap gap-1 rounded-full border border-line bg-panel p-1"
        >
          {TABS.map((t) => {
            const on = t.id === active;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={on}
                onClick={() => setActive(t.id)}
                className={`relative flex h-10 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium transition-colors duration-200 ${
                  on ? "text-ongreen" : "text-body hover:text-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-green"
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                <Icon className="relative h-4 w-4" strokeWidth={1.8} />
                <span className="relative">{t.label}</span>
                <span className="mono-label tnum relative text-[9px] opacity-70">
                  {String(t.data.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.ol
          key={active}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 pl-6 sm:pl-10"
        >
          {/* the vertical rule */}
          <span
            aria-hidden
            className="absolute bottom-3 left-[3px] top-3 w-px bg-line"
          />

          {tab.data.map((item: TimelineItem, i) => (
            <li key={item.period + item.role} className="relative pb-11 last:pb-1">
              {/* engraved node */}
              <span
                aria-hidden
                className={`absolute -left-6 top-2 h-[7px] w-[7px] rounded-full border bg-base sm:-left-10 ${
                  i === 0 ? "border-green" : "border-line"
                }`}
                style={{
                  boxShadow: i === 0 ? "0 0 12px var(--c-green)" : undefined,
                }}
              />

              <Reveal delay={i * 0.06}>
                <div className="grid gap-3 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <p className="mono-label tnum text-green">{item.period}</p>
                    <p className="mono-label mt-2 text-mute">{item.place}</p>
                  </div>

                  <div className="md:col-span-9">
                    <h3 className="font-display text-[clamp(1.2rem,2.2vw,1.55rem)] font-medium text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-[15.5px] text-body">{item.org}</p>
                    <ul className="mt-4 space-y-2.5">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex gap-3 text-[15px] leading-relaxed text-body"
                        >
                          <span
                            aria-hidden
                            className="mt-[9px] h-px w-4 shrink-0 bg-green"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {i < tab.data.length - 1 && <DrawRule className="mt-10 opacity-60" />}
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </Section>
  );
}
