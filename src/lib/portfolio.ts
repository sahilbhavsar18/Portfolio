import {
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
  type SkillCategoryId,
  type SkillGroup,
} from '../data/portfolio';

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterSkillGroups(
  groups: SkillGroup[],
  activeCategory: SkillCategoryId
): SkillGroup[] {
  if (activeCategory === 'all') {
    return groups;
  }
  return groups.filter((group) => group.id === activeCategory);
}

export function getProjectBySlug(
  projects: ProjectItem[],
  slug: string
): ProjectItem | undefined {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) {
    return undefined;
  }
  return projects.find((project) => project.slug.toLowerCase() === normalized);
}

export function getAdjacentProjects(
  projects: ProjectItem[],
  slug: string
): { previous: ProjectItem | null; next: ProjectItem | null } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

export function parseProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/i);
  return match ? match[1].toLowerCase() : null;
}

/**
 * Resolves which timeline item index should be active based on IntersectionObserver
 * visibility ratios, using a small hysteresis threshold to prevent flicker between
 * adjacent cards while scrolling up or down.
 */
export function resolveActiveTimelineIndex(
  ratios: number[],
  currentActiveIndex: number,
  hysteresis = 0.06
): number {
  if (ratios.length === 0) {
    return -1;
  }

  let bestIndex = -1;
  let bestRatio = 0;

  for (let i = 0; i < ratios.length; i += 1) {
    const ratio = ratios[i] ?? 0;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestIndex = i;
    }
  }

  if (bestIndex === -1 || bestRatio <= 0) {
    return -1;
  }

  if (
    currentActiveIndex >= 0 &&
    currentActiveIndex < ratios.length &&
    (ratios[currentActiveIndex] ?? 0) > 0 &&
    bestIndex !== currentActiveIndex
  ) {
    const currentRatio = ratios[currentActiveIndex] ?? 0;
    if (bestRatio - currentRatio < hysteresis) {
      return currentActiveIndex;
    }
  }

  return bestIndex;
}

export interface SectionVisibilitySnapshot {
  id: string;
  isIntersecting: boolean;
  intersectionRatio: number;
  top: number;
}

/**
 * Resolves the active navigation section from IntersectionObserver measurements
 * plus top/bottom viewport boundary flags, preventing mid-scroll glitches.
 */
export function resolveActiveNavSection(
  sections: SectionVisibilitySnapshot[],
  currentActive: string,
  options: { isAtTop: boolean; isAtBottom: boolean; headerOffset?: number }
): string {
  if (options.isAtTop) {
    return 'home';
  }
  if (options.isAtBottom) {
    return 'contact';
  }

  const headerOffset = options.headerOffset ?? 96;
  const visible = sections.filter((s) => s.isIntersecting && s.intersectionRatio > 0);
  if (visible.length === 0) {
    return currentActive;
  }

  // Prefer the visible section whose top is closest to the header threshold
  const sorted = [...visible].sort((a, b) => {
    const distA = Math.abs(a.top - headerOffset);
    const distB = Math.abs(b.top - headerOffset);
    if (Math.abs(distA - distB) < 40) {
      return b.intersectionRatio - a.intersectionRatio;
    }
    return distA - distB;
  });

  return sorted[0]?.id ?? currentActive;
}

export { PROJECTS, SKILL_GROUPS };
