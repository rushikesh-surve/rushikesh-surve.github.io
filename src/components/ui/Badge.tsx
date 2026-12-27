import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

export type BadgeVariant = 'default' | 'muted' | 'accent'

export interface BadgeProps extends ComponentProps<'span'> {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'border border-border bg-background text-foreground',
  muted: 'border border-transparent bg-muted text-muted-foreground',
  accent: 'border border-accent/25 bg-accent/10 text-accent',
}

/**
 * Compact inline label primitive following the shadcn/ui pattern:
 * owned source code using `cn()` and standard `<span>` props forwarding.
 */
export function Badge({
  className,
  variant = 'muted',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
