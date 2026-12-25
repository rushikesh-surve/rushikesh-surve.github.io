/** External profile or social link displayed in the portfolio header/footer. */
export interface SocialLink {
    label: string,
    url: string
}

/** Core biographical and contact details for the CV hero section. */
export interface Profile {
    name: string,
    role: string,
    location: string,
    summary: string,
    email: string,
    links: readonly SocialLink[]
}

/** A single full-time or internship role in the experience timeline. */
export interface ExperienceItem {
    id: string,
    role: string,
    company: string,
    location: string,
    period: string,
    type: 'full-time' | 'internship',
    highlights: readonly string[],
    stack: readonly string[]
}

/** Concrete category assigned to an individual project. */
export type ProjectCategory = 'backend' | 'fullstack' | 'mobile'

/** UI filter value for the project list, including the `'all'` view. */
export type ProjectFilter = 'all' | ProjectCategory

/** Project entry rendered in the portfolio grid and detail dialog. */
export interface Project {
    id: string,
    title: string,
    subtitle: string,
    category: ProjectCategory,
    summary: string,
    highlights: readonly string[],
    stack: readonly string[],
    repoUrl?: string,
    liveUrl?: string,
    featured: boolean
}

/** Logical grouping of related technical skills. */
export interface SkillGroup {
    id: string,
    title: string,
    items: readonly string[]
}

/** Academic degree or certification entry for the education section. */
export interface EducationItem {
    id: string,
    degree: string,
    institution: string,
    affiliation?: string,
    period: string,
    score: string
}
