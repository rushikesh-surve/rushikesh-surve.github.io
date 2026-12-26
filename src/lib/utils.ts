import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combines conditional class names with `clsx` and resolves conflicting
 * Tailwind utility classes with `tailwind-merge` so caller overrides win.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
