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
    description: "Custom web applications built with modern technologies for scalability and performance.",
    icon: "Code2",
    features: [
      "Full-stack development",
      "Progressive Web Apps",
      "API integration",
      "Performance optimization"
    ]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "User-centered design that creates intuitive and engaging digital experiences.",
    icon: "Palette",
    features: [
      "User research & testing",
      "Wireframing & prototyping",
      "Design systems",
      "Responsive design"
    ]
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    icon: "Smartphone",
    features: [
      "iOS & Android development",
      "React Native solutions",
      "App store optimization",
      "Maintenance & support"
    ]
  },
  {
    id: "digital-strategy",
    title: "Digital Strategy",
    description: "Comprehensive strategies to transform your digital presence and achieve business goals.",
    icon: "Target",
    features: [
      "Market analysis",
      "Growth strategies",
      "Brand positioning",
      "Analytics & reporting"
    ]
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    description: "End-to-end e-commerce solutions that drive sales and enhance customer experience.",
    icon: "ShoppingCart",
    features: [
      "Custom online stores",
      "Payment integration",
      "Inventory management",
      "Conversion optimization"
    ]
  },
  {
    id: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for modern businesses.",
    icon: "Cloud",
    features: [
      "Cloud migration",
      "Infrastructure setup",
      "DevOps automation",
      "Security & compliance"
    ]
  }
];

export const DEMO_PROJECTS: Project[] = [
  {
    id: "demo-fintech-app",
    title: "FinFlow - Demo Fintech Platform",
    description: "A concept design for a modern financial management platform with real-time analytics. (Demo project for portfolio purposes)",
    category: "Web App",
    image: "/projects/fintech.jpg",
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript"]
  },
  {
    id: "demo-ecommerce",
    title: "StyleHub - Demo E-Commerce",
    description: "Concept design for a fashion e-commerce platform with AR try-on features. (Fictional project)",
    category: "E-Commerce",
    image: "/projects/ecommerce.jpg",
    tags: ["Next.js", "Stripe", "Tailwind CSS", "MongoDB"]
  },
  {
    id: "demo-health-app",
    title: "WellTrack - Demo Health App",
    description: "Mobile app concept for personal health tracking and wellness. (Portfolio demonstration)",
    category: "Mobile App",
    image: "/projects/health.jpg",
    tags: ["React Native", "Firebase", "Redux", "iOS/Android"]
  },
  {
    id: "demo-saas-platform",
    title: "TaskFlow - Demo SaaS Platform",
    description: "Concept design for a project management and collaboration tool. (Demo showcase)",
    category: "SaaS",
    image: "/projects/saas.jpg",
    tags: ["Vue.js", "Python", "Docker", "AWS"]
  },
  {
    id: "demo-real-estate",
    title: "PropVision - Demo Real Estate",
    description: "Virtual property showcase platform concept with 3D tours. (Concept project)",
    category: "Web App",
    image: "/projects/realestate.jpg",
    tags: ["Three.js", "React", "GraphQL", "Mapbox"]
  },
  {
    id: "demo-education",
    title: "LearnSpace - Demo Learning Platform",
    description: "E-learning platform concept with interactive courses. (Portfolio example)",
    category: "EdTech",
    image: "/projects/education.jpg",
    tags: ["Next.js", "WebRTC", "Socket.io", "PostgreSQL"]
  }
];

export const COMPANY_STATS: Stat[] = [
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Years of Quality", value: "5+" },
  { label: "Team Members", value: "10+" }
];

export const WHY_CHOOSE_US = [
  {
    title: "Expert Team",
    description: "Seasoned professionals with deep expertise in modern technologies and best practices."
  },
  {
    title: "Agile Approach",
    description: "Flexible development process that adapts to your needs and delivers value quickly."
  },
  {
    title: "Quality Focus",
    description: "Rigorous testing and quality assurance to ensure robust, bug-free solutions."
  },
  {
    title: "Long-term Partnership",
    description: "Ongoing support and maintenance to help your digital products evolve and grow."
  }
];

export const COMPANY_INFO = {
  name: "NEXA DIGITAL",
  tagline: "Digital Experiences That Drive Growth",
  email: "hello@nexadigital.com"
};
