import type { EducationItem } from '../../data/types'
import { Card } from '../ui/Card'

export interface EducationProps {
  items: readonly EducationItem[]
}

/**
 * Renders academic qualifications from typed `EducationItem` data.
 */
export function Education({ items }: EducationProps) {
  return (
    <section id="education" className="scroll-mt-20 py-14">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        Education
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col gap-1.5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
              <h3 className="text-base font-medium text-foreground">
                {item.degree}
              </h3>
              <span className="shrink-0 text-xs font-medium text-accent">
                {item.score}
              </span>
            </div>

            <p className="text-sm text-muted-foreground">{item.institution}</p>

            {item.affiliation && (
              <p className="text-xs text-muted-foreground">
                {item.affiliation}
              </p>
            )}

            <p className="mt-auto pt-2 text-xs text-muted-foreground">
              {item.period}
            </p>
          </Card>
        ))}
      </div>
    </section>
  )
}
