import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../lib/data";
import { Reveal, Section, SectionHead } from "../components/ui";

export default function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <Section id="testimonials" className="relative">
      <SectionHead
        headingId="testimonials-heading"
        align="split"
        index="06"
        label="Testimonials"
        title={
          <>
            What clients <span className="text-green">actually said</span>.
          </>
        }
        lede="Three of them, unedited, with the number they cared about attached."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative flex flex-col overflow-hidden rounded-xl border bg-panel p-6 transition-colors duration-300 ${
              i === 1
                ? "border-green/45 md:-mt-6"
                : "border-line hover:border-green/60"
            }`}
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-green transition-transform duration-500 group-hover:scale-x-100"
            />

            <div className="flex items-center justify-between">
              <span className="mono-label tnum text-mute">0{i + 1}</span>
              <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-green text-green" strokeWidth={0} />
                ))}
              </span>
            </div>

            <blockquote className="mt-5 flex-1 text-[15.5px] leading-relaxed text-ink">
              <span aria-hidden className="mr-1 font-display text-green">
                &ldquo;
              </span>
              {t.quote}
              <span aria-hidden className="font-display text-green">
                &rdquo;
              </span>
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line">
                <img
                  src={t.image}
                  alt={t.name}
                  width={256}
                  height={256}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover portrait-tone transition-all duration-500 group-hover:scale-105"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[14.5px] font-medium text-ink">
                  {t.name}
                </span>
                <span className="mono-label block truncate text-mute">{t.role}</span>
              </span>
            </figcaption>

            <p className="mono-label mt-4 flex items-center gap-2 rounded-md border border-line bg-raised px-3 py-2 text-green">
              <span aria-hidden className="h-1 w-1 rounded-full bg-green" />
              {t.metric}
            </p>
          </motion.figure>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mono-label mt-10 flex flex-wrap items-center gap-3 text-mute">
          <span aria-hidden className="h-px w-10 bg-line" />
          24 clients · 9 repeat engagements · 4.9/5 average rating
        </p>
      </Reveal>
    </Section>
  );
}
