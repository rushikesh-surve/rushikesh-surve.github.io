import type { Project, ProjectFilter, ProjectCategory } from "../data/types"

/**
 * Returns projects matching the selected filter without mutating the input list.
 * Returns the original readonly array directly when `filter` is `'all'`.
 */
export function filterProjects(projects: readonly Project[], filter: ProjectFilter): readonly Project[] {
    if (filter === 'all') return projects
    return projects.filter((project) => project.category === filter)
}

/**
 * Derives filter options directly from the project dataset, always prefixed with `'all'`.
 */
export function getAvailableCategories(projects: readonly Project[]): readonly ProjectFilter[] {
    const uniqueCategories = new Set<ProjectCategory>()
    projects.forEach((project) => uniqueCategories.add(project.category))
    return ['all', ...uniqueCategories]
}
