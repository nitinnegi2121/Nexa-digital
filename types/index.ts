export interface NavLink {
  href: string;
  label: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  slug?: string;
  title: string;
  description: string;
  category: string;
  status: "live" | "concept";
  image?: string;
  tags: string[];
  link?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  highlights?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  website?: string;
}

export interface StudioPillar {
  title: string;
  description: string;
}
