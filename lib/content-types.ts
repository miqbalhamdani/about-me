export type NavItem = {
  href: string;
  label: string;
};

export type LinkItem = {
  href: string;
  label: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type LabelValue = {
  label: string;
  value: string;
};

export type HrefOnly = {
  href: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  proof: Stat[];
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  availability: string;
  contact: HrefOnly;
};

export type ExperienceRole = {
  title: string;
  period: string;
  summary?: string;
  /** May carry **bold** markers for the figures worth noticing. */
  bullets: string[];
};

/** A job held on the side while at the company it is listed under. */
export type SideRole = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type Experience = {
  company: string;
  period: string;
  about?: string;
  tags?: string[];
  roles: ExperienceRole[];
  alongside?: SideRole[];
};

export type HireContent = {
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  details: LabelValue[];
  stack: LabelValue[];
  links: LinkItem[];
};

export type FooterContent = {
  links: LinkItem[];
};

export type HomepageContent = {
  brand: string;
  navCta: HrefOnly;
  hero: HeroContent;
  experiences: Experience[];
  hire: HireContent;
  portfolioOrder: string[];
  footer: FooterContent;
};

export type TextBlock = {
  title: string;
  description: string;
};

export type ProjectDecision = {
  title: string;
  why: string;
  /** The alternative that was set aside. Left out when none was considered. */
  insteadOf?: string;
};

export type ProjectFigure = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export type ProjectDiagramNode = {
  title: string;
  detail: string;
  /** The step the project is about: drawn as a black box. */
  emphasis?: boolean;
  /** A side step, drawn under this one. */
  below?: { title: string; detail: string };
};

export type ProjectDiagram = {
  label: string;
  /** At most 4, so the row fits the page width. */
  nodes: ProjectDiagramNode[];
};

export type ProjectHow = {
  intro?: string;
  diagram?: ProjectDiagram;
  steps: TextBlock[];
  figures?: ProjectFigure[];
};

/** Every block after `subtitle` is optional: a project page hides what it has no content for. */
export type Project = {
  slug: string;
  title: string;
  /** Where the work was done: "Koltiva", "Freelance", "Personal project". */
  eyebrow: string;
  subtitle: string;
  /** Search title, max 44 characters, when the page title alone says too little. */
  seoTitle?: string;
  /** Search description, 120 to 160 characters, when the subtitle is outside that range. */
  seoDescription?: string;
  highlight?: string;
  coverImage?: string;
  coverAlt?: string;
  coverCaption?: string;
  demoUrl?: string;
  repoUrl?: string;
  meta: LabelValue[];
  results?: Stat[];
  context: string[];
  role?: string[];
  how?: ProjectHow;
  challenges?: TextBlock[];
  decisions?: ProjectDecision[];
  /** The first 3 are the tags shown on project lists. */
  stack: string[];
  lessons?: string;
};

export type ProjectSummary = {
  slug: string;
  /** Where the work was done. */
  eyebrow: string;
  imageAlt?: string;
  imageSrc?: string;
  tags: string[];
  title: string;
  description: string;
  highlight?: string;
};

export type ProjectGroup = {
  id: string;
  title: string;
  /** Shown before the project count, e.g. "2023 – Present". */
  period?: string;
  description: string;
  /** Project slugs, in the order they are listed. */
  projects: string[];
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  /** Project slugs this article shows in practice. */
  relatedProjects?: string[];
};

export type BlogPost = BlogPostMeta & {
  content: string;
};

export type BlogPostSummary = BlogPostMeta;
