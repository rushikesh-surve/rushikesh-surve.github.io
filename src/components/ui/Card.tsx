import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

/**
 * Surface container primitive matching the site's light/dark card tokens.
 * Forwards standard `<div>` props and lets callers override styles via `cn()`.
 */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card p-5 text-card-foreground',
        className,
      )}
      {...props}
    />
  )
}
