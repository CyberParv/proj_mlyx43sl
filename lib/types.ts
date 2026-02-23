export interface NavItem {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt?: string;
}

export interface Project {
  title: string;
  location: string;
  category: string;
  year: string;
  image: string;
  slug?: string;
  area?: string;
  description?: string;
}

export interface Service {
  title: string;
  description: string;
  icon?: string;
}

export interface TeamMember {
  name: string;
  title: string;
  image: string;
  bio: string;
  credentials?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  title?: string;
  image?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration?: string;
}

export interface Award {
  name: string;
  year: string;
  project?: string;
  publication?: string;
}

export interface OfficeLocation {
  city: string;
  address: string;
  addressLine2?: string;
  phone?: string;
  email?: string;
}

export interface ContactFieldOption {
  label: string;
  value: string;
}

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  options?: string[];
}
