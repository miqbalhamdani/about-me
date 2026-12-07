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
  experienceRange: string;
  experiences: Experience[];
  hire: HireContent;
  portfolioOrder: string[];
  footer: FooterContent;
};

export type FeatureCard = {
  icon: string;
  backgroundImage?: string;
};

export type UserFlowStep = {
  step: string;
  title: string;
  description: string;
};

export type TextBlock = {
  title: string;
  description: string;
};

export type GalleryImage = {
  alt: string;
  src: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  highlight?: string;
  coverImage: string;
  coverAlt: string;
  heroImage: string;
  demoUrl: string | null;
  repoUrl: string | null;
  about: string[];
  stack: string[];
  detail: {
    featureCards: FeatureCard[];
    userFlow: UserFlowStep[];
    decisions: TextBlock[];
    challenges: TextBlock[];
    galleryImages: GalleryImage[];
  };
};

export type ProjectSummary = {
  slug: string;
  imageAlt: string;
  imageSrc: string;
  tags: string[];
  title: string;
  description: string;
  highlight?: string;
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
