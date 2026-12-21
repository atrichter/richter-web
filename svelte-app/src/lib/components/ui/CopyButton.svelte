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
    iconSize,
    iconVisibility = 'hover',
    underline = 'none',
    variant,
    size,
    class: className,
    children,
    onclick,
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
  const events = $derived(animation.events<HTMLButtonElement>(rest, { keys: ['Enter', ' '] }))
  const pressed = $derived(animation.pressed)
  const labelPressed = $derived(pressed && !animation.keyboardPressed)
  const showCopied = $derived(clipboard.status === 'copied' && !labelPressed)
  const labelId = $props.id()
  const buttonClass = $derived(
    variant
      ? cn(buttonVariants({ variant, size }), 'group/link gap-0', underlineStyles(underline), className)
      : linkStyles(underline, className)
  )
</script>

<button
  {...rest}
  type="button"
  style:--copy-transition-duration={`${COPY_TRANSITION_MS}ms`}
  class={buttonClass}
  aria-labelledby={rest['aria-labelledby'] ?? (rest['aria-label'] ? undefined : labelId)}
  {...events}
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
    <!-- Width changes with the active label by design; outgoing labels stay on one line. -->
    <span id={labelId} class="relative inline-grid justify-items-start text-left">
      <span
        class={cn(
          'whitespace-nowrap transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied || (clipboard.status === 'error' && !labelPressed)
            ? 'absolute left-0 top-0 opacity-0'
            : 'relative opacity-100'
        )}
        aria-hidden={showCopied || (clipboard.status === 'error' && !labelPressed)}
      >
        {@render children?.()}
      </span>
      <span
        class={cn(
          'whitespace-nowrap transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          showCopied ? 'relative opacity-100' : 'absolute left-0 top-0 opacity-0'
        )}
        aria-hidden={!showCopied}>Copied</span
      >
      <span
        class={cn(
          'whitespace-nowrap transition-opacity duration-(--copy-transition-duration) motion-reduce:transition-none',
          clipboard.status === 'error' && !pressed ? 'relative opacity-100' : 'absolute left-0 top-0 opacity-0'
        )}
        aria-hidden={clipboard.status !== 'error' || labelPressed}>Failed</span
      >
    </span>
  </LinkContent>
  <span class="sr-only" role="status" aria-live="polite" aria-atomic="true">{clipboard.message}</span>
</button>
