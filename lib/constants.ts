import { NavLink, Service, Project, StudioPillar } from "@/types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexa-digital-orpin.vercel.app";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const SERVICES: Service[] = [
  {
    id: "business-websites",
    title: "Business Website Development",
    description:
      "Fast, responsive business websites structured for clarity, credibility, and clear customer inquiries.",
    icon: "Globe",
    features: [
      "Responsive multi-page architecture",
      "SEO-friendly structure and metadata",
      "Accessible, maintainable codebase",
    ],
  },
  {
    id: "landing-pages",
    title: "Landing Page Development",
    description:
      "Focused marketing and product landing pages built around clear value propositions and conversion paths.",
    icon: "LayoutTemplate",
    features: [
      "Conversion-focused page hierarchy",
      "Mobile-first responsive layouts",
      "Fast loading with optimized assets",
    ],
  },
  {
    id: "custom-web-apps",
    title: "Custom Web Application Development",
    description:
      "Full-stack web applications with authentication, databases, real-time features, and clean dashboards.",
    icon: "Code2",
    features: [
      "Next.js, React & TypeScript frontends",
      "FastAPI & REST backend APIs",
      "JWT authentication & MongoDB data layers",
    ],
  },
  {
    id: "api-payment-integrations",
    title: "API & Payment Integrations",
    description:
      "Reliable integration of third-party APIs, webhooks, authentication services, and online payment flows.",
    icon: "Webhook",
    features: [
      "Custom REST API integration",
      "Payment gateway & webhook setup",
      "Validation & error handling",
    ],
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Ongoing updates, bug fixes, dependency maintenance, and performance checks to keep your site dependable.",
    icon: "Wrench",
    features: [
      "Content & UI updates",
      "Bug fixes & security patching",
      "Performance & SEO checkups",
    ],
  },
];

export const VOXSCRIPT_CASE_STUDY = {
  id: "voxscript-ai",
  slug: "voxscript-ai",
  title: "VoxScript AI",
  tagline: "Real-time AI speech-to-text transcription web application",
  status: "live" as const,
  liveUrl: "https://voxscript-ai-sandy.vercel.app/",
  githubUrl: "https://github.com/nitinnegi2121/voxscript-ai",
  overview:
    "VoxScript AI is a live full-stack transcription platform designed to turn spoken audio into structured text through a clean web interface. Built with a decoupled Next.js frontend and FastAPI backend, it combines Whisper-powered transcription with WebSocket communication, JWT authentication, and persistent transcript storage in MongoDB.",
  challenge:
    "Transcription workflows often feel sluggish when users have to upload files, refresh pages manually, or lose past transcripts. The goal was to build a cohesive full-stack application that handles authentication, real-time updates, and transcript management in one streamlined workspace.",
  solution:
    "We paired a responsive Next.js frontend with a Python FastAPI service running Whisper for speech recognition. WebSockets enable live status and transcript streaming, JWT secures authenticated user sessions, and MongoDB stores user records and transcription history reliably.",
  features: [
    "Speech-to-text transcription powered by Whisper",
    "Real-time communication using WebSockets",
    "JWT-based user authentication and protected routes",
    "Persistent transcription history stored in MongoDB",
    "Decoupled Next.js frontend and FastAPI backend architecture",
    "Responsive dark interface designed for focused reading and review",
  ],
  stackGroups: [
    {
      category: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      category: "Backend & API",
      items: ["FastAPI", "Python", "REST APIs", "WebSockets"],
    },
    {
      category: "AI & Speech",
      items: ["Whisper"],
    },
    {
      category: "Auth & Database",
      items: ["JWT", "MongoDB"],
    },
  ],
  tags: ["Next.js", "FastAPI", "MongoDB", "Whisper", "JWT", "WebSockets"],
};

export const PROJECTS: Project[] = [
  {
    id: "voxscript-ai",
    slug: "voxscript-ai",
    title: "VoxScript AI",
    description:
      "Live full-stack speech-to-text transcription platform built with Next.js, FastAPI, MongoDB, Whisper, JWT authentication, and WebSockets.",
    category: "Web App",
    status: "live",
    tags: ["Next.js", "FastAPI", "MongoDB", "Whisper", "JWT", "WebSockets"],
    link: "https://voxscript-ai-sandy.vercel.app/",
    githubUrl: "https://github.com/nitinnegi2121/voxscript-ai",
    caseStudyUrl: "/work/voxscript-ai",
  },
  {
    id: "stylehub-concept",
    title: "StyleHub Concept",
    description:
      "Fictional e-commerce storefront UI concept exploring clean product hierarchy, responsive layout, and checkout flow design.",
    category: "Concept",
    status: "concept",
    tags: ["Concept UI", "Next.js", "Tailwind CSS"],
  },
  {
    id: "welltrack-concept",
    title: "WellTrack Concept",
    description:
      "Fictional wellness dashboard UI concept demonstrating mobile-first cards, habit tracking layouts, and calm visual hierarchy.",
    category: "Concept",
    status: "concept",
    tags: ["Concept UI", "Responsive Design", "Dashboard"],
  },
  {
    id: "taskflow-concept",
    title: "TaskFlow Concept",
    description:
      "Fictional SaaS workspace concept showing project board navigation, task prioritization, and team collaboration views.",
    category: "Concept",
    status: "concept",
    tags: ["Concept UI", "Web App", "UI/UX"],
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    title: "Focused Studio",
    description: "Dedicated to web development, landing pages, and custom full-stack apps.",
  },
  {
    title: "Direct Collaboration",
    description: "Work directly with the builder handling your architecture and interface.",
  },
  {
    title: "Modern Web Stack",
    description: "Built with Next.js, TypeScript, Tailwind CSS, FastAPI, and MongoDB.",
  },
  {
    title: "Honest Scope",
    description: "Clear deliverables, realistic timelines, and maintainable handoff.",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "Users",
    title: "Direct Communication",
    description:
      "Clear updates and direct collaboration from scoping through launch without agency handoff layers.",
  },
  {
    icon: "Zap",
    title: "Practical Execution",
    description:
      "Iterative milestones focused on shipping working, responsive pages and features quickly.",
  },
  {
    icon: "ShieldCheck",
    title: "Clean Foundations",
    description:
      "Type-safe code, sensible validation, semantic HTML, and accessible responsive layouts.",
  },
  {
    icon: "Handshake",
    title: "Post-Launch Care",
    description:
      "Optional ongoing website maintenance for updates, fixes, and steady improvements.",
  },
];

export const COMPANY_INFO = {
  name: "NEXA DIGITAL",
  tagline: "Focused digital development studio building fast websites, landing pages, and custom web apps",
  email: "nitinnegi71741@gmail.com",
  location: "Bengaluru, India",
  siteUrl: SITE_URL,
  githubUrl: "https://github.com/nitinnegi2121",
};
