import type { SkillGroup } from '../../data/types'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

export interface SkillsProps {
    groups: readonly SkillGroup[]
}

/**
 * Renders grouped technical skills in a responsive card grid using `Badge` tags.
 */
export function Skills({ groups }: SkillsProps) {
    return (
        <section
            id="skills"
            className="scroll-mt-20 border-b border-border py-14"
        >
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Skills
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groups.map((group) => (
                    <Card key={group.id}>
                        <h3 className="text-sm font-medium text-foreground">
                            {group.title}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {group.items.map((skill) => (
                                <Badge key={skill} variant="muted">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    )
}
