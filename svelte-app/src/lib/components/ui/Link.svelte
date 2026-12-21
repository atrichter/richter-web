<script lang="ts">
  import ArrowUpRight from '@jis3r/icons/icons/arrow-up-right'
  import type { HTMLAnchorAttributes } from 'svelte/elements'
  import { LINK_REVEAL_DURATION_MS, linkStyles, type LinkVisualProps } from './linkStyles'
  import LinkContent from './LinkContent.svelte'
  import { useIconAnimation, type IconAnimationMode } from './useIconAnimation.svelte.js'

  const ICON_ANIMATION_LEAD_MS = 50

  type Props = Omit<HTMLAnchorAttributes, 'href'> &
    LinkVisualProps & {
      href: string
      external?: boolean
      iconAnimation?: IconAnimationMode
    }

  let {
    href,
    external = false,
    icon,
    iconPosition,
    iconVisibility,
    iconSize = 16,
    iconAnimation = 'press',
    underline = 'none',
    class: className,
    children,
    target,
    rel,
    ...rest
  }: Props = $props()

  const visibility = $derived(iconVisibility ?? 'hover')

  const animation = useIconAnimation(
    () => (visibility === 'always' ? 0 : LINK_REVEAL_DURATION_MS - ICON_ANIMATION_LEAD_MS),
    () => iconAnimation
  )
  const events = $derived(animation.events<HTMLAnchorElement>(rest, { keys: ['Enter'] }))
</script>

<a
  {...rest}
  {href}
  target={target ?? (external ? '_blank' : undefined)}
  rel={rel ?? (external ? 'noopener noreferrer' : undefined)}
  class={linkStyles(underline, className)}
  {...events}
>
  <LinkContent
    icon={icon ?? (external ? ArrowUpRight : undefined)}
    iconPosition={iconPosition ?? 'left'}
    iconVisibility={visibility}
    {iconSize}
    animate={animation.animate}
  >
    {@render children?.()}
  </LinkContent>
  {#if external && (target ?? '_blank') === '_blank'}<span class="sr-only">(opens in new tab)</span>{/if}
</a>
