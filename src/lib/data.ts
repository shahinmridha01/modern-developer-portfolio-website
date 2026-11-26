export const PROFILE = {
  name: "Arman Hossain",
  first: "Arman",
  last: "Hossain",
  role: "Full-Stack Web Developer",
  roles: [
    "Full-Stack Web Developer",
    "React & Next.js Engineer",
    "Node.js / API Architect",
    "UI-Focused Craftsman",
    "Performance Optimiser",
  ],
  location: "Dhaka, Bangladesh · Working worldwide (UTC+6)",
  email: "hello@armanhossain.dev",
  phone: "+880 1712 448 903",
  years: "6+",
  intro:
    "I design and build modern, scalable and user-friendly web applications — from the first Figma frame to the last production deploy. Six years of turning ambiguous product ideas into fast, accessible interfaces and the APIs behind them.",
  socials: [
    { label: "GitHub", handle: "@armanh", href: "https://github.com" },
    { label: "LinkedIn", handle: "in/armanhossain", href: "https://linkedin.com" },
    { label: "Facebook", handle: "/armanh.dev", href: "https://facebook.com" },
    { label: "X", handle: "@armanhossain", href: "https://x.com" },
  ],
};

export const STATS = [
  { value: 6, suffix: "+", label: "Years of experience", note: "Since 2019" },
  { value: 47, suffix: "", label: "Projects shipped", note: "18 in production today" },
  { value: 32, suffix: "", label: "Technologies mastered", note: "Front to infra" },
  { value: 24, suffix: "", label: "Happy clients", note: "9 repeat engagements" },
];

export type SkillGroup = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  skills: { name: string; tag: string; level: number }[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    index: "A",
    title: "Frontend",
    blurb: "Interfaces that feel instant and read clearly on every screen.",
    skills: [
      { name: "HTML5", tag: "HT", level: 98 },
      { name: "CSS3 / Sass", tag: "CS", level: 95 },
      { name: "JavaScript", tag: "JS", level: 96 },
      { name: "TypeScript", tag: "TS", level: 92 },
      { name: "React", tag: "Re", level: 95 },
      { name: "Next.js", tag: "Nx", level: 93 },
      { name: "Tailwind CSS", tag: "Tw", level: 97 },
    ],
  },
  {
    id: "backend",
    index: "B",
    title: "Backend",
    blurb: "Typed, tested services with sane boundaries and honest docs.",
    skills: [
      { name: "Node.js", tag: "No", level: 94 },
      { name: "Express.js", tag: "Ex", level: 92 },
      { name: "PHP", tag: "PHP", level: 85 },
      { name: "Laravel", tag: "Lv", level: 88 },
    ],
  },
  {
    id: "database",
    index: "C",
    title: "Database",
    blurb: "Schemas designed for the queries you actually run.",
    skills: [
      { name: "MongoDB", tag: "Mg", level: 92 },
      { name: "MySQL", tag: "My", level: 90 },
      { name: "PostgreSQL", tag: "Pg", level: 91 },
    ],
  },
  {
    id: "tools",
    index: "D",
    title: "Tools",
    blurb: "The daily kit — version control, containers, handoff, CI.",
    skills: [
      { name: "Git", tag: "Git", level: 96 },
      { name: "GitHub", tag: "Gh", level: 95 },
      { name: "VS Code", tag: "VS", level: 97 },
      { name: "Figma", tag: "Fg", level: 84 },
      { name: "Docker", tag: "Dk", level: 82 },
    ],
  },
];

