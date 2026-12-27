import type { ExperienceItem } from '../../data/types'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

export interface ExperienceProps {
    items: readonly ExperienceItem[]
}

/**
 * Renders the experience timeline from typed `ExperienceItem` data,
 * highlighting full-time roles with the accent `Badge` variant.
 */
export function Experience({ items }: ExperienceProps) {
    return (
        <section
            id="experience"
            className="scroll-mt-20 border-b border-border py-14"
        >
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Experience
            </h2>

            <div className="mt-6 space-y-4">
                {items.map((item) => (
                    <Card key={item.id}>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h3 className="text-base font-medium text-foreground">
                                    {item.role}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    {item.company} · {item.location}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 sm:shrink-0">
                                <span className="text-xs text-muted-foreground">
                                    {item.period}
                                </span>
                                <Badge
                                    variant={item.type === 'full-time' ? 'accent' : 'muted'}
                                >
                                    {item.type === 'full-time' ? 'Full-time' : 'Internship'}
                                </Badge>
                            </div>
                        </div>

                        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                            {item.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                                <Badge key={tech} variant="default">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    )
}
