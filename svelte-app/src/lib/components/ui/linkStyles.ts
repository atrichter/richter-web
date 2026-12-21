import type { ClassValue } from 'clsx'
import type { Component } from 'svelte'
import { cn } from '$lib/utils'

export const LINK_REVEAL_DURATION_MS = 200

export type LinkVisualProps = {
  icon?: Component<{ size?: number; animate?: boolean }>
  iconPosition?: 'left' | 'right'
  iconSize?: number
  iconVisibility?: 'hover' | 'always'
  underline?: 'hover' | 'always' | 'none'
}

export function underlineStyles(underline: NonNullable<LinkVisualProps['underline']> = 'hover') {
  return cn(
    'underline-offset-4',
    underline === 'always'
      ? 'underline'
      : underline === 'hover'
        ? 'no-underline hover:underline focus-visible:underline'
        : 'no-underline'
  )
}

export function linkStyles(underline: NonNullable<LinkVisualProps['underline']> = 'hover', className?: ClassValue) {
  return cn(
    'group/link inline-flex w-fit items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
    underlineStyles(underline),
    className
  )
}