export type Project = {
  index: string;
  title: string;
  kicker: string;
  year: string;
  description: string;
  stack: string[];
  image: string;
  live: string;
  repo: string;
  metric: string;
  span: "wide" | "tall" | "std";
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Ledgerly",
    kicker: "Invoicing dashboard for freelancers",
    year: "2025",
    description:
      "Multi-currency invoicing with recurring billing, tax rules for 14 countries and a reconciliation view that closes the month in minutes instead of days.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
    image: "images/proj-ledgerly.jpg",
    live: "#",
    repo: "#",
    metric: "2.1k monthly active freelancers",
    span: "wide",
  },
  {
    index: "02",
    title: "Orbit",
    kicker: "Real-time collaboration board",
    year: "2025",
    description:
      "A kanban surface with offline-first sync, conflict-free merges and sub-40ms presence over a single WebSocket channel.",
    stack: ["React", "Node.js", "Socket.io", "MongoDB", "Redis"],
    image: "images/proj-orbit.jpg",
    live: "#",
    repo: "#",
    metric: "38ms median sync latency",
    span: "std",
  },
  {
    index: "03",
    title: "Cartographer",
    kicker: "Funnel & analytics suite",
    year: "2024",
    description:
      "Self-hosted product analytics that maps every drop-off path, with cohort retention curves rendered server-side for cold-start speed.",
    stack: ["Next.js", "Laravel", "MySQL", "D3.js"],
    image: "images/proj-cartographer.jpg",
    live: "#",
    repo: "#",
    metric: "1.4B events indexed",
    span: "std",
  },
  {
    index: "04",
    title: "Pulse",
    kicker: "Uptime & incident monitoring",
    year: "2024",
    description:
      "Global probe network with escalation policies, status pages and a timeline view that shows exactly what broke and when.",
    stack: ["React", "Express.js", "Redis", "MongoDB", "Docker"],
    image: "images/proj-pulse.jpg",
    live: "#",
    repo: "#",
    metric: "99.98% monitored uptime",
    span: "tall",
  },
  {
    index: "05",
    title: "Atlas",
    kicker: "Headless commerce storefront",
    year: "2023",
    description:
      "A storefront rebuilt on a headless CMS: 98 Lighthouse performance, edge-cached PDPs and a checkout that dropped cart abandonment by a third.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "Sanity"],
    image: "images/proj-atlas.jpg",
    live: "#",
    repo: "#",
    metric: "98 Lighthouse performance",
    span: "wide",
  },
  {
    index: "06",
    title: "Northwind",
    kicker: "Sustainability report microsite",
    year: "2023",
    description:
      "An award-shortlisted scrollytelling report for an energy client — static-generated, 40KB of JS and fully keyboard navigable.",
    stack: ["Astro", "GSAP", "TypeScript", "Vercel"],
    image: "images/proj-northwind.jpg",
    live: "#",
    repo: "#",
    metric: "41KB shipped JS",
    span: "std",
  },
];

export const SERVICES = [
  {
    index: "01",
    title: "Website Development",
    desc: "End-to-end builds: information architecture, UI, API, database and deploy. One person accountable from first call to launch.",
    deliverables: ["Technical scoping", "Build & QA", "Deployment"],
    icon: "code",
  },
  {
    index: "02",
    title: "Frontend Development",
    desc: "Component libraries and production interfaces in React or Next.js — accessible, typed, and documented for the team that inherits them.",
    deliverables: ["Design system", "Components", "A11y audit"],
    icon: "layout",
  },
  {
    index: "03",
    title: "Full-Stack Development",
    desc: "Node, Express or Laravel services wired to PostgreSQL or MongoDB, with auth, payments and background jobs handled properly.",
    deliverables: ["API design", "Data modelling", "Integrations"],
    icon: "layers",
  },
  {
    index: "04",
    title: "Responsive Web Design",
    desc: "Layouts that hold up from a 320px phone to an ultrawide monitor — real breakpoints, real content, no squashed desktop sites.",
    deliverables: ["Fluid layout", "Device QA", "Handoff"],
    icon: "mobile",
  },
  {
    index: "05",
    title: "Website Optimization",
    desc: "Core Web Vitals work that moves the needle: bundle surgery, image pipelines, caching strategy and render-path fixes.",
    deliverables: ["Perf audit", "Fix plan", "Before/after report"],
    icon: "gauge",
  },
  {
    index: "06",
    title: "API Integration",
    desc: "Stripe, Twilio, Salesforce, bespoke SOAP — plus your own internal services, with retries, idempotency and monitoring baked in.",
    deliverables: ["Endpoint mapping", "Error handling", "Webhooks"],
    icon: "plug",
  },
];

