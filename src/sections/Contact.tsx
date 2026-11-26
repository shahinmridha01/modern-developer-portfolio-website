import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PROFILE } from "../lib/data";
import { Reveal, Section, SectionHead } from "../components/ui";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please tell me your name.";
  else if (f.name.trim().length < 2) e.name = "That looks a little short.";

  if (!f.email.trim()) e.email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(f.email.trim()))
    e.email = "That email doesn't look valid.";

  if (!f.subject.trim()) e.subject = "Add a short subject line.";
  else if (f.subject.trim().length < 3) e.subject = "A few more characters, please.";

  if (!f.message.trim()) e.message = "Tell me a little about the project.";
  else if (f.message.trim().length < 20)
    e.message = `A little more detail helps — ${20 - f.message.trim().length} characters to go.`;

  return e;
}

const FIELD =
  "w-full rounded-lg border border-line bg-raised px-4 py-3 text-[15px] text-ink placeholder:text-mute outline-none transition-colors duration-200 focus:border-green";

export default function Contact() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: ev.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };

  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(e).length) {
      setState("error");
      return;
    }
    setState("sending");
    window.setTimeout(() => setState("sent"), 900);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setState("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <Section id="contact" className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[520px]"
        style={{
          background:
            "radial-gradient(55% 60% at 30% 100%, color-mix(in srgb, var(--c-green) 10%, transparent), transparent 72%)",
        }}
      />

      <SectionHead
        headingId="contact-heading"
        align="split"
        index="07"
        label="Contact"
        title={
          <>
            Let&rsquo;s Build Something
            <br className="hidden sm:block" /> <span className="text-green">Amazing Together</span>.
          </>
        }
        lede="Tell me what you're building, the deadline and the budget range. You'll get a real reply — usually within twelve hours."
      />

      <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
        {/* details column */}
        <div className="md:col-span-5">
          <Reveal>
            <ul className="space-y-0 border-t border-line">
              <li className="group flex items-center gap-4 border-b border-line py-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-raised text-green">
                  <Mail className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mono-label block text-mute">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-[15.5px] text-ink transition-colors hover:text-green"
                  >
                    {PROFILE.email}
                  </a>
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-mute transition-colors hover:border-green hover:text-green"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green" />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.7} />
                  )}
                </button>
              </li>

              <li className="flex items-center gap-4 border-b border-line py-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-raised text-green">
                  <Phone className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mono-label block text-mute">Phone</span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                    className="tnum block text-[15.5px] text-ink transition-colors hover:text-green"
                  >
                    {PROFILE.phone}
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-4 border-b border-line py-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-raised text-green">
                  <MapPin className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mono-label block text-mute">Location</span>
                  <span className="block text-[15.5px] text-ink">{PROFILE.location}</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="plate grain relative mt-6 overflow-hidden rounded-xl p-6">
              <div className="relative z-[2]">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-mute">Availability</span>
                  <span className="flex items-center gap-2 text-green">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
                    </span>
                    <span className="mono-label">Open</span>
                  </span>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-body">
                  Booking projects from{" "}
                  <span className="text-ink">mid-March</span>. Two sprint slots left this
                  quarter — retainer clients get priority.
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="mono-label text-mute">Reply time</dt>
                    <dd className="tnum font-display text-[22px] font-medium text-ink">&lt; 12h</dd>
                  </div>
                  <div>
                    <dt className="mono-label text-mute">Timezone</dt>
                    <dd className="tnum font-display text-[22px] font-medium text-ink">UTC+6</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-6">
              <p className="mono-label text-mute">Elsewhere</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PROFILE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-4 text-[13.5px] text-body transition-colors hover:border-green hover:text-green"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* form column */}
        <div className="md:col-span-7">
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-xl border border-line bg-panel p-6 sm:p-8">
              <div className="ruler absolute inset-x-0 top-0 h-3 opacity-70" aria-hidden />

              <AnimatePresence mode="wait">
                {state === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full border border-green bg-greendeep">
                      <Check className="h-7 w-7 text-green" strokeWidth={2.4} />
                    </span>
                    <h3 className="mt-6 font-display text-[26px] font-medium text-ink">
                      Message received.
                    </h3>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-body">
                      Thanks {values.name.split(" ")[0]} — your note is in my inbox. I reply to
                      every enquiry within twelve hours, usually much sooner.
                    </p>
                    <p className="mono-label mt-5 text-green">
                      Ticket #AH-{String(Math.floor(Math.random() * 9000) + 1000)}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-7 inline-flex h-10 items-center gap-2 rounded-full border border-line px-5 text-[14px] text-ink transition-colors hover:border-green hover:text-green"
                    >
                      <X className="h-4 w-4" />
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pt-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="mono-label text-mute">Project enquiry</span>
                      <span className="mono-label tnum text-mute">01 — 04</span>
                    </div>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <Field
                        id="name"
                        label="Your name"
                        value={values.name}
                        onChange={set("name")}
                        onBlur={blur("name")}
                        error={touched.name ? errors.name : undefined}
                        placeholder="Jordan Reyes"
                        autoComplete="name"
                      />
                      <Field
                        id="email"
                        label="Email address"
                        type="email"
                        value={values.email}
                        onChange={set("email")}
                        onBlur={blur("email")}
                        error={touched.email ? errors.email : undefined}
                        placeholder="jordan@company.com"
                        autoComplete="email"
                      />
                    </div>

                    <div className="mt-5">
                      <Field
                        id="subject"
                        label="Subject"
                        value={values.subject}
                        onChange={set("subject")}
                        onBlur={blur("subject")}
                        error={touched.subject ? errors.subject : undefined}
                        placeholder="New storefront build — Q2"
                      />
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="message"
                        className="mono-label mb-2 block text-mute"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        value={values.message}
                        onChange={set("message")}
                        onBlur={blur("message")}
                        placeholder="A paragraph about the product, the timeline and what success looks like."
                        aria-invalid={!!(touched.message && errors.message)}
                        className={`${FIELD} resize-y leading-relaxed ${
                          touched.message && errors.message ? "border-[#FF5C7A]" : ""
                        }`}
                      />
                      <div className="mt-2 flex items-start justify-between gap-4">
                        <p
                          className="text-[13px] leading-snug"
                          role={touched.message && errors.message ? "alert" : undefined}
                        >
                          {touched.message && errors.message && (
                            <span className="flex items-center gap-1.5 text-[#FF5C7A]">
                              <X className="h-3.5 w-3.5" />
                              {errors.message}
                            </span>
                          )}
                        </p>
                        <span className="mono-label tnum shrink-0 text-mute">
                          {values.message.trim().length} chars
                        </span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {state === "error" && errorCount > 0 && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 flex items-center gap-2 rounded-lg border border-[#FF5C7A]/40 bg-[#FF5C7A]/10 px-4 py-3 text-[14px] text-[#FF8A9E]"
                          role="alert"
                        >
                          <X className="h-4 w-4 shrink-0" />
                          {errorCount === 1
                            ? "One field still needs attention."
                            : `${errorCount} fields still need attention.`}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-6">
                      <button
                        type="submit"
                        disabled={state === "sending"}
                        className="group inline-flex h-12 min-w-[190px] items-center justify-center gap-2.5 rounded-full bg-green px-7 text-[15px] font-medium text-ongreen transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                      >
                        {state === "sending" ? (
                          <>
                            <span
                              aria-hidden
                              className="h-4 w-4 animate-spin rounded-full border-2 border-ongreen/30 border-t-ongreen"
                            />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send message
                            <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </>
                        )}
                      </button>
                      <p className="mono-label text-mute">
                        Or email directly — {PROFILE.email}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Field({
  id,
  label,
  error,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mono-label mb-2 block text-mute">
        {label}
      </label>
      <input
        id={id}
        type={rest.type ?? "text"}
        value={rest.value}
        onChange={rest.onChange}
        onBlur={rest.onBlur}
        placeholder={rest.placeholder}
        autoComplete={rest.autoComplete}
        aria-invalid={!!error}
        className={`${FIELD} ${error ? "border-[#FF5C7A]" : ""}`}
      />
      <p className="mt-2 min-h-[18px] text-[13px] leading-snug" role={error ? "alert" : undefined}>
        {error && (
          <span className="flex items-center gap-1.5 text-[#FF5C7A]">
            <X className="h-3.5 w-3.5 shrink-0" />
            {error}
          </span>
        )}
      </p>
    </div>
  );
}
