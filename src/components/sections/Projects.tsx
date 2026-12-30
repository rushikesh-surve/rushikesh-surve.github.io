import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project, ProjectFilter } from '../../data/types'
import { filterProjects, getAvailableCategories } from '../../lib/projects'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Dialog } from '../ui/Dialog'

export interface ProjectsProps {
  items: readonly Project[]
}

/**
 * Filterable project grid with a detail modal.
 * `categories` and `visibleProjects` are derived during render from `items`
 * and `activeFilter` rather than duplicated in state.
 */
export function Projects({ items }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const categories = getAvailableCategories(items)
  const visibleProjects = filterProjects(items, activeFilter)

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-border py-14"
    >
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        Projects
      </h2>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-5 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = category === activeFilter
          const label = category.charAt(0).toUpperCase() + category.slice(1)
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(category)}
              className={
                isActive
                  ? 'rounded-md bg-accent px-3.5 py-2.5 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90 sm:py-1.5'
                  : 'rounded-md border border-border px-3.5 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:py-1.5'
              }
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <h3 className="text-base font-medium text-foreground">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {project.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="muted">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-80"
              >
                <span>View details</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog
        open={selectedProject !== null}
        title={selectedProject?.title ?? ''}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="space-y-4">
            <p className="text-xs text-muted-foreground">
              {selectedProject.subtitle}
            </p>

            <p className="text-sm leading-relaxed text-foreground">
              {selectedProject.summary}
            </p>

            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              {selectedProject.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedProject.stack.map((tech) => (
                <Badge key={tech} variant="muted">
                  {tech}
                </Badge>
              ))}
            </div>

            {(selectedProject.repoUrl || selectedProject.liveUrl) && (
              <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <span>Source code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Dialog>
    </section>
  )
}
