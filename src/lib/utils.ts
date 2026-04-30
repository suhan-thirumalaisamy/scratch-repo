import { clsx, type ClassValue } from 'clsx';

/**
 * Merge Tailwind CSS classes with proper conflict resolution.
 * Uses clsx for conditional classes.
 *
 * Usage: cn('px-4 py-2', isActive && 'bg-blue-500', className)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
