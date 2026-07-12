export type NavItem = {
  href: string;
  label: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
  /** Grupos da stack principal ganham destaque visual em verde. */
  primary?: boolean;
};

export type ProjectCategory = "backend" | "dados" | "fullstack" | "baixo-nivel";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  context: string;
  description: string;
  stack: string[];
  repo?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export type Education = {
  course: string;
  school: string;
  period: string;
  details: string;
};
