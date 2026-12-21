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
    onpointerenter,
    onpointerleave,
    onpointerdown,
    onpointerup,
    onpointercancel,
    onkeydown,
    onkeyup,
    onfocus,
    onblur,
    ...rest
  }: Props = $props()

  const visibility = $derived(iconVisibility ?? 'hover')

  const animation = useIconAnimation(
    () => (visibility === 'always' ? 0 : LINK_REVEAL_DURATION_MS - ICON_ANIMATION_LEAD_MS),
    () => iconAnimation
  )
</script>

<a
  {...rest}
  {href}
  target={target ?? (external ? '_blank' : undefined)}
  rel={rel ?? (external ? 'noopener noreferrer' : undefined)}
  class={linkStyles(underline, className)}
  onpointerenter={(event) => {
    animation.pointerenter(event)
    onpointerenter?.(event)
  }}
  onpointerleave={(event) => {
    animation.pointerleave()
    onpointerleave?.(event)
  }}
  onpointerdown={(event) => {
    if (event.button === 0) animation.press()
    onpointerdown?.(event)
  }}
  onpointerup={(event) => {
    animation.release()
    onpointerup?.(event)
  }}
  onpointercancel={(event) => {
    animation.release()
    onpointercancel?.(event)
  }}
  onkeydown={(event) => {
    if (event.key === 'Enter') animation.press()
    onkeydown?.(event)
  }}
  onkeyup={(event) => {
    if (event.key === 'Enter') animation.release()
    onkeyup?.(event)
  }}
  onfocus={(event) => {
    animation.focus(event)
    onfocus?.(event)
  }}
  onblur={(event) => {
    animation.blur()
    onblur?.(event)
  }}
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
