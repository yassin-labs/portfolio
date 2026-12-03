import type { Localized } from '@/i18n/types';

export type ProjectIcon = 'platform' | 'website' | 'automation' | 'assistant';

export type ProjectStatus = 'live' | 'in-development' | 'archived';

export interface Screenshot {
  /** Path of an optimized local asset, e.g. `/screenshots/tutorclover-dashboard.webp`. */
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  caption?: Localized<string>;
}

export interface ProjectContent {
  /** Short category labels, e.g. ["SaaS", "AI Integration"]. */
  categories: string[];
  /** One or two sentences for the project card. */
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  /** Optional: practical areas of experience this project demonstrates. */
  experience?: string[];
  /** Optional: concrete business problems and how the project addressed them. */
  businessProblems?: { problem: string; solution: string }[];
  architecture: {
    intro: string;
    layers: { title: string; description: string; tech?: string }[];
  };
  challenges: { title: string; text: string }[];
  lessons: string[];
  /** Optional disclosure shown prominently, e.g. for proprietary source code. */
  disclosure?: string;
}

export interface Project {
  /** URL slug: the case study lives at `/projects/<slug>`. Must be unique. */
  slug: string;
  name: string;
  status: ProjectStatus;
  /** Icon used on the card when no screenshot is available. */
  icon: ProjectIcon;
  /** Lower numbers are shown first. */
  order: number;
  website?: string;
  repository: { visibility: 'private' | 'public'; url?: string };
  technologies: string[];
  /** Real screenshots only. Leave empty until authentic images are added. */
  screenshots: Screenshot[];
  content: Localized<ProjectContent>;
}

export type CredentialType = 'course-completion-badge' | 'certification';

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  type: CredentialType;
  /** ISO date (YYYY-MM-DD). */
  issued: string;
  verificationUrl: string;
}

export interface SkillGroup {
  id: string;
  /** Lucide icon name is mapped in the Skills section; keep to the `SkillIcon` union. */
  icon: 'sparkles' | 'code' | 'cloud' | 'wrench';
  title: Localized<string>;
  description: Localized<string>;
  items: Localized<string[]>;
}
