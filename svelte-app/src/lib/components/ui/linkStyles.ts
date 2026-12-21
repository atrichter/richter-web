import type { ClassValue } from 'clsx'
import type { Component } from 'svelte'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '$lib/utils'

export const LINK_REVEAL_DURATION_MS = 200

export const underlineVariants = tv({
  base: 'underline-offset-4',
  variants: {
    underline: {
      none: 'no-underline',
      always: 'underline',
      hover: 'no-underline hover:underline focus-visible:underline',
    },
  },
  defaultVariants: { underline: 'none' },
})

export type LinkUnderline = NonNullable<VariantProps<typeof underlineVariants>['underline']>

export type LinkVisualProps = {
  icon?: Component<{ size?: number; animate?: boolean }>
  iconPosition?: 'left' | 'right'
  iconSize?: number
  iconVisibility?: 'hover' | 'always'
  underline?: LinkUnderline
}

export function underlineStyles(underline: LinkUnderline = 'none') {
  return underlineVariants({ underline })
}

export function linkStyles(underline: LinkUnderline = 'none', className?: ClassValue) {
  return cn(
    'group/link inline-flex w-fit items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
    underlineStyles(underline),
    className
  )
}
