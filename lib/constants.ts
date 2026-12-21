import { NavLink, Service, Project, Stat } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export const SERVICES: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies for scalability and performance.",
    icon: "Code2",
    features: [
      "Full-stack development",
      "Progressive web apps",
      "Performance optimization",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "User-centered design that creates intuitive and engaging digital experiences.",
    icon: "PenTool",
    features: [
      "User research & testing",
      "Wireframing & prototyping",
      "Design systems",
    ],
  },
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Seamless integration and development of secure, scalable APIs for your business needs.",
    icon: "Webhook",
    features: [
      "Custom API development",
      "Third-party integrations",
      "Secure & well-documented APIs",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description:
      "End-to-end e-commerce solutions that drive sales and enhance customer experience.",
    icon: "ShoppingCart",
    features: [
      "Custom online stores",
      "Payment integration",
      "Inventory management",
    ],
  },
  {
    id: "digital-strategy",
    title: "Digital Strategy",
    description:
      "Comprehensive strategies to transform your digital presence and achieve business goals.",
    icon: "Target",
    features: [
      "Market analysis",
      "Growth strategies",
      "Brand positioning",
    ],
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Reliable, ongoing support to keep your website secure, updated and running smoothly.",
    icon: "Wrench",
    features: [
      "Regular updates",
      "Security & bug fixes",
      "Performance monitoring",
    ],
  },
];

export const DEMO_PROJECTS: Project[] = [
  {
    id: "voxscript-ai",
    title: "VoxScript AI",
    description:
      "Real-time multilingual transcription platform with speech-to-text, history and user management.",
    category: "AI Platform",
    image: "/projects/voxscript.jpg",
    tags: ["Next.js", "FastAPI", "MongoDB", "WebSocket"],
  },
  {
    id: "stylehub-concept",
    title: "StyleHub Concept",
    description:
      "Modern e-commerce platform with product catalog, cart and secure payment integration.",
    category: "E-Commerce",
    image: "/projects/stylehub-model.png",
    tags: ["Next.js", "Stripe", "Tailwind CSS"],
  },
  {
    id: "welltrack-concept",
    title: "WellTrack Concept",
    description:
      "Personal health tracking app for habits, workouts and wellness goals.",
    category: "Mobile App",
    image: "/projects/welltrack.jpg",
    tags: ["React Native", "Firebase", "Redux"],
  },
  {
    id: "demo-saas-platform",
    title: "TaskFlow - Demo SaaS Platform",
    description:
      "Concept design for a project management and collaboration tool. (Demo showcase)",
    category: "SaaS",
    image: "/projects/saas.jpg",
    tags: ["Vue.js", "Python", "Docker", "AWS"],
  },
  {
    id: "demo-real-estate",
    title: "PropVision - Demo Real Estate",
    description:
      "Virtual property showcase platform concept with 3D tours. (Concept project)",
    category: "Web App",
    image: "/projects/realestate.jpg",
    tags: ["Three.js", "React", "GraphQL", "Mapbox"],
  },
  {
    id: "demo-education",
    title: "LearnSpace - Demo Learning Platform",
    description:
      "E-learning platform concept with interactive courses. (Portfolio example)",
    category: "EdTech",
    image: "/projects/education.jpg",
    tags: ["Next.js", "WebRTC", "Socket.io", "PostgreSQL"],
  },
];

export const COMPANY_STATS: Stat[] = [
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Years of Quality", value: "5+" },
  { label: "Team Members", value: "10+" },
];

export const WHY_CHOOSE_US = [
  {
    icon: "Users",
    title: "Expertise",
    description:
      "Strong technical knowledge across modern web technologies.",
  },
  {
    icon: "Zap",
    title: "Agile Approach",
    description:
      "Flexible and iterative process for faster delivery.",
  },
  {
    icon: "ShieldCheck",
    title: "Quality Focus",
    description:
      "Rigorous testing and clean, maintainable code.",
  },
  {
    icon: "Handshake",
    title: "Long-term Support",
    description:
      "Ongoing support and maintenance for your digital products.",
  },
];

export const COMPANY_INFO = {
  name: "NEXA DIGITAL",
  tagline: "Digital experiences that drive growth",
  email: "nitinnegi71741@gmail.com",
  phone: "+919354155749",
  location: "Bengaluru, India",
};
