<script lang="ts">
  import Copy from '@jis3r/icons/icons/copy'
  import Check from '@jis3r/icons/icons/check'
  import X from '@jis3r/icons/icons/x'
  import type { HTMLButtonAttributes } from 'svelte/elements'
  import { linkStyles, type LinkVisualProps } from './linkStyles'
  import LinkContent from './LinkContent.svelte'
  import { buttonVariants, type ButtonVariant, type ButtonSize } from './Button.svelte'
  import { useCopy } from './useCopy.svelte.js'
  import { useIconAnimation } from './useIconAnimation.svelte.js'
  import { cn } from '$lib/utils'

  const COPY_FEEDBACK_MS = 1500
  const COPY_TRANSITION_MS = 100

  type Props = Omit<HTMLButtonAttributes, 'value'> &
    LinkVisualProps & {
      value: string
      variant?: ButtonVariant
      size?: ButtonSize
    }

  let {
    value,
    icon = Copy,
    iconPosition = 'left',
    iconSize = 16,
    iconVisibility = 'hover',
    underline = false,
    variant,
    size,
    class: className,
    children,
    onclick,
    onpointerenter,
    onpointerdown,
    onpointerup,
    onpointercancel,
    onpointerleave,
    onkeydown,
    onkeyup,
    onblur,
    ...rest
  }: Props = $props()

  let hovered = $state(false)
  const clipboard = useCopy(() => value, { resetAfter: COPY_FEEDBACK_MS, keepWhile: () => hovered })
  const animation = useIconAnimation()
  let pressed = $state(false)
  const showCopied = $derived(clipboard.status === 'copied' && !pressed)
</script>

<button
  {...rest}
  type="button"
  style:--copy-transition-duration={`${COPY_TRANSITION_MS}ms`}
  class={variant ? cn(buttonVariants({ variant, size }), className) : linkStyles(underline, cn('text-left', className))}
  data-visible={iconVisibility}
  onpointerenter={(event) => {
    if (event.pointerType !== 'touch') hovered = true
    onpointerenter?.(event)
  }}
  onpointerdown={(event) => {
    if (event.button === 0) pressed = true
    onpointerdown?.(event)
  }}
  onpointerup={(event) => {
    pressed = false
    onpointerup?.(event)
  }}
  onpointercancel={(event) => {
    pressed = false
    onpointercancel?.(event)
  }}
  onpointerleave={(event) => {
    hovered = false
    pressed = false
    onpointerleave?.(event)
  }}
  onkeydown={(event) => {
    if (event.key === ' ' || event.key === 'Enter') pressed = true
    onkeydown?.(event)
  }}
  onkeyup={(event) => {
    if (event.key === ' ' || event.key === 'Enter') pressed = false
    onkeyup?.(event)
  }}
  onblur={(event) => {
    pressed = false
    onblur?.(event)
  }}
  onclick={async (event) => {
    onclick?.(event)
    if (!event.defaultPrevented) await clipboard.copy()
  }}
>
  <LinkContent
    icon={showCopied ? Check : clipboard.status === 'error' && !pressed ? X : icon}
    {iconPosition}
    {iconSize}
    iconVisibility={pressed || clipboard.status !== 'idle' ? 'always' : iconVisibility}
    animate={pressed && animation.motionAllowed}
    swapDuration={animation.motionAllowed ? COPY_TRANSITION_MS : 0}
  >
    <span class="grid justify-items-start text-left">
      <span
        class={cn(
          'col-start-1 row-start-1 transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied || (clipboard.status === 'error' && !pressed) ? 'opacity-0' : 'opacity-100'
        )}
        aria-hidden={showCopied || (clipboard.status === 'error' && !pressed)}
      >
        {@render children?.()}
      </span>
      <span
        class={cn(
          'col-start-1 row-start-1 transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden={!showCopied}>Copied</span
      >
      <span
        class={cn(
          'col-start-1 row-start-1 transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          clipboard.status === 'error' && !pressed ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden={clipboard.status !== 'error' || pressed}>Failed</span
      >
    </span>
  </LinkContent>
</button>
<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{clipboard.message}</span>
