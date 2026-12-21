<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants'
  import { themeColors } from '$lib/theme'

  export const cardVariants = tv({
    base: 'relative flex',
    variants: {
      variant: {
        default: 'bg-white border-0 shadow-sm',
        outline: 'border border-border bg-background shadow',
        ghost: 'border-0 shadow-none',
      },
      radius: {
        none: 'rounded-none',
        xs: 'rounded-xs',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      shadow: {
        none: 'shadow-none',
        sm: 'shadow-sm',
        md: 'shadow-md',
        lg: 'shadow-lg',
      },
      orientation: {
        top: 'flex-col',
        bottom: 'flex-col-reverse',
        left: 'flex-row',
        right: 'flex-row-reverse',
      },
    },
    defaultVariants: { variant: 'default', orientation: 'top' },
  })

  export type CardColor = keyof typeof themeColors
  export type CardVariant = VariantProps<typeof cardVariants>['variant']
  export type CardRadius = VariantProps<typeof cardVariants>['radius']
  export type CardShadow = VariantProps<typeof cardVariants>['shadow']
  export type CardOrientation = NonNullable<VariantProps<typeof cardVariants>['orientation']>
</script>

<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLAnchorAttributes } from 'svelte/elements'
  import { spacingClasses, type Spacing } from '$lib/spacing'
  import { cn } from '$lib/utils'
  import { contrastingText } from '$lib/theme'

  type Props = {
    class?: string
    bodyClass?: string
    mediaClass?: string
    color?: CardColor
    variant?: CardVariant
    border?: boolean
    radius?: CardRadius
    shadow?: CardShadow
    orientation?: CardOrientation
    padding?: Spacing
    gap?: Spacing
    media?: Snippet
    children?: Snippet
  } & (
    | { href: string; linkLabel: string; target?: HTMLAnchorAttributes['target'] }
    | { href?: undefined; linkLabel?: never; target?: never }
  )

  let {
    class: className,
    bodyClass,
    mediaClass,
    color,
    variant = 'default',
    border,
    radius,
    shadow,
    orientation = 'top',
    padding = 4,
    gap = 0,
    media,
    children,
    href,
    linkLabel,
    target,
  }: Props = $props()
</script>

<div
  class={cn(
    'card',
    cardVariants({ variant, radius, shadow, orientation }),
    border !== undefined && (border ? 'border border-border' : 'border-0'),
    radius && radius !== 'none' && 'overflow-hidden',
    color && '[&_:is(h1,h2,h3,h4,h5,h6,p)]:text-inherit',
    className
  )}
  style:background-color={color ? themeColors[color] : undefined}
  style:color={color ? contrastingText(themeColors[color]) : undefined}
>
  {#if media}
    <div
      class={cn(
        'card-media min-w-0',
        href && 'overflow-hidden',
        (orientation === 'left' || orientation === 'right') && 'w-1/2 shrink-0',
        mediaClass
      )}
    >
      {@render media()}
    </div>
  {/if}
  {#if children}
    <div
      class={cn(
        'flex min-w-0 flex-1 flex-col',
        spacingClasses[padding].padding,
        spacingClasses[gap].gap,
        bodyClass,
        href && '[&_a]:relative [&_a]:z-20 [&_button]:relative [&_button]:z-20'
      )}
    >
      {@render children()}
    </div>
  {/if}
  {#if href}
    <a
      {href}
      {target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      aria-label={linkLabel}
      class="card-link absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-2"
    ></a>
  {/if}
</div>

<style>
  @media (prefers-reduced-motion: no-preference) {
    .card:has(> .card-link) .card-media :global(img),
    .card:has(> .card-link) .card-media :global(video) {
      transition: transform 300ms ease;
    }

    .card:has(> .card-link:hover) .card-media :global(img),
    .card:has(> .card-link:focus-visible) .card-media :global(img),
    .card:has(> .card-link:hover) .card-media :global(video),
    .card:has(> .card-link:focus-visible) .card-media :global(video) {
      transform: scale(1.05);
    }
  }
</style>