export type TimelineItem = {
  period: string;
  role: string;
  org: string;
  place: string;
  points: string[];
};

export const EXPERIENCE: TimelineItem[] = [
  {
    period: "2023 — Present",
    role: "Senior Full-Stack Developer",
    org: "Northlight Studio",
    place: "Remote · Berlin, DE",
    points: [
      "Lead a squad of four delivering client platforms on Next.js and Node; own architecture reviews and release gates.",
      "Cut median page load from 3.4s to 1.1s across 11 client sites by rebuilding the image and data-fetching layers.",
      "Introduced typed API contracts and CI preview environments, dropping regression bugs by roughly 40%.",
    ],
  },
  {
    period: "2021 — 2023",
    role: "Full-Stack Web Developer",
    org: "Kitegate Labs",
    place: "Dhaka, BD",
    points: [
      "Built and shipped Ledgerly from zero to 2,100 paying users, including Stripe billing and a multi-tenant permission model.",
      "Designed a PostgreSQL schema handling 1.4B analytics events with partitioned tables and read replicas.",
      "Mentored two junior developers through their first production deployments.",
    ],
  },
  {
    period: "2019 — 2021",
    role: "Frontend Developer",
    org: "Ferrous Interactive",
    place: "Dhaka, BD",
    points: [
      "Delivered 20+ marketing and storefront sites in React with a shared Tailwind component kit.",
      "Won the agency's internal performance award three quarters running for Core Web Vitals work.",
    ],
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    period: "2015 — 2019",
    role: "BSc in Computer Science & Engineering",
    org: "Bangladesh University of Engineering & Technology",
    place: "Dhaka, BD",
    points: [
      "Graduated with distinction; final year thesis on incremental static regeneration for low-bandwidth markets.",
      "Teaching assistant for the Data Structures course across four semesters.",
    ],
  },
  {
    period: "2013 — 2015",
    role: "Higher Secondary Certificate — Science",
    org: "Notre Dame College",
    place: "Dhaka, BD",
    points: ["Specialised in mathematics and physics; national merit scholarship recipient."],
  },
];

export const CERTIFICATIONS: TimelineItem[] = [
  {
    period: "2024",
    role: "AWS Certified Solutions Architect — Associate",
    org: "Amazon Web Services",
    place: "Credential ID AWS-ASA-88213",
    points: ["Scored 891/1000. Focus on cost-optimised, multi-AZ reference architectures."],
  },
  {
    period: "2023",
    role: "Meta Front-End Developer Professional Certificate",
    org: "Coursera / Meta",
    place: "Credential ID META-FE-4419",
    points: ["Nine-course programme covering React, UX and front-end performance."],
  },
  {
    period: "2022",
    role: "MongoDB Associate Developer",
    org: "MongoDB University",
    place: "Credential ID MDB-AD-10672",
    points: ["Schema design, aggregation pipeline and replication fundamentals."],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Arman took a vague brief and returned an architecture diagram, a delivery plan and a working prototype in eleven days. The production build has not thrown a single error in fourteen months.",
    name: "Priya Raghunathan",
    role: "Head of Product, Ledgerly",
    image: "images/avatar-1.jpg",
    metric: "0 production incidents",
  },
  {
    quote:
      "He is the rare developer who argues with you about copy and font kerning, then goes and fixes the database index nobody else noticed. Our checkout got faster and our design got sharper.",
    name: "Daniel Kessler",
    role: "Founder, Atlas Commerce",
    image: "images/avatar-2.jpg",
    metric: "+31% checkout conversion",
  },
  {
    quote:
      "Handover was flawless — typed APIs, a README that actually reads, and a Loom walkthrough of every moving part. We onboarded our own team onto his codebase in a single week.",
    name: "Amara Okafor",
    role: "CTO, Pulse Systems",
    image: "images/avatar-3.jpg",
    metric: "1-week team onboarding",
  },
];

export const NAV = [
  { id: "about", label: "About", index: "01" },
  { id: "skills", label: "Skills", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "services", label: "Services", index: "04" },
  { id: "journey", label: "Journey", index: "05" },
  { id: "testimonials", label: "Voices", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
];
