<script lang="ts">
  import Copy from '@jis3r/icons/icons/copy'
  import Check from '@jis3r/icons/icons/check'
  import X from '@jis3r/icons/icons/x'
  import type { HTMLButtonAttributes } from 'svelte/elements'
  import { linkStyles, underlineStyles, type LinkVisualProps } from './linkStyles'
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
    underline = 'none',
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
    onfocus,
    onblur,
    ...rest
  }: Props = $props()

  const animation = useIconAnimation(
    () => 0,
    () => 'press'
  )
  const clipboard = useCopy(() => value, {
    resetAfter: COPY_FEEDBACK_MS,
    keepWhile: () => animation.hovered,
  })
  const pressed = $derived(animation.pressed)
  const showCopied = $derived(clipboard.status === 'copied' && !pressed)
</script>

<button
  {...rest}
  type="button"
  style:--copy-transition-duration={`${COPY_TRANSITION_MS}ms`}
  class={variant
    ? cn(buttonVariants({ variant, size }), 'group/link gap-0', underlineStyles(underline), className)
    : linkStyles(underline, className)}
  onpointerenter={(event) => {
    animation.pointerenter(event)
    onpointerenter?.(event)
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
  onpointerleave={(event) => {
    animation.pointerleave()
    onpointerleave?.(event)
  }}
  onkeydown={(event) => {
    if (event.key === ' ' || event.key === 'Enter') animation.press()
    onkeydown?.(event)
  }}
  onkeyup={(event) => {
    if (event.key === ' ' || event.key === 'Enter') animation.release()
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
    swapDuration={COPY_TRANSITION_MS}
    reduceMotion={!animation.motionAllowed}
  >
    <span class="relative inline-grid justify-items-start text-left">
      <span
        class={cn(
          'transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied || (clipboard.status === 'error' && !pressed)
            ? 'absolute left-0 top-0 opacity-0'
            : 'relative opacity-100'
        )}
        aria-hidden={showCopied || (clipboard.status === 'error' && !pressed)}
      >
        {@render children?.()}
      </span>
      <span
        class={cn(
          'transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied ? 'relative opacity-100' : 'absolute left-0 top-0 opacity-0'
        )}
        aria-hidden={!showCopied}>Copied</span
      >
      <span
        class={cn(
          'transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          clipboard.status === 'error' && !pressed ? 'relative opacity-100' : 'absolute left-0 top-0 opacity-0'
        )}
        aria-hidden={clipboard.status !== 'error' || pressed}>Failed</span
      >
    </span>
  </LinkContent>
</button>
<span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{clipboard.message}</span>
