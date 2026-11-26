import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUp,
  Check,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "../lib/data";
import { Monogram } from "./ui";

/* ── Theme ─────────────────────────────────────────────────── */
export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof document === "undefined") return "dark";
    return document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ah-theme", theme);
    } catch {
      /* storage unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#F4F2ED" : "#07080B");
  }, [theme]);

  return { theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) };
}

function ThemeToggle({
  theme,
  toggle,
  className = "",
}: {
  theme: string;
  toggle: () => void;
  className?: string;
}) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`relative flex h-9 w-[68px] items-center rounded-full border border-line bg-raised p-1 ${className}`}
    >
      <motion.span
        aria-hidden
        className="absolute h-7 w-7 rounded-full bg-green"
        animate={{ x: dark ? 0 : 34 }}
        transition={{ type: "spring", stiffness: 520, damping: 32 }}
        style={{ boxShadow: "0 0 14px color-mix(in srgb, var(--c-green) 55%, transparent)" }}
      />
      <span className="relative z-10 grid h-7 w-[34px] place-items-center">
        {dark ? (
          <Moon className="h-4 w-4" style={{ color: "var(--c-on-green)" }} strokeWidth={2.2} />
        ) : (
          <Sun className="h-4 w-4" style={{ color: "var(--c-on-green)" }} strokeWidth={2.2} />
        )}
      </span>
      <span className="relative z-10 grid h-7 w-[34px] place-items-center text-mute">
        {dark ? (
          <Sun className="h-4 w-4" strokeWidth={2} />
        ) : (
          <Moon className="h-4 w-4" strokeWidth={2} />
        )}
      </span>
    </button>
  );
}

/* ── Left instrument rail (>=1280px) ───────────────────────── */
export function Rail({ activeIndex, activeLabel }: { activeIndex: string; activeLabel: string }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  return (
    <aside
      aria-hidden
      className="fixed left-0 top-0 z-40 hidden h-screen w-[72px] flex-col items-center justify-between border-r border-line bg-base py-5 xl:flex"
    >
      <a href="#top" className="block" aria-label="Back to top">
        <Monogram className="h-8 w-8 text-ink" />
      </a>

      {/* engraved scroll ruler */}
      <div className="relative flex h-[46vh] w-full items-stretch justify-center">
        <div className="ruler-v absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 opacity-70" />
        <motion.div
          className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 origin-top bg-green"
          style={{ scaleY: progress }}
        />
        <span className="mono-label tnum absolute left-1 top-0 rotate-180 text-green [writing-mode:vertical-rl]">
          {activeIndex}
        </span>
      </div>

      <div className="flex flex-col items-center gap-4">
        <span
          className="mono-label whitespace-nowrap text-mute [writing-mode:vertical-rl]"
          style={{ transform: "rotate(180deg)" }}
        >
          {activeLabel}
        </span>
        <span aria-hidden className="h-8 w-px bg-line" />
        <span className="mono-label tnum text-mute">↑</span>
      </div>
    </aside>
  );
}

/* ── Top navigation ────────────────────────────────────────── */
export function Nav({
  theme,
  toggle,
  active,
}: {
  theme: string;
  toggle: () => void;
  active: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 xl:left-[72px] ${
          scrolled ? "glass border-b border-line" : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-6 sm:px-10 lg:px-16"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Arman Hossain — home">
            <Monogram className="h-7 w-7 text-ink transition-transform duration-300 group-hover:-translate-y-px" />
            <span className="font-display text-[15px] font-medium tracking-tight text-ink">
              Arman<span className="text-green">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV.map((item) => {
              const on = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={on ? "true" : undefined}
                    className={`relative flex items-baseline gap-1.5 whitespace-nowrap px-2.5 py-2 text-[13.5px] transition-colors ${
                      on ? "text-ink" : "text-body hover:text-ink"
                    }`}
                  >
                    <span className="mono-label tnum text-[9px] text-green opacity-70">
                      {item.index}
                    </span>
                    {item.label}
                    {on && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2.5 -bottom-0.5 h-px bg-green"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} toggle={toggle} className="hidden sm:flex" />
            <a
              href="#contact"
              className="hidden h-9 items-center gap-2 rounded-full bg-green px-4 text-[13px] font-medium text-ongreen transition-transform duration-200 hover:-translate-y-px xl:inline-flex"
            >
              Let&rsquo;s Talk
              <span aria-hidden className="h-1 w-1 rounded-full bg-ongreen" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-green hover:text-green xl:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="absolute inset-0 bg-base" />
            <div className="grain absolute inset-0" />
            <div className="relative z-10 flex h-full flex-col px-6 pt-5 sm:px-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Monogram className="h-7 w-7 text-ink" />
                  <span className="font-display text-[15px] font-medium text-ink">
                    Arman<span className="text-green">.</span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <ThemeToggle theme={theme} toggle={toggle} />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <ul className="mt-10 flex flex-col">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="mono-label tnum text-green">{item.index}</span>
                      <span className="font-display text-[28px] font-medium tracking-tight text-ink">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pb-10">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2 text-[15px] text-body"
                >
                  <Mail className="h-4 w-4 text-green" />
                  {PROFILE.email}
                </a>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mono-label text-mute transition-colors hover:text-green"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Footer ────────────────────────────────────────────────── */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line px-6 pb-10 pt-16 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram className="h-9 w-9 text-ink" />
              <div>
                <p className="font-display text-[17px] font-medium text-ink">Arman Hossain</p>
                <p className="mono-label text-mute">{PROFILE.role}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-body">
              Building modern, scalable and user-friendly web applications from Dhaka —
              available for freelance projects and full-time roles.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mono-label text-mute">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="group flex items-baseline gap-3 text-[14.5px] text-body transition-colors hover:text-ink"
                  >
                    <span className="mono-label tnum text-[9px] text-green opacity-60">
                      {n.index}
                    </span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="mono-label text-mute">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {PROFILE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 border-b border-line pb-2 text-[14.5px] text-body transition-colors hover:text-green"
                  >
                    <span className="flex items-center gap-2">
                      {s.label}
                      <span className="mono-label text-[9px] text-mute">{s.handle}</span>
                    </span>
                    <span
                      aria-hidden
                      className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ruler-major mt-14 h-4 w-full opacity-60" aria-hidden />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-mute">
            © {year} {PROFILE.name} — All rights reserved
          </p>
          <p className="mono-label flex items-center gap-2 text-mute">
            <Check className="h-3.5 w-3.5 text-green" />
            Built with React · Vite · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── Back to top ───────────────────────────────────────────── */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="glass fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full border border-line text-ink shadow-[0_8px_30px_var(--c-shadow)] transition-colors hover:border-green hover:text-green"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
