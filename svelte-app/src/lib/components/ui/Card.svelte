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

  const iconPositions = {
    'top-left': 'items-start justify-start',
    'top-right': 'items-start justify-end',
    'bottom-left': 'items-end justify-start',
    'bottom-right': 'items-end justify-end',
  } as const

  export type CardIconPosition = keyof typeof iconPositions
  export type CardColor = keyof typeof themeColors
  export type CardVariant = VariantProps<typeof cardVariants>['variant']
  export type CardRadius = VariantProps<typeof cardVariants>['radius']
  export type CardShadow = VariantProps<typeof cardVariants>['shadow']
  export type CardOrientation = NonNullable<VariantProps<typeof cardVariants>['orientation']>
</script>

<script lang="ts">
  import type { Component, Snippet } from 'svelte'
  import type { HTMLAnchorAttributes } from 'svelte/elements'
  import { spacingClasses, type Spacing } from '$lib/spacing'
  import { cn } from '$lib/utils'
  import { contrastingText } from '$lib/theme'
  import { useIconAnimation, type IconAnimationMode } from './useIconAnimation.svelte.js'

  type Props = {
    class?: string
    bodyClass?: string
    mediaClass?: string
    icon?: Component<{ size?: number; animate?: boolean }>
    iconPosition?: CardIconPosition
    iconSize?: number
    iconColor?: CardColor
    iconOpacity?: number
    iconAnimation?: IconAnimationMode
    backgroundColor?: CardColor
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
    backgroundColor,
    icon: Icon,
    iconPosition = 'top-right',
    iconSize = 20,
    iconColor = 'paper',
    iconOpacity = 0.9,
    iconAnimation = 'pulse',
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

  const animation = useIconAnimation(
    () => 0,
    () => iconAnimation
  )
</script>

<!-- Pointer events animate a decorative icon; the card link handles keyboard focus. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  onpointerenter={animation.pointerenter}
  onpointerleave={animation.pointerleave}
  onpointerdown={(event) => {
    if (event.button === 0) animation.press()
  }}
  onpointerup={animation.release}
  onpointercancel={animation.release}
  class={cn(
    'card',
    cardVariants({ variant, radius, shadow, orientation }),
    border !== undefined && (border ? 'border border-border' : 'border-0'),
    radius && radius !== 'none' && 'overflow-hidden',
    backgroundColor && 'card-colored',
    className
  )}
  style:background-color={backgroundColor ? themeColors[backgroundColor] : undefined}
  style:color={backgroundColor ? contrastingText(themeColors[backgroundColor]) : undefined}
>
  {#if href}
    <a
      onfocus={animation.focus}
      onblur={animation.blur}
      onkeydown={(event) => {
        if (event.key === 'Enter' && !event.repeat) animation.press()
      }}
      onkeyup={(event) => {
        if (event.key === 'Enter') animation.release()
      }}
      {href}
      {target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      aria-label={linkLabel}
      class="card-link absolute inset-0 z-10 focus-visible:outline-2 focus-visible:-outline-offset-2"
    ></a>
  {/if}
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
  {#if Icon}
    <div
      class={cn(
        'pointer-events-none absolute inset-0 z-20 flex drop-shadow-md',
        spacingClasses[padding].padding,
        iconPositions[iconPosition]
      )}
      style:color={themeColors[iconColor]}
      style:opacity={iconOpacity}
      aria-hidden="true"
    >
      <Icon size={iconSize} animate={animation.animate} />
    </div>
  {/if}
</div>

<style>
  @layer components {
    :global(.card-colored :where(h1, h2, h3, h4, h5, h6, p)) {
      color: inherit;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .card:has(> .card-link) .card-media :global(img),
    .card:has(> .card-link) .card-media :global(video) {
      transition: transform 300ms ease;
    }

    .card:has(> .card-link):hover .card-media :global(img),
    .card:has(> .card-link:focus-visible) .card-media :global(img),
    .card:has(> .card-link):hover .card-media :global(video),
    .card:has(> .card-link:focus-visible) .card-media :global(video) {
      transform: scale(1.05);
    }
  }
</style>
