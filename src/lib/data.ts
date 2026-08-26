import type { Project, Skill } from "./types";

export type { Project, Skill };

export const identity = {
  name: "Ayush Neupane",
  role: "Computing & AI Undergraduate",
  tagline:
    "Bridging technical depth and business outcomes — I turn code into products and ideas into impact.",
};

export const skills = [
  { name: "Python", level: 90, color: "#22d3ee", blurb: "Backend logic, automation, data pipelines" },
  { name: "Java", level: 82, color: "#34d399", blurb: "OOP systems & gating architectures" },
  { name: "SQL", level: 85, color: "#a855f7", blurb: "Schema design, joins, analytics queries" },
  { name: "HTML / CSS / JS", level: 88, color: "#818cf8", blurb: "Responsive interfaces & interactions" },
  { name: "Power BI", level: 80, color: "#f59e0b", blurb: "Dashboards that drive decisions" },
] as Skill[];

export const awsCertifications = [
  {
    title: "AWS Academy Cloud Foundations",
    icon: "☁",
    accent: "#ff9900",
  },
  {
    title: "AWS Academy Generative AI",
    icon: "✦",
    accent: "#22d3ee",
  },
  {
    title: "AWS Academy Machine Learning",
    icon: "◈",
    accent: "#a855f7",
  },
  {
    title: "AWS Academy ML for NLP",
    icon: "⌬",
    accent: "#34d399",
  },
];

export const timeline = [
  {
    year: "2019 — 2021",
    title: "S.L.C / Secondary Education",
    org: "Trinity International College",
    detail:
      "Built the academic foundation in mathematics and science while discovering a pull toward computing and problem solving.",
    accent: "#22d3ee",
  },
  {
    year: "2021 — 2023",
    title: "Higher Secondary (+2), Science",
    org: "Trinity International College",
    detail:
      "Specialized in physics and computer science; first lines of code turned into first small projects and hackathon curiosity.",
    accent: "#818cf8",
  },
  {
    year: "2023 — Present",
    title: "BSc (Hons) Computing — Artificial Intelligence",
    org: "Islington College · London Metropolitan University",
    detail:
      "Deep-diving AI, machine learning and software engineering while leading events and business development initiatives on campus.",
    accent: "#a855f7",
    current: true,
  },
];

export const projects: Project[] = [
  {
    id: "eco-mart",
    title: "Eco-Mart E-Commerce",
    stack: ["HTML", "CSS", "JavaScript"],
    accent: "#34d399",
    summary:
      "A fully responsive e-commerce storefront with cart logic, product filtering and a checkout flow built from scratch.",
    highlights: [
      "Vanilla JS state management for cart & wishlist",
      "Dynamic product rendering and category filtering",
      "Mobile-first responsive layout with glass UI",
    ],
  },
  {
    id: "ai-token",
    title: "AI Token & Subscription System",
    stack: ["Java", "OOP Design", "Gating Logic"],
    accent: "#22d3ee",
    summary:
      "A Java-driven metering engine that gates AI feature access behind tokens, tiers and subscription rules.",
    highlights: [
      "Token ledger with per-user quotas and rollovers",
      "Tier-based feature gating via polymorphic strategy classes",
      "Graceful degradation paths when credits run out",
    ],
  },
  {
    id: "hospital",
    title: "Hospital Inventory & Billing System",
    stack: ["Python", "Data Modeling", "Reporting"],
    accent: "#a855f7",
    summary:
      "A Python backend that tracks medical stock in real time and generates itemized billing with low-stock alerts.",
    highlights: [
      "CRUD inventory with expiry-aware stock rotation",
      "Automated invoice generation and sales reports",
      "Threshold alerts preventing critical stockouts",
    ],
  },
];

export const impactStats = [
  {
    value: 1000,
    suffix: "+",
    label: "Attendees Managed",
    sub: "Futurama Showcase — end-to-end event operations",
    color: "#22d3ee",
  },
  {
    value: 15,
    suffix: "+",
    label: "Partnerships Built",
    sub: "Business development outreach & sponsor relations",
    color: "#a855f7",
  },
  {
    value: 25,
    suffix: "+",
    label: "Events Delivered",
    sub: "From tech meetups to large-scale showcases",
    color: "#34d399",
  },
  {
    value: 40,
    suffix: "%",
    label: "Avg. Engagement Lift",
    sub: "Post-event community growth across campaigns",
    color: "#f59e0b",
  },
];

export const terminalPrompts = [
  {
    cmd: "ayush --technical-sales",
    answer:
      "I translate architecture into value. At the Futurama Showcase I pitched AI-powered demos to non-technical stakeholders, turning feature lists into business outcomes — sponsors signed on the spot.",
  },
  {
    cmd: "ayush --team-leadership",
    answer:
      "I led cross-functional teams of volunteers and developers across 25+ events. For Futurama Showcase (1,000+ attendees) I coordinated logistics, speaker ops and booth crews — zero missed handoffs.",
  },
  {
    cmd: "ayush --stack",
    answer:
      "Python · Java · SQL · HTML/CSS/JS · Power BI — certified by AWS Academy in Cloud Foundations, Generative AI, Machine Learning and ML for NLP.",
  },
  {
    cmd: "ayush --education",
    answer:
      "BSc (Hons) Computing @ Islington College / London Metropolitan University, specializing in Artificial Intelligence. Previously S.L.C & Higher Secondary at Trinity International College.",
  },
  {
    cmd: "ayush --hire",
    answer:
      "Looking for roles where engineering meets revenue: technical sales engineer, AI product analyst, or full-stack developer on customer-facing products. Open to internships and graduate programs.",
  },
];
