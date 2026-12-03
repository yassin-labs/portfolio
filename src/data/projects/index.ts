import type { Project } from '../types';
import { erfolgErleben } from './erfolg-erleben';
import { tutorclover } from './tutorclover';

/**
 * Register new projects here (one import, one array entry).
 * Do NOT add planned or unfinished projects: every entry is published as a real project.
 */
export const projects: Project[] = [tutorclover, erfolgErleben].sort((a, b) => a.order - b.order);

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
