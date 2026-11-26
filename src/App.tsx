import { useEffect, useState } from "react";
import { BackToTop, Footer, Nav, Rail, useTheme } from "./components/Chrome";
import { NAV } from "./lib/data";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Testimonials from "./sections/Testimonials";
import Timeline from "./sections/Timeline";

const TRACK = [{ id: "top", label: "Top", index: "00" }, ...NAV];

export default function App() {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = TRACK.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const current = TRACK.find((t) => t.id === active) ?? TRACK[0];

  return (
    <div className="min-h-screen bg-base text-body">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-green focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-ongreen"
      >
        Skip to content
      </a>

      <Rail activeIndex={current.index} activeLabel={current.label} />
      <Nav theme={theme} toggle={toggle} active={active} />

      <div className="xl:pl-[72px]">
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Timeline />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>

      <BackToTop />
    </div>
  );
}
